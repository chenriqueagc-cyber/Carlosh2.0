import { useEffect, type ReactNode } from 'react';
import { Nav } from './Nav';
import { Footer } from './Footer';

export function Layout({ children }: { children: ReactNode }) {
  useEffect(() => {
    const buttons = Array.from(document.querySelectorAll<HTMLElement>('.btn, .btn-icon, a.contact-action'));
    const media = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0, x = 0, y = 0;
    const paint = () => {
      frame = 0;
      const boxes = buttons.map(button => button.getBoundingClientRect());
      buttons.forEach((button, index) => {
        const box = boxes[index];
        const distance = Math.hypot(Math.max(box.left - x, x - box.right, 0), Math.max(box.top - y, y - box.bottom, 0));
        if (distance >= 250 || !box.width) {
          button.style.removeProperty('--shine-strength');
          return;
        }
        button.style.setProperty('--shine-x', (x - box.left) + 'px');
        button.style.setProperty('--shine-y', (y - box.top) + 'px');
        button.style.setProperty('--shine-strength', String(.12 + .65 * (1 - distance / 250)));
      });
    };
    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      buttons.forEach(button => button.style.removeProperty('--shine-strength'));
    };
    const sync = () => {
      window.removeEventListener('pointermove', move);
      reset();
      if (media.matches) window.addEventListener('pointermove', move, { passive: true });
    };
    sync();
    media.addEventListener('change', sync);
    document.addEventListener('pointerleave', reset);
    return () => {
      reset();
      media.removeEventListener('change', sync);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', reset);
    };
  }, []);
  return (
    <>
      <Nav />
      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
