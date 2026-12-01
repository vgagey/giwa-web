// Sólo para la home.
(function () {
  document.documentElement.classList.add('js');

  // «Qué construimos»: cada punto del elefante (y cada nombre de la fila) abre la ventana de su servicio.
  var pop = document.getElementById('pop');
  var piezas = document.querySelectorAll('.eco [data-p]');
  function abrir(p) {
    var pin = document.querySelector('.pin[data-p="' + p + '"]');
    var parte = document.querySelector('.parte[data-p="' + p + '"]');
    if (!pin || !parte || !pop) return;
    piezas.forEach(function (el) {
      el.setAttribute('aria-pressed', String(el.getAttribute('data-p') === p));
    });
    pop.innerHTML = parte.innerHTML;
    pop.style.left = pin.style.left;
    pop.style.top = pin.style.top;
    pop.classList.toggle('izq', parseFloat(pin.style.left) > 55);
    pop.classList.toggle('ia', pin.classList.contains('ia'));
    pop.hidden = false;
  }
  piezas.forEach(function (el) {
    el.addEventListener('click', function () { abrir(el.getAttribute('data-p')); });
  });
  if (piezas.length) abrir('agentes');

  // «Cómo trabajamos»: las tres claves se encienden al llegar a ellas.
  var claves = document.querySelector('.claves');
  if (claves) {
    var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (quieto || !('IntersectionObserver' in window)) {
      claves.classList.add('on');
    } else {
      var obs = new IntersectionObserver(function (e) {
        if (!e[0].isIntersecting) return;
        claves.classList.add('on');
        obs.disconnect();
      }, { rootMargin: '0px 0px -12% 0px' });
      obs.observe(claves);
    }
  }
})();
