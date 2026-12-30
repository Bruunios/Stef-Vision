// Mostra o preloader só se o visitante não pediu menos movimento; se algo falhar, libera em 4s.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('anim');
  setTimeout(function () { if (!window.__animReady) document.documentElement.classList.remove('anim'); }, 4000);
}
