// <video data-auto> plays muted and only while it is on screen.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => {
    const v = en.target;
    if (en.isIntersecting && !still) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
  }), { rootMargin: '120px' }) : null;
  window.watchVideos = root => (root || document).querySelectorAll('video[data-auto]').forEach(v => {
    if (v.dataset.watched) return;
    v.dataset.watched = '1'; v.muted = true; v.playsInline = true; v.loop = true;
    if (io) io.observe(v); else if (!still) v.play().catch(() => {});
  });
  window.watchVideos();
})();
