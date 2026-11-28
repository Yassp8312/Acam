import { initLayout, $, $$, contactRows, param } from '../lib/layout.js';
import { sendMessage } from '../lib/data.js';

const a = await initLayout();
$('#contact-list').innerHTML = contactRows(a)
  .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
  .join('');

const form = $('#contact-form');
const status = $('.form-status', form);
const btn = $('button[type="submit"]', form);

const asunto = param('asunto');
if (asunto && $$('option', form.asunto).some((o) => o.value === asunto)) {
  form.asunto.value = asunto;
  if (asunto === 'Afiliación' && !form.mensaje.value) {
    form.mensaje.placeholder = 'Cuéntanos el nombre de tu escuela, el arte marcial que practican, la provincia y cuántos practicantes tienen.';
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  status.className = 'form-status';
  status.textContent = '';
  if (form.web.value) return; // bot

  let firstBad = null;
  for (const name of ['nombre', 'email', 'mensaje']) {
    const el = form[name];
    const v = el.value.trim();
    const ok = v && (name !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (!ok && !firstBad) firstBad = el;
  }
  if (firstBad) {
    status.classList.add('err');
    status.textContent = 'Revisa los campos marcados: nombre, correo válido y mensaje son obligatorios.';
    firstBad.focus();
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Enviando…';
  try {
    await sendMessage({
      nombre: form.nombre.value.trim(),
      email: form.email.value.trim(),
      asunto: form.asunto.value,
      mensaje: form.mensaje.value.trim(),
    });
    form.reset();
    status.classList.add('ok');
    status.textContent = 'Mensaje enviado. Te responderemos al correo que indicaste.';
  } catch (err) {
    status.classList.add('err');
    status.textContent = err.message;
  } finally {
    btn.disabled = false;
    btn.textContent = 'Enviar mensaje';
  }
});
