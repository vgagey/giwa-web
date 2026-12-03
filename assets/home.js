// Sólo para la home.
(function () {
  document.documentElement.classList.add('js');
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hayIO = 'IntersectionObserver' in window;

  // Menú: al bajar se vuelve más fino.
  var top = document.querySelector('.top');
  if (top) {
    var marcar = function () { top.classList.toggle('chico', scrollY > 120); };
    addEventListener('scroll', marcar, { passive: true });
    marcar();
  }

  // Problemas y soluciones: cada punto del elefante muestra una palabra; tocarlo, o tocar un problema de la
  // lista, abre su solución dentro de la lista. Todo arranca cerrado; tocar de nuevo lo abierto lo cierra.
  var piezas = document.querySelectorAll('.eco [data-p]');
  var abierto = null;
  function mostrar(p) {
    abierto = p;
    piezas.forEach(function (el) {
      el.setAttribute('aria-pressed', String(el.getAttribute('data-p') === p));
    });
  }
  // Invitación: mientras nada está abierto, los puntos se encienden de a uno.
  var pins = document.querySelectorAll('.pin');
  var vuelta = 0;
  if (pins.length && !quieto) {
    setInterval(function () {
      pins.forEach(function (el) { el.classList.remove('turno'); });
      if (abierto) return;
      pins[vuelta % pins.length].classList.add('turno');
      vuelta++;
    }, 1400);
  }
  piezas.forEach(function (el) {
    var p = el.getAttribute('data-p');
    el.addEventListener('click', function () {
      mostrar(abierto === p ? null : p);
      if (abierto && el.classList.contains('pin')) {
        var fila = document.querySelector('.prob[data-p="' + p + '"]');
        if (fila) fila.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'nearest' });
      }
    });
  });

  // Por qué GIWA: la huella se ilumina un tramo por cada criterio que entra en pantalla.
  var huella = document.querySelector('.huella');
  var crits = document.querySelectorAll('.crit');
  if (huella && crits.length) {
    if (quieto || !hayIO) {
      huella.classList.add('l3');
    } else {
      var vistos = 0;
      var obsC = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          obsC.unobserve(e.target);
          vistos++;
          huella.classList.add('l' + Math.min(vistos, 3));
        });
      }, { rootMargin: '0px 0px -20% 0px' });
      crits.forEach(function (c) { obsC.observe(c); });
    }
  }

  // Contacto: el chat se carga recién al tocar «Hablar con el agente» o el panel. Sin JS, el botón lleva a Contacto.
  var boton = document.getElementById('abrirChat');
  var caja = document.getElementById('chatCaja');
  function abrirChat(e) {
    if (e) e.preventDefault();
    if (!caja.querySelector('iframe')) {
      var f = document.createElement('iframe');
      f.className = 'chat';
      f.src = caja.getAttribute('data-src');
      f.title = 'Chat con el agente de GIWA';
      caja.innerHTML = '';
      caja.appendChild(f);
    }
    boton.setAttribute('aria-expanded', 'true');
    caja.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'nearest' });
  }
  if (boton && caja) {
    boton.addEventListener('click', abrirChat);
    var reposo = caja.querySelector('.chat-reposo');
    if (reposo) reposo.addEventListener('click', abrirChat);
  }
})();
