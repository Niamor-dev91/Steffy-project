// Apparition des éléments au défilement, en cascade (désactivée si "réduire les animations").
const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Index en cascade parmi les frères révélés (0..3) → délai CSS
els.forEach((el) => {
  const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal')) : [el];
  el.style.setProperty('--i', String(sibs.indexOf(el) % 4));
});

// Une fois apparu, on retire l'attribut pour rendre aux éléments leurs propres transitions (survol, etc.)
const done = (el: HTMLElement) => {
  el.removeAttribute('data-reveal');
  el.style.removeProperty('--i');
};

if (!('IntersectionObserver' in window) || reduce) {
  els.forEach(done);
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.classList.add('is-visible');
        io.unobserve(el);
        const delay = 1500 + Number(el.style.getPropertyValue('--i') || 0) * 90;
        setTimeout(() => done(el), delay);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  els.forEach((el) => io.observe(el));
}
