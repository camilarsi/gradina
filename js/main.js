(function () {
  'use strict';

  var SITE = window.SITE || {};

  // ---------- Links de contacto (se completan desde config.js) ----------
  document.querySelectorAll('[data-brand]').forEach(function (node) {
    if (SITE.brand) node.textContent = SITE.brand;
  });

  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var text = a.getAttribute('data-wa');
    a.href = 'https://wa.me/' + SITE.whatsapp + (text ? '?text=' + encodeURIComponent(text) : '');
    a.target = '_blank';
    a.rel = 'noopener';
  });

  document.querySelectorAll('[data-email]').forEach(function (a) {
    a.href = 'mailto:' + SITE.email;
  });

  document.querySelectorAll('[data-instagram]').forEach(function (a) {
    a.href = SITE.instagram;
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // ---------- Menú del celular: se cierra al elegir un destino ----------
  var menuMovil = document.querySelector('.menu-mov');
  document.querySelectorAll('.menu-mov-panel a').forEach(function (a) {
    a.addEventListener('click', function () {
      if (menuMovil) menuMovil.removeAttribute('open');
    });
  });

  // ---------- "Presupuesto": deja elegido el tipo de consulta en el formulario ----------
  document.querySelectorAll('[data-tipo]').forEach(function (a) {
    a.addEventListener('click', function () {
      var tipo = document.getElementById('f-tipo');
      if (tipo) tipo.value = a.getAttribute('data-tipo');
    });
  });

  // ---------- Formulario de consulta: se reenvía por WhatsApp ----------
  // El sitio no tiene servidor ni permite enviar formularios (ver la política de seguridad de cada página),
  // así que la consulta se arma como mensaje y se abre WhatsApp con el número de config.js.
  var form = document.querySelector('[data-consulta]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var aviso = form.querySelector('.consulta-aviso');

      if (!/^\d{8,15}$/.test(SITE.whatsapp || '')) {
        aviso.textContent = 'No se pudo abrir WhatsApp. Se puede escribir por email.';
        return;
      }

      var datos = new FormData(form);
      function valor(nombre) {
        return String(datos.get(nombre) || '').trim();
      }

      var lineas = ['Hola, quiero hacer una consulta.', '', 'Nombre: ' + valor('nombre'), 'Email: ' + valor('email')];
      if (valor('empresa')) lineas.push('Empresa o proyecto: ' + valor('empresa'));
      lineas.push('Tipo de consulta: ' + valor('tipo'), '', valor('mensaje'));

      var destino = 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(lineas.join('\n'));

      // Se intenta en una pestaña nueva; si el navegador la bloquea, se sigue en la misma pestaña.
      var ventana = window.open(destino, '_blank');
      if (ventana) {
        ventana.opener = null;
        aviso.textContent = 'Se abrió WhatsApp con la consulta lista para enviar.';
      } else {
        aviso.textContent = 'Abriendo WhatsApp…';
        window.location.href = destino;
      }
    });
  }
})();
