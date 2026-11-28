import { initLayout, $ } from '../lib/layout.js';
import { getDisciplinas, getEventos, getNoticias, getArtes } from '../lib/data.js';
import { disciplinaRows, timelineItems, newsCards } from '../lib/render.js';
import { fechaLarga } from '../lib/util.js';

const [a, disciplinas, eventos, noticias, artes] = await Promise.all([
  initLayout(),
  getDisciplinas(),
  getEventos({ ultimos: 3 }),
  getNoticias({ limit: 3 }),
  getArtes(),
]);

if (a.fecha_constitucion) {
  $('[data-fecha-constitucion]').textContent = `Constituida oficialmente el ${fechaLarga(a.fecha_constitucion)} por la Dirección Nacional del INDER.`;
}
$('#home-disciplinas').innerHTML = disciplinaRows(disciplinas, { compact: true, artes });
$('#home-eventos').innerHTML = timelineItems(eventos);
if (noticias.length) {
  $('#home-noticias').innerHTML = newsCards(noticias);
  $('#home-noticias-sec').hidden = false;
}
