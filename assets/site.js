(function () {
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Medición: clics en WhatsApp y email. Sin Analytics configurado no hace nada.
  document.addEventListener('click', function (e) {
    var a = window.gtag && e.target.closest('a[href^="https://wa.me/"], a[href^="mailto:"]');
    if (a) window.gtag('event', 'contacto_directo', { canal: a.protocol === 'mailto:' ? 'email' : 'whatsapp' });
  });

  // Menú del celular.
  var top = document.querySelector('.top');
  var menu = top.querySelector('.menu-btn');
  top.classList.add('con-menu');
  menu.addEventListener('click', function () {
    var abierto = top.classList.toggle('abierto');
    menu.setAttribute('aria-expanded', String(abierto));
    menu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  });

  // Submenú de Demos: se abre con su flecha y se cierra al tocar en otro lado.
  document.querySelectorAll('.sub').forEach(function (sub) {
    var btn = sub.querySelector('.sub-btn');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var abierto = sub.classList.toggle('abierto');
      btn.setAttribute('aria-expanded', String(abierto));
    });
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.sub.abierto').forEach(function (sub) {
      if (sub.contains(e.target)) return;
      sub.classList.remove('abierto');
      sub.querySelector('.sub-btn').setAttribute('aria-expanded', 'false');
    });
  });

  // Casos: carrusel de slides con flechas y contador.
  document.querySelectorAll('.carrusel').forEach(function (car) {
    var pista = car.querySelector('.car-pista');
    var total = pista.querySelectorAll('img').length;
    var ant = car.querySelector('.car-ant'), sig = car.querySelector('.car-sig'), num = car.querySelector('.car-i');
    function actual() { return Math.round(pista.scrollLeft / pista.clientWidth); }
    function marcar() {
      var i = actual();
      num.textContent = i + 1;
      ant.disabled = i === 0;
      sig.disabled = i >= total - 1;
    }
    function ir(d) { pista.scrollTo({ left: (actual() + d) * pista.clientWidth, behavior: quieto ? 'auto' : 'smooth' }); }
    ant.addEventListener('click', function () { ir(-1); });
    sig.addEventListener('click', function () { ir(1); });
    pista.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); ir(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); ir(1); }
    });
    pista.addEventListener('scroll', marcar, { passive: true });
    marcar();
  });

  if (quieto) {
    document.querySelectorAll('video[autoplay]').forEach(function (v) { v.pause(); });
    return;
  }
  if (!('IntersectionObserver' in window)) return;

  // Los títulos, textos y tarjetas aparecen al llegar a ellos.
  var aparece = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('on');
      aparece.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.sec-w > *, .dos > *, .grid3 > *, .valor, .banda-txt').forEach(function (el) {
    if (el.querySelector && el.querySelector('.grid3')) return;
    el.classList.add('rv');
    aparece.observe(el);
  });

  // El video de la banda se baja y corre sólo cuando está a la vista.
  document.querySelectorAll('video[data-src]').forEach(function (v) {
    new IntersectionObserver(function (entradas) {
      if (entradas[0].isIntersecting) {
        if (!v.src) v.src = v.dataset.src;
        v.play().catch(function () {});
      } else {
        v.pause();
      }
    }, { rootMargin: '200px' }).observe(v);
  });
})();
