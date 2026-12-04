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

  // Ejemplo de un sistema: el canal de entrada cambia en cada vuelta del dato (mismo ciclo que el CSS, 7 s).
  var canal = document.querySelector('.flujo .canal');
  if (canal && !quieto) {
    var canales = ['WhatsApp', 'Teams', 'Telegram'];
    var nc = 0;
    setInterval(function () { nc = (nc + 1) % canales.length; canal.textContent = canales[nc]; }, 7000);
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

  // Seguridad: cada punto muestra su título; al tocarlo se abre su texto y se cierra el anterior.
  // Sin JS todos quedan abiertos.
  var segs = document.querySelectorAll('.seg-t');
  function abrirSeg(b) {
    segs.forEach(function (x) {
      var si = x === b && x.getAttribute('aria-expanded') !== 'true';
      x.setAttribute('aria-expanded', String(si));
      document.getElementById(x.getAttribute('aria-controls')).hidden = !si;
    });
  }
  segs.forEach(function (b) { b.addEventListener('click', function () { abrirSeg(b); }); });
  abrirSeg(null);
})();
