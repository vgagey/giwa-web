// Cotizador. En la home sólo se elige el paso 1 y el formulario lleva a /contacto/?m=…, donde sigue con eso marcado.
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbyz5Ls8V82rhw46viY9YZrwL_v59tiiOGmshU9_WG4bFDjFfUGld1JFIpC7RHL-FxscJg/exec';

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

  function elegidos() { return modulos.filter(function (m) { return m.checked; }); }
  function texto(input) { return input.parentNode.textContent.trim(); }
  function plazo() { var p = f.querySelector('input[name="plazo"]:checked'); return p ? p.value : ''; }

  // Sin servicios concretos no hay nada que detallar: ese paso se saltea.
  function orden() {
    var concreto = elegidos().some(function (m) { return m.value !== 'nose'; });
    return ['servicios', 'detalle', 'plazo', 'datos'].filter(function (p) { return p !== 'detalle' || concreto || !elegidos().length; });
  }

  // Sólo cuenta el detalle de los servicios que siguen elegidos.
  function detalle() {
    return elegidos().map(function (m) {
      var grupo = f.querySelector('[data-det="' + m.value + '"]');
      var ops = grupo ? Array.prototype.map.call(grupo.querySelectorAll('input:checked'), function (i) { return i.value; }) : [];
      return ops.length ? texto(m) + ': ' + ops.join(', ') : '';
    }).filter(Boolean).join(' · ');
  }

  function servicios() { return elegidos().map(texto).join(', '); }

  function aviso(t) { $('cot-aviso').textContent = t; $('cot-aviso').hidden = !t; }

  function resumen() {
    var dl = $('cot-res');
    dl.textContent = '';
    [['Necesitás', servicios()], ['Incluye', detalle()], ['Para cuándo', plazo()]].forEach(function (r) {
      if (!r[1]) return;
      var dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = r[0];
      dd.textContent = r[1];
      dl.appendChild(dt);
      dl.appendChild(dd);
    });
  }

  function progreso() {
    var o = orden(), i = o.indexOf(actual);
    $('cot-i').textContent = i + 1;
    $('cot-n').textContent = o.length;
    f.style.setProperty('--av', (i + 1) / o.length);
  }

  function ir(paso, enfocar) {
    actual = paso;
    pasos.forEach(function (p) { p.hidden = p.getAttribute('data-paso') !== paso; });
    f.querySelectorAll('.det').forEach(function (d) {
      d.hidden = !elegidos().some(function (m) { return m.value === d.getAttribute('data-det'); });
    });
    if (paso === 'datos') resumen();
    progreso();
    $('cot-ant').hidden = paso === 'servicios';
    $('cot-sig').textContent = paso === 'datos' ? 'Pedir presupuesto' : 'Siguiente';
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
      : !f.empresa.value.trim() ? [f.empresa, 'Completá tu empresa.']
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
        nombre: f.nombre.value, empresa: f.empresa.value, email: f.email.value, idea: f.idea.value,
        sitio: f.sitio.value, acepta: f.acepta.checked
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res.ok) { aviso(res.error); return; }
        f.hidden = true;
        $('cot-ok').hidden = false;
        $('cot-ok').focus();
      })
      .catch(function () { aviso('No pudimos enviarlo. Probá de nuevo en un rato.'); })
      .finally(function () {
        boton.disabled = $('cot-ant').disabled = false;
        boton.textContent = 'Pedir presupuesto';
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
