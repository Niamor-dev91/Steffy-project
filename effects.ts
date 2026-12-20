// Effets visuels légers : halo qui suit le pointeur, compteurs animés, timecode du viseur.
// Tout est désactivé pour "réduire les animations" ; aucun effet ne bloque le contenu.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

// --- Halo lumineux sous le pointeur sur les cartes ---
const SPOT = '.card, .project-card, .challenge, .branch, .offer, .pick, .process li';
if (finePointer && !reduce) {
  let raf = 0;
  let target: HTMLElement | null = null;
  let px = 0, py = 0;
  document.addEventListener('pointermove', (e) => {
    target = (e.target as HTMLElement).closest<HTMLElement>(SPOT);
    px = e.clientX; py = e.clientY;
    if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${px - r.left}px`);
      target.style.setProperty('--my', `${py - r.top}px`);
      // Inclinaison 3D légère : ±4° selon la position du pointeur
      const nx = (px - r.left) / r.width - 0.5;
      const ny = (py - r.top) / r.height - 0.5;
      target.style.setProperty('--ry', `${(nx * 7).toFixed(2)}deg`);
      target.style.setProperty('--rx', `${(-ny * 5).toFixed(2)}deg`);
      target.style.setProperty('--tx', `${(-nx * 10).toFixed(1)}px`);
      target.style.setProperty('--ty', `${(-ny * 8).toFixed(1)}px`);
    });
  }, { passive: true });
}

// --- Compteurs (ex. « 10 ans ») animés à l'apparition ---
const counters = document.querySelectorAll<HTMLElement>('[data-count]');
if (counters.length && !reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      io.unobserve(el);
      const end = Number(el.dataset.count);
      const t0 = performance.now();
      const dur = 1400;
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = String(Math.round(end * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = '0';
      requestAnimationFrame(tick);
    }
  }, { threshold: 0.6 });
  counters.forEach((c) => io.observe(c));
}

// --- Timecode du viseur (HH:MM:SS:II à 25 i/s) ---
const tc = document.querySelector<HTMLElement>('[data-timecode]');
if (tc && !reduce) {
  const start = performance.now();
  const pad = (n: number) => String(n).padStart(2, '0');
  let last = -1;
  let visible = false;
  let running = false;
  const loop = (t: number) => {
    if (!visible) { running = false; return; }
    const frames = Math.floor(((t - start) / 1000) * 25);
    if (frames !== last) {
      last = frames;
      const f = frames % 25, s = Math.floor(frames / 25);
      tc.textContent = `00:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`;
    }
    requestAnimationFrame(loop);
  };
  // Ne tourne que lorsque le viseur est visible (économie de batterie)
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !running) { running = true; requestAnimationFrame(loop); }
  }).observe(tc);
}
