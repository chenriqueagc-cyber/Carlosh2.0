import { useEffect, useRef } from 'react';
import { canvasMotion } from './canvasMotion';

type Dot = { x: number; y: number; dx: number; dy: number; shiftX: number; shiftY: number; line: number };

export function AnimatedName({ lines }: { lines: readonly [string, string] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [first, second] = lines;
  useEffect(() => {
    const host = ref.current!;
    const canvas = host.querySelector('canvas')!;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let stop: (() => void) | undefined;
    const start = () => {
      stop?.();
      if (media.matches || !window.ResizeObserver || !window.IntersectionObserver) return;
      const ctx = canvas.getContext('2d');
      const mask = document.createElement('canvas');
      const ink = mask.getContext('2d', { willReadFrequently: true });
      if (!ctx || !ink) return;
      let dots: Dot[] = [];
      let colors: (string | CanvasGradient)[] = [];
      let width = 0, height = 0, time = 0, burst = -Infinity;
      let pointerX = Infinity, pointerY = Infinity;
      const padding = 24;
      const sample = () => {
        const rect = host.getBoundingClientRect();
        width = mask.width = Math.ceil(rect.width) + padding * 2;
        height = mask.height = Math.ceil(rect.height) + padding * 2;
        const ratio = Math.min(devicePixelRatio, 2);
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        dots = [];
        colors = [];
        host.querySelectorAll<HTMLElement>('.name-line').forEach((el, line) => {
          const style = getComputedStyle(el);
          ink.clearRect(0, 0, width, height);
          ink.font = [style.fontWeight, style.fontSize, style.fontFamily].join(' ');
          ink.letterSpacing = style.letterSpacing;
          const box = el.getBoundingClientRect();
          const label = el.textContent || '';
          const metrics = ink.measureText(label);
          const baseline = padding + box.top - rect.top +
            (box.height + metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2;
          ink.fillText(label, padding, baseline);
          const gradient = ctx.createLinearGradient(padding, 0, padding + box.width, 0);
          gradient.addColorStop(0, style.getPropertyValue('--accent-cyan').trim());
          gradient.addColorStop(.45, '#7dd3fc');
          gradient.addColorStop(1, style.getPropertyValue('--accent-neon-red').trim());
          colors.push(line ? gradient : style.color);
          const pixels = ink.getImageData(0, 0, width, height).data;
          const step = rect.width < 400 ? 2 : 3;
          for (let y = 0; y < height; y += step) {
            for (let x = 0; x < width; x += step) {
              if (pixels[(y * width + x) * 4 + 3] < 70) continue;
              const angle = Math.random() * Math.PI * 2;
              const spread = 30 + Math.random() * 150;
              dots.push({ x, y, dx: Math.cos(angle) * spread, dy: Math.sin(angle) * spread, shiftX: 0, shiftY: 0, line });
            }
          }
        });
        delete host.dataset.ready;
      };
      const move = (e: PointerEvent) => {
        const box = canvas.getBoundingClientRect();
        pointerX = e.clientX - box.left;
        pointerY = e.clientY - box.top;
      };
      const leave = () => { pointerX = pointerY = Infinity; };
      const click = () => { burst = time; };
      const observer = new ResizeObserver(sample);
      observer.observe(host);
      document.fonts?.addEventListener('loadingdone', sample);
      host.addEventListener('pointermove', move);
      host.addEventListener('pointerleave', leave);
      host.addEventListener('click', click);
      sample();
      const pause = canvasMotion(canvas, elapsed => {
        const dt = Math.min(60, elapsed - time);
        time = elapsed;
        ctx.clearRect(0, 0, width, height);
        const burstAge = elapsed - burst;
        const impulse = burstAge < 1200 ? Math.sin(Math.PI * burstAge / 1200) * Math.exp(-burstAge / 510) : 0;
        const radius = width < 448 ? 1.05 : 1.55;
        const paths = [new Path2D(), new Path2D(), new Path2D()];
        for (const p of dots) {
          const progress = Math.min(1, Math.max(0, (elapsed - 420 * p.x / width) / 1600));
          const spread = (1 - progress) ** 3 + impulse;
          const dx = p.x - pointerX, dy = p.y - pointerY;
          const distance = Math.hypot(dx, dy);
          const repel = Math.max(0, 1 - distance / 120) ** 2 * 40;
          const ease = 1 - Math.exp(-dt / 90);
          p.shiftX += ((repel ? dx / (distance || 1) * repel : 0) - p.shiftX) * ease;
          p.shiftY += ((repel ? dy / (distance || 1) * repel : 0) - p.shiftY) * ease;
          const moving = spread > .035 || Math.abs(p.shiftX) + Math.abs(p.shiftY) > 2;
          const path = paths[moving ? 2 : p.line];
          const x = p.x + p.dx * spread + p.shiftX;
          const y = p.y + p.dy * spread + p.shiftY + .35 * Math.sin(elapsed / 1500 + p.x / 50);
          path.moveTo(x + radius, y);
          path.arc(x, y, radius, 0, Math.PI * 2);
        }
        paths.forEach((path, index) => {
          ctx.fillStyle = index === 2 ? '#ff5a36' : colors[index];
          ctx.fill(path);
        });
        if (dots.length && !host.dataset.ready) host.dataset.ready = 'true';
      });
      stop = () => {
        pause();
        observer.disconnect();
        document.fonts?.removeEventListener('loadingdone', sample);
        host.removeEventListener('pointermove', move);
        host.removeEventListener('pointerleave', leave);
        host.removeEventListener('click', click);
        delete host.dataset.ready;
      };
    };
    start();
    media.addEventListener('change', start);
    return () => { stop?.(); media.removeEventListener('change', start); };
  }, [first, second]);
  return <span className="particle-name" ref={ref}>
    <span className="name-line">{first}</span>{' '}
    <span className="name-line highlight-gradient">{second}</span>
    <canvas aria-hidden="true" />
  </span>;
}
