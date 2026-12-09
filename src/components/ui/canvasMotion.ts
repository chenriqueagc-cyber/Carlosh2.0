// Local animation clock: time advances only while the canvas is on screen.
export function canvasMotion(canvas: HTMLCanvasElement, draw: (elapsed: number) => void) {
  let elapsed = 0;
  let previous = 0;
  let request = 0;
  let visible = false;
  const frame = (now: number) => {
    if (!previous || now - previous >= 32) {
      elapsed += previous ? Math.min(now - previous, 64) : 0;
      previous = now;
      draw(elapsed);
    }
    request = requestAnimationFrame(frame);
  };
  const sync = () => {
    cancelAnimationFrame(request);
    previous = 0;
    if (visible && !document.hidden) request = requestAnimationFrame(frame);
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  return () => {
    cancelAnimationFrame(request);
    observer.disconnect();
    document.removeEventListener('visibilitychange', sync);
  };
}
