import { useEffect, useRef } from 'react';
import { canvasMotion } from './canvasMotion';

export function NeuralBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const section = canvas.parentElement!;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const ctx = canvas.getContext('2d');
    let width = 0, height = 0, targetX = 0, targetY = 0, offsetX = 0, offsetY = 0;
    let stars: { x: number; y: number; depth: number; phase: number }[] = [];
    let pause: (() => void) | undefined;
    const draw = (time: number) => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'white';
      ctx.shadowColor = '#ffffff66';
      ctx.shadowBlur = 3;
      offsetX += (targetX - offsetX) * .07;
      offsetY += (targetY - offsetY) * .07;
      for (const star of stars) {
        const x = (star.x + time * .004 * star.depth + offsetX * star.depth + width) % width;
        const y = (star.y + time * .002 * star.depth + offsetY * star.depth + height) % height;
        ctx.globalAlpha = .42 + .18 * Math.sin(time * .001 + star.phase);
        ctx.beginPath();
        ctx.arc(x, y, .55 + star.depth, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      width = box.width;
      height = box.height;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.ceil(width * ratio);
      canvas.height = Math.ceil(height * ratio);
      ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
      stars = Array.from({ length: Math.min(200, Math.ceil(width * height / 5500)) }, () => ({
        x: Math.random() * width, y: Math.random() * height, depth: Math.random(), phase: Math.random() * 7,
      }));
      draw(0);
    };
    const move = (e: PointerEvent) => {
      if (!section.contains(e.target as Node)) { targetX = targetY = 0; return; }
      const box = canvas.getBoundingClientRect();
      targetX = ((e.clientX - box.left) / width - .5) * 24;
      targetY = ((e.clientY - box.top) / height - .5) * 24;
    };
    const sync = () => {
      pause?.();
      window.removeEventListener('pointermove', move);
      if (media.matches) {
        canvas.dataset.static = 'true';
        targetX = targetY = offsetX = offsetY = 0;
        draw(0);
      } else {
        delete canvas.dataset.static;
        window.addEventListener('pointermove', move, { passive: true });
        if (ctx && window.IntersectionObserver) pause = canvasMotion(canvas, draw);
      }
    };
    const observer = window.ResizeObserver ? new ResizeObserver(resize) : null;
    observer?.observe(section);
    resize();
    sync();
    media.addEventListener('change', sync);
    return () => {
      pause?.();
      observer?.disconnect();
      media.removeEventListener('change', sync);
      window.removeEventListener('pointermove', move);
    };
  }, []);
  return <canvas ref={ref} className="layer neural-canvas" data-testid="neural-canvas" aria-hidden="true" />;
}
