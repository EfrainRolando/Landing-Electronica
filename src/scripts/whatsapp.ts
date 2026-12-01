// Después de abrir WhatsApp, la landing vuelve a la portada.
// Se espera un instante para que el navegador abra primero la pestaña o la app de WhatsApp.
export function volverAlInicio() {
  setTimeout(() => {
    if (location.pathname === '/') window.scrollTo({ top: 0 });
    else location.assign('/');
  }, 400);
}

export function abrirWhatsApp(url: string) {
  window.open(url, '_blank', 'noopener');
  volverAlInicio();
}
