export {};

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const SPOT = '.card, .project-card';

if (finePointer && !reduceMotion) {
  let raf = 0;
  let target: HTMLElement | null = null;
  let px = 0, py = 0;
  document.addEventListener('pointermove', (e) => {
    target = (e.target as HTMLElement).closest<HTMLElement>(SPOT);
    px = e.clientX;
    py = e.clientY;
    if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${px - r.left}px`);
      target.style.setProperty('--my', `${py - r.top}px`);
      const nx = (px - r.left) / r.width - 0.5;
      const ny = (py - r.top) / r.height - 0.5;
      target.style.setProperty('--ry', `${(nx * 7).toFixed(2)}deg`);
      target.style.setProperty('--rx', `${(-ny * 5).toFixed(2)}deg`);
      target.style.setProperty('--tx', `${(-nx * 10).toFixed(1)}px`);
      target.style.setProperty('--ty', `${(-ny * 8).toFixed(1)}px`);
    });
  }, { passive: true });
}
