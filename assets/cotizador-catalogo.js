// Funcionalidades del paso 2 del cotizador. Para sumar una, agregarla acá: la tarjeta y el resumen salen solos.
//   servicios: con cuáles aparece (software, automatizacion, agentes, integraciones, dashboards, consultoria).
//              Si se eligen varios servicios, la tarjeta se muestra una sola vez.
//   opciones:  (opcional) botones que se abren al elegir la tarjeta.
//   campo:     (opcional) campo de texto que se abre al elegir la tarjeta.
//   icono:     trazo SVG sobre 24 × 24.
window.COTIZADOR = [
  { id: 'canales', titulo: 'Canales de atención', detalle: 'Por dónde conversa el agente', servicios: ['agentes'],
    opciones: ['WhatsApp', 'Instagram', 'Telegram', 'Teams', 'Web chat', 'Email', 'Google Chat'],
    icono: 'M4 5h16v11H9l-5 4z' },
  { id: 'sistemas', titulo: 'Conectar mi sistema', detalle: 'ERP, CRM, Google, Microsoft u otro', servicios: ['automatizacion', 'integraciones', 'agentes', 'software'],
    campo: '¿Qué sistema usás?',
    icono: 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4' },
  { id: 'turnos', titulo: 'Turnos y agenda', detalle: 'Reservas, cambios y recordatorios', servicios: ['agentes', 'software'],
    icono: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4' },
  { id: 'panel', titulo: 'Panel para el equipo', detalle: 'Usuarios, permisos, altas y edición', servicios: ['software', 'agentes'],
    icono: 'M4 4h16v16H4zM4 9h16M10 9v11' },
  { id: 'archivos', titulo: 'Lectura de archivos', detalle: 'Facturas, PDF, Excel, fotos o audios', servicios: ['automatizacion', 'agentes'],
    icono: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6' },
  { id: 'aprobaciones', titulo: 'Aprobaciones', detalle: 'Circuitos de validación', servicios: ['automatizacion', 'software'],
    icono: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12l3 3 5-6' },
  { id: 'avisos', titulo: 'Avisos automáticos', detalle: 'Por WhatsApp o email', servicios: ['automatizacion', 'software'],
    icono: 'M6 17v-6a6 6 0 0 1 12 0v6l2 1H4zM10 21h4' },
  { id: 'datos', titulo: 'Usar datos que ya tengo', detalle: 'Base de datos, Excel o CSV', servicios: ['dashboards', 'integraciones', 'software'],
    icono: 'M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3' },
  { id: 'tablero', titulo: 'Tablero de indicadores', detalle: 'Los KPIs del negocio, con alertas', servicios: ['dashboards', 'software'],
    icono: 'M4 20h16M7 16v-5M12 16V6M17 16v-8' },
  { id: 'reportes', titulo: 'Reportes', detalle: 'Generarlos y enviarlos por mail', servicios: ['dashboards', 'automatizacion'],
    icono: 'M21 3L10 14M21 3l-7 18-4-7-7-4z' },
  { id: 'diagnostico', titulo: 'Diagnóstico', detalle: 'Cómo se trabaja hoy', servicios: ['consultoria'],
    icono: 'M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM20 20l-4.2-4.2' },
  { id: 'ruta', titulo: 'Hoja de ruta', detalle: 'Qué mejorar y en qué orden', servicios: ['consultoria'],
    icono: 'M6 21V4M6 5h12l-3 4 3 4H6' }
];
