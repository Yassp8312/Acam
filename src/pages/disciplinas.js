import { initLayout, $ } from '../lib/layout.js';
import { getDisciplinas } from '../lib/data.js';
import { disciplinaRows } from '../lib/render.js';

const [, list] = await Promise.all([initLayout(), getDisciplinas()]);
$('#disciplinas-list').innerHTML = disciplinaRows(list);
