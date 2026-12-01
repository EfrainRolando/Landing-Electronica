// Todos los datos del negocio en un solo lugar.
// Para cambiar un texto, un teléfono o una pregunta, editá este archivo: no hace falta tocar los componentes.

export const negocio = {
  nombre: 'Electrónica Don Bosco',
  whatsapp: '5493513799931', // formato internacional: 54 + 9 + característica sin 0 + número sin 15
  telefonoVisible: '351 379-9931',
  direccion: 'José María Terrero 168',
  barrio: 'Barrio Don Bosco',
  ciudad: 'Córdoba',
  horarios: ['Lunes a viernes de 9 a 18 h', 'Sábados de 9 a 15 h'],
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
  { titulo: 'Traés el equipo', texto: 'Antes podés escribirnos por WhatsApp con una foto o un video de la falla.' },
  { titulo: 'Revisión y presupuesto', texto: 'Lo abrimos, encontramos la falla y te pasamos el precio. No reparamos nada sin tu OK.' },
  { titulo: 'Reparación con garantía', texto: `Si aceptás, la revisión es sin cargo. Te avisamos cuando está listo y retirás con ${negocio.garantiaDias} días de garantía.` },
];

export const ventajas = [
  { dato: '$0', texto: 'De revisión si hacés la reparación con nosotros.' },
  { dato: `${negocio.garantiaDias} días`, texto: 'De garantía escrita sobre la reparación.' },
  { dato: 'Sin sorpresas', texto: 'Te pasamos el precio antes de tocar nada.' },
  { dato: '1 chat', texto: 'Seguís todo el proceso por WhatsApp.' },
];

export const preguntas = [
  ['¿Cuánto sale la revisión?', 'Si aceptás el presupuesto y reparamos el equipo, la revisión es sin cargo. Si decidís no repararlo, se cobra un costo de revisión que te informamos al recibir el equipo.'],
  ['¿Por qué no me pasan el precio por WhatsApp?', 'Porque una misma falla puede tener varias causas. Con fotos o videos te damos una idea, pero el precio cerrado lo damos después de abrir el equipo.'],
  ['¿Cuánto tarda una reparación?', 'Depende de la falla y del repuesto. Te damos el plazo junto con el presupuesto y te avisamos por WhatsApp cuando está listo.'],
  ['¿Pierdo mis archivos?', 'No borramos nada salvo que haga falta, y en ese caso te avisamos antes. Si querés, hacemos un backup.'],
  ['¿Qué cubre la garantía?', `${negocio.garantiaDias} días sobre la falla reparada y los repuestos que cambiamos.`],
  ['¿Cómo pago?', `${negocio.mediosDePago}.`],
];
