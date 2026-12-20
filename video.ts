// Façade vidéo : l'iframe YouTube/Vimeo n'est chargée qu'au clic
// (performance + aucun cookie tiers avant interaction, conforme RGPD).
export function embedSrc(provider: string, id: string) {
  return provider === 'vimeo'
    ? `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`
    : `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
}

export function playFacade(btn: HTMLElement) {
  const { provider = 'youtube', id = '', title = 'Vidéo' } = btn.dataset;
  if (!id) return;
  const iframe = document.createElement('iframe');
  iframe.src = embedSrc(provider, id);
  iframe.title = title;
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  const wrap = btn.closest('.video-frame');
  btn.replaceWith(iframe);
  wrap?.classList.add('is-playing');
  iframe.focus();
}

if (!(window as any).__axVideo) {
  (window as any).__axVideo = true;
  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-video-facade]');
    if (btn) { e.preventDefault(); playFacade(btn); }
  });
  // Préconnexion au survol pour un démarrage plus rapide
  document.addEventListener('pointerover', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-video-facade]');
    if (!btn || btn.dataset.warmed) return;
    btn.dataset.warmed = '1';
    const host = btn.dataset.provider === 'vimeo' ? 'https://player.vimeo.com' : 'https://www.youtube-nocookie.com';
    const l = document.createElement('link');
    l.rel = 'preconnect'; l.href = host;
    document.head.append(l);
  }, { passive: true });
}
