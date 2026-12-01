// Sólo para la home: el elefante de «Qué construimos». Cada parte del cuerpo es un servicio;
// al tocar un punto o un ítem de la lista se marca la pareja y se muestra su descripción.
(function () {
  var piezas = document.querySelectorAll('.eco [data-p]');
  if (!piezas.length) return;
  document.documentElement.classList.add('js');
  piezas.forEach(function (el) {
    el.addEventListener('click', function () {
      var p = el.getAttribute('data-p');
      piezas.forEach(function (otro) {
        otro.setAttribute('aria-pressed', String(otro.getAttribute('data-p') === p));
      });
    });
  });
})();
