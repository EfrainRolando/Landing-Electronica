// Todos los datos del negocio en un solo lugar.
// Para cambiar un texto, un teléfono o una pregunta, editá este archivo: no hace falta tocar los componentes.

export const negocio = {
  nombre: 'Electrónica Don Bosco',
  whatsapp: '5493516811616', // formato internacional: 54 + 9 + característica sin 0 + número sin 15
  telefonoVisible: '351 681-1616',
  direccion: 'José María Terrero 168',
  barrio: 'Barrio Don Bosco',
  ciudad: 'Córdoba',
  horarios: ['Lunes a viernes de 9 a 18 h', 'Sábados de 9 a 13 h'],
  garantiaDias: 60,
  mediosDePago: 'Efectivo, transferencia o Mercado Pago',
  // Dirección pública actual; cambiar cuando se compre el dominio .com.ar (también en astro.config.mjs)
  url: 'https://landing-electronica.electronicadonbosco.workers.dev',
};

export const direccionCompleta = `${negocio.direccion}, ${negocio.barrio}, ${negocio.ciudad}`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${negocio.direccion}, ${negocio.ciudad}, Argentina`)}`;

export const waLink =(texto?: string) =>
  `https://wa.me/${negocio.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;

// Equipos que reparamos (sin detallar fallas: cualquier problema del equipo)
export const reparaciones = [
  { titulo: 'Notebooks', icono: '<rect x="10" y="12" width="36" height="24" rx="2"/><path d="M4 42h48l-4 4H8z"/>' },
  { titulo: 'PCs', icono: '<rect x="8" y="8" width="26" height="40" rx="3"/><circle cx="21" cy="34" r="5"/><path d="M14 16h14M38 22h12v26H38z"/>' },
  { titulo: 'Consolas', icono: '<path d="M18 6q5-2 10 0v44H18z"/><path d="M28 6h8q4 1 4 5v39H28z"/>' },
  { titulo: 'Joysticks', icono: '<path d="M8 32q2-10 12-10h16q10 0 12 10l3 10q1 6-4 6-4 0-7-5l-3-4H19l-3 4q-3 5-7 5-5 0-4-6z"/><circle cx="21" cy="34" r="3"/><circle cx="35" cy="34" r="3"/>' },
  { titulo: 'Televisores', icono: '<rect x="4" y="10" width="48" height="30" rx="2"/><path d="M22 46h12M28 40v6"/>' },
];

// Service y mantenimiento preventivo
export const service = [
  { titulo: 'Service de notebooks', texto: 'Limpieza interna, ventiladores y revisión general.' },
  { titulo: 'Service de PCs', texto: 'Limpieza de gabinete, coolers y fuente.' },
  { titulo: 'Service de consolas', texto: 'Limpieza para que no se caliente ni haga ruido.' },
  { titulo: 'Cambio de pasta térmica', texto: 'Baja la temperatura y evita que el equipo se apague.' },
  { titulo: 'Limpieza de ventiladores', texto: 'Menos ruido y mejor refrigeración.' },
  { titulo: 'Formateo e instalación', texto: 'Sistema operativo, drivers y programas.' },
];

export const pasos = [
  { titulo: 'Nos escribís por WhatsApp', texto: 'Contanos qué le pasa al equipo. Si podés, mandá una foto o un video de la falla.' },
  { titulo: 'Te pasamos el presupuesto', texto: 'En la mayoría de los casos te lo damos por WhatsApp. Si la falla es compleja, traés el equipo y lo revisamos.' },
  { titulo: 'Reparación con garantía', texto: `No reparamos nada sin tu OK. Te avisamos cuando está listo y retirás con ${negocio.garantiaDias} días de garantía.` },
];

export const ventajas = [
  { dato: '$0', texto: 'De revisión si hacés la reparación con nosotros.' },
  { dato: `${negocio.garantiaDias} días`, texto: 'De garantía escrita sobre la reparación.' },
  { dato: 'Sin sorpresas', texto: 'Te pasamos el precio antes de tocar nada.' },
  { dato: '1 chat', texto: 'Seguís todo el proceso por WhatsApp.' },
];

export const preguntas = [
  ['¿Me pueden pasar el presupuesto por WhatsApp?', 'Sí, en la mayoría de los casos. Contanos qué le pasa al equipo y, si podés, mandá fotos o un video. Si la falla es compleja, vamos a necesitar que traigas el equipo para revisarlo.'],
  ['¿Cuánto sale la revisión?', 'Si hace falta revisar el equipo y después lo reparamos con nosotros, la revisión es sin cargo. Si decidís no repararlo, se cobra un costo de revisión que te informamos al recibir el equipo.'],
  ['¿Cuánto tarda una reparación?', 'Depende de la falla y del repuesto. Te damos el plazo junto con el presupuesto y te avisamos por WhatsApp cuando está listo.'],
  ['¿Pierdo mis archivos?', 'No borramos nada salvo que haga falta, y en ese caso te avisamos antes. Si querés, hacemos un backup.'],
  ['¿Qué cubre la garantía?', `${negocio.garantiaDias} días sobre la falla reparada y los repuestos que cambiamos.`],
  ['¿Cómo pago?', `${negocio.mediosDePago}.`],
];

// Quiénes somos (las fotos están en public/equipo/)
export const equipo = [
  {
    nombre: 'Javier Rolando',
    foto: '/equipo/javier.webp',
    texto: ['Técnico especialista en electrónica, especializado en microelectrónica.', 'Más de 20 años reparando equipos.'],
  },
  {
    nombre: 'Efrain Rolando',
    foto: '/equipo/efrain.webp',
    texto: ['Técnico electrónico egresado del Instituto Técnico Salesiano Villada.', 'Estudiante de 5.º año de Ingeniería en Sistemas de Información.'],
  },
];
