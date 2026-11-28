import { initLayout, $ } from '../lib/layout.js';
import { getEventos } from '../lib/data.js';
import { timelineItems } from '../lib/render.js';

const [, list] = await Promise.all([initLayout(), getEventos()]);
$('#eventos-list').innerHTML = list.length
  ? timelineItems([...list].reverse())
  : '<li class="empty-note">Todavía no hay eventos publicados.</li>';
