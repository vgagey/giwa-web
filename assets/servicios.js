// Servicios: las escenas de cada servicio se animan sólo mientras están en pantalla.
(function () {
  if (!('IntersectionObserver' in window)) return;
  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle('vista', e.isIntersecting); });
  }, { threshold: 0.3 });
  document.querySelectorAll('.escena').forEach(function (el) { obs.observe(el); });
})();

// Servicios: la línea de la metodología se llena al recorrerla y cada etapa se enciende al llegar.
(function () {
  var linea = document.querySelector('.linea');
  if (!linea) return;
  var pasos = linea.querySelectorAll('.paso');
  function pintar(prog) {
    linea.style.setProperty('--prog', prog.toFixed(3));
    pasos.forEach(function (p, i) { p.classList.toggle('on', prog >= i / pasos.length + 0.02); });
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { pintar(1); return; }
  function medir() {
    var r = linea.getBoundingClientRect();
    var prog = (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.35);
    pintar(Math.max(0, Math.min(1, prog)));
  }
  addEventListener('scroll', medir, { passive: true });
  addEventListener('resize', medir);
  medir();
})();
