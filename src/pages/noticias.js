import { initLayout, $ } from '../lib/layout.js';
import { getNoticias } from '../lib/data.js';
import { newsCards } from '../lib/render.js';

const [, list] = await Promise.all([initLayout(), getNoticias()]);
$('#noticias-list').innerHTML = list.length
  ? newsCards(list)
  : `<div class="empty-note">
       <p>Todavía no hay noticias publicadas. Mientras tanto puedes ver los <a href="./eventos.html">eventos de la asociación</a>.</p>
     </div>`;
