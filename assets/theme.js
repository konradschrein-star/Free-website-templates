// Picks the accent colour before the page paints.
// <html data-brandc="slate|prism"> is the default. Add #slate or #prism to the address to preview the other one.
(() => {
  const h = document.documentElement, hash = location.hash.slice(1);
  h.dataset.c = hash === 'slate' || hash === 'prism' ? hash : h.dataset.brandc === 'prism' ? 'prism' : 'slate';
})();
