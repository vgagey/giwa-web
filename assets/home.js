// Sólo para la home.
(function () {
  document.documentElement.classList.add('js');

  // «Problemas cotidianos»: cada problema (y cada punto del elefante) abre su solución; todo arranca cerrado.
  // Tocar de nuevo lo abierto lo cierra. En escritorio la solución se abre en la ventana junto al punto;
  // en celular, dentro de la fila del problema.
  var pop = document.getElementById('pop');
  var piezas = document.querySelectorAll('.eco [data-p]');
  var abierto = null;
  function abrir(p) {
    var pin = document.querySelector('.pin[data-p="' + p + '"]');
    var sol = document.querySelector('.sol[data-s="' + p + '"]');
    if (!pin || !sol || !pop) return;
    abierto = abierto === p ? null : p;
    piezas.forEach(function (el) {
      el.setAttribute('aria-pressed', String(el.getAttribute('data-p') === abierto));
    });
    if (!abierto) { pop.hidden = true; return; }
    var x = pin.style.getPropertyValue('--x');
    pop.innerHTML = sol.innerHTML;
    pop.style.setProperty('--x', x);
    pop.style.setProperty('--y', pin.style.getPropertyValue('--y'));
    pop.classList.toggle('izq', parseFloat(x) > 55);
    pop.classList.toggle('ia', pin.classList.contains('ia'));
    pop.hidden = false;
  }
  piezas.forEach(function (el) {
    el.addEventListener('click', function () { abrir(el.getAttribute('data-p')); });
  });

  // «Hablemos»: el chat se carga recién al tocar «Hablar con el agente». Sin JS, el botón lleva a Contacto.
  var boton = document.getElementById('abrirChat');
  var caja = document.getElementById('chatCaja');
  if (boton && caja) {
    boton.addEventListener('click', function (e) {
      e.preventDefault();
      if (!caja.firstChild) {
        var f = document.createElement('iframe');
        f.className = 'chat';
        f.src = caja.getAttribute('data-src');
        f.title = 'Chat con el agente de GIWA';
        caja.appendChild(f);
      }
      caja.hidden = !caja.hidden;
      boton.setAttribute('aria-expanded', String(!caja.hidden));
      if (!caja.hidden) caja.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
})();
