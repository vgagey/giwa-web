// Cotizador. En la home sólo se elige el paso 1 y el formulario lleva a /contacto/?m=…, donde sigue con eso marcado.
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbzWCaQA7M-9hqMRGVmHukGbpa3nrHOexUr6SJ-amC9DdrDOjzkoM1mDleJxBq3OSSYt-w/exec';

  // «No sé todavía» y los servicios se excluyen entre sí.
  var modulos = Array.prototype.slice.call(document.querySelectorAll('input[name="m"]'));
  modulos.forEach(function (m) {
    m.addEventListener('change', function () {
      if (!m.checked) return;
      modulos.forEach(function (x) { if ((x.value === 'nose') !== (m.value === 'nose')) x.checked = false; });
    });
  });

  var f = document.getElementById('cotizador');
  if (!f) return;
  var $ = function (id) { return document.getElementById(id); };
  var pasos = Array.prototype.slice.call(f.querySelectorAll('.cot-paso'));
  var actual = 'servicios';

  function nodo(tag, clase, texto) {
    var el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  }
  function casilla(nombre, valor) {
    var i = nodo('input');
    i.type = 'checkbox';
    i.name = nombre;
    i.value = valor;
    return i;
  }
  function icono(trazo) {
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
    svg.setAttribute('class', 'ico');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    path.setAttribute('d', trazo);
    svg.appendChild(path);
    return svg;
  }

  // Lo que se abre al elegir una tarjeta: botones de opciones o un campo de texto.
  function abrible(d) {
    if (!d.opciones && !d.campo) return null;
    var extra = nodo('div', 'tj-ex');
    extra.hidden = true;
    if (d.campo) {
      var campo = nodo('input', 'fc');
      campo.type = 'text';
      campo.maxLength = 120;
      campo.placeholder = d.campo;
      campo.setAttribute('aria-label', d.campo);
      extra.appendChild(campo);
      return extra;
    }
    extra.classList.add('ops');
    extra.setAttribute('role', 'group');
    extra.setAttribute('aria-label', d.titulo);
    d.opciones.forEach(function (o) {
      var op = nodo('label', 'op');
      op.appendChild(casilla('o-' + d.id, o));
      op.appendChild(nodo('span', '', o));
      extra.appendChild(op);
    });
    return extra;
  }

  // Paso 2: una tarjeta por funcionalidad del catálogo.
  var funciones = window.COTIZADOR.map(function (d) {
    var caja = nodo('div', 'tj'), label = nodo('label'), input = casilla('f', d.id), extra = abrible(d);
    var t = nodo('span', 'tj-t', d.titulo), ok = nodo('i', 'tj-ok');
    t.appendChild(nodo('span', 'tj-d', d.detalle));
    ok.setAttribute('aria-hidden', 'true');
    [input, icono(d.icono), t, ok].forEach(function (x) { label.appendChild(x); });
    caja.appendChild(label);
    if (extra) caja.appendChild(extra);
    input.addEventListener('change', function () {
      if (extra) extra.hidden = !input.checked;
      rotular();
    });
    $('cot-func').appendChild(caja);
    return { d: d, caja: caja, input: input, extra: extra };
  });

  function elegidos() { return modulos.filter(function (m) { return m.checked; }); }
  function titulo(input) { return input.parentNode.querySelector('.tj-t').firstChild.textContent.trim(); }
  function plazo() { var p = f.querySelector('input[name="plazo"]:checked'); return p ? p.value : ''; }

  // Sin servicios concretos no hay nada que detallar: ese paso se saltea.
  function orden() {
    var concreto = elegidos().some(function (m) { return m.value !== 'nose'; });
    return ['servicios', 'detalle', 'plazo', 'datos'].filter(function (p) { return p !== 'detalle' || concreto || !elegidos().length; });
  }

  function corresponde(fn) {
    return elegidos().some(function (m) { return fn.d.servicios.indexOf(m.value) !== -1; });
  }

  // Una línea por funcionalidad. Sólo cuentan las de los servicios que siguen elegidos.
  function detalle() {
    return funciones.filter(function (fn) { return fn.input.checked && corresponde(fn); }).map(function (fn) {
      var mas = fn.d.campo ? fn.extra.querySelector('input').value.trim()
        : fn.d.opciones ? Array.prototype.map.call(fn.extra.querySelectorAll('input:checked'), function (i) { return i.value; }).join(', ')
        : '';
      return fn.d.titulo + (mas ? ': ' + mas : '');
    }).join('\n');
  }

  function servicios() { return elegidos().map(titulo).join(', '); }

  // Medición: pasos vistos y pedidos enviados, nunca los datos de la persona.
  function medir(evento, datos) { if (window.gtag) window.gtag('event', evento, datos); }

  function aviso(t) { $('cot-aviso').textContent = t; $('cot-aviso').hidden = !t; }

  function resumen() {
    var dl = $('cot-res');
    dl.textContent = '';
    [['Necesitás', servicios()], ['Funcionalidades', detalle()], ['Para cuándo', plazo()]].forEach(function (r) {
      if (!r[1]) return;
      var dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = r[0];
      dd.textContent = r[1];
      dl.appendChild(dt);
      dl.appendChild(dd);
    });
  }

  function rotular() {
    $('cot-sig').textContent = actual === 'datos' ? 'Solicitar presupuesto'
      : actual === 'detalle' && !detalle() ? 'Saltear' : 'Siguiente';
  }

  function progreso() {
    var o = orden(), i = o.indexOf(actual);
    $('cot-i').textContent = i + 1;
    $('cot-n').textContent = o.length;
    f.style.setProperty('--av', (i + 1) / o.length);
  }

  function ir(paso, enfocar) {
    actual = paso;
    medir('cotizador_paso', { paso: paso });
    pasos.forEach(function (p) { p.hidden = p.getAttribute('data-paso') !== paso; });
    funciones.forEach(function (fn) { fn.caja.hidden = !corresponde(fn); });
    if (paso === 'datos') resumen();
    progreso();
    $('cot-ant').hidden = paso === 'servicios';
    rotular();
    aviso('');
    if (!enfocar) return;
    f.querySelector('[data-paso="' + paso + '"] legend').focus({ preventScroll: true });
    if (f.getBoundingClientRect().top < 0) f.scrollIntoView({ block: 'start' });
  }

  function falta() {
    if (actual === 'servicios' && !elegidos().length) return 'Elegí al menos una opción.';
    if (actual === 'plazo' && !plazo()) return 'Elegí para cuándo lo necesitás.';
    if (actual !== 'datos') return '';
    var mal = !f.nombre.value.trim() ? [f.nombre, 'Completá tu nombre.']
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim()) ? [f.email, 'Revisá el email.']
      : !f.acepta.checked ? [f.acepta, 'Necesitamos que aceptes la política de datos.'] : null;
    if (!mal) return '';
    mal[0].focus();
    return mal[1];
  }

  function enviar() {
    var boton = $('cot-sig');
    boton.disabled = $('cot-ant').disabled = true;
    boton.textContent = 'Enviando…';
    fetch(API, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'presupuesto', servicios: servicios(), detalle: detalle(), plazo: plazo(),
        nombre: f.nombre.value, empresa: f.empresa.value, email: f.email.value,
        telefono: f.telefono.value, idea: f.idea.value,
        sitio: f.sitio.value, acepta: f.acepta.checked
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res.ok) { aviso(res.error); return; }
        medir('generate_lead', { servicios: servicios(), plazo: plazo() });
        f.hidden = true;
        $('cot-ok').hidden = false;
        $('cot-ok').focus();
      })
      .catch(function () { aviso('No pudimos enviarlo. Probá de nuevo en un rato.'); })
      .finally(function () {
        boton.disabled = $('cot-ant').disabled = false;
        rotular();
      });
  }

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if ($('cot-sig').disabled) return;
    var error = falta();
    aviso(error);
    if (error) return;
    if (actual === 'datos') { enviar(); return; }
    var o = orden();
    ir(o[o.indexOf(actual) + 1], true);
  });
  $('cot-ant').addEventListener('click', function () { var o = orden(); ir(o[o.indexOf(actual) - 1], true); });
  modulos.forEach(function (m) { m.addEventListener('change', function () { aviso(''); progreso(); }); });

  // Lo elegido en la home llega marcado y se sigue desde el paso siguiente.
  var pedidos = new URLSearchParams(location.search).getAll('m');
  if (pedidos.length) modulos.forEach(function (m) { m.checked = pedidos.indexOf(m.value) !== -1; });
  ir(pedidos.length && elegidos().length ? orden()[1] : 'servicios');
})();
