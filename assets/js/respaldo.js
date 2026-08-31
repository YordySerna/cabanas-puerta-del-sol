/* Respaldo de la clase .js. Vivia en linea dentro del HTML; se movio a
   este archivo para poder declarar una CSP con script-src 'self', que
   bloquea todo script en linea. El comportamiento es identico. */
/* Red de seguridad: si app.js no carga (CDN caído, archivo movido, error de
     red), este temporizador quita la clase .js y todo el contenido que estaba
     escondido esperando su animación aparece igual. app.js lo cancela al
     arrancar. */
  window.respaldoJs = setTimeout(function () {
    document.documentElement.classList.remove("js");
  }, 2200);
