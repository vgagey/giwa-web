// Sólo para la home.
(function () {
  document.documentElement.classList.add('js');
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hayIO = 'IntersectionObserver' in window;

  // Menú: al bajar se vuelve más fino y muestra «Hablemos».
  var top = document.querySelector('.top');
  if (top) {
    var marcar = function () { top.classList.toggle('chico', scrollY > 120); };
    addEventListener('scroll', marcar, { passive: true });
    marcar();
  }

  // Problemas y soluciones: cada problema (al pasar el cursor o tocarlo) y cada punto del elefante abren
  // su solución. Todo arranca cerrado; tocar de nuevo lo abierto lo cierra. En celular, la solución se abre
  // dentro de la fila del problema.
  var pop = document.getElementById('pop');
  var piezas = document.querySelectorAll('.eco [data-p]');
  var abierto = null;
  function mostrar(p) {
    abierto = p;
    piezas.forEach(function (el) {
      el.setAttribute('aria-pressed', String(el.getAttribute('data-p') === p));
    });
    if (!pop) return;
    if (!p) { pop.hidden = true; return; }
    var sol = document.querySelector('.sol[data-s="' + p + '"]');
    if (!sol) return;
    pop.innerHTML = sol.innerHTML;
    pop.classList.toggle('ia', sol.classList.contains('ia'));
    pop.hidden = false;
    pop.style.animation = 'none'; void pop.offsetWidth; pop.style.animation = '';
  }
  var conCursor = matchMedia('(hover: hover)').matches;
  piezas.forEach(function (el) {
    var p = el.getAttribute('data-p');
    el.addEventListener('click', function () { mostrar(abierto === p ? null : p); });
    if (conCursor && el.classList.contains('prob')) {
      el.addEventListener('mouseenter', function () { if (abierto !== p) mostrar(p); });
    }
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

  // Metodología: la línea se llena al recorrer la sección y cada etapa se enciende al llegar.
  var linea = document.querySelector('.linea');
  if (linea) {
    var pasos = linea.querySelectorAll('.paso');
    var pintar = function (prog) {
      linea.style.setProperty('--prog', prog.toFixed(3));
      pasos.forEach(function (p, i) { p.classList.toggle('on', prog >= i / pasos.length + 0.02); });
    };
    if (quieto) {
      pintar(1);
    } else {
      var medir = function () {
        var r = linea.getBoundingClientRect();
        var prog = (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.35);
        pintar(Math.max(0, Math.min(1, prog)));
      };
      addEventListener('scroll', medir, { passive: true });
      addEventListener('resize', medir);
      medir();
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
