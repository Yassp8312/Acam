import { initLayout, $ } from '../lib/layout.js';
import { getDirectiva } from '../lib/data.js';
import { person } from '../lib/render.js';

const [, list] = await Promise.all([initLayout(), getDirectiva()]);
if (list.length) {
  const [lead, ...rest] = list;
  $('#directiva-list').innerHTML = `
    <div class="board-lead">${person(lead)}</div>
    <div class="board-rest">${rest.map(person).join('')}</div>`;
}
