import { initLayout, $ } from '../lib/layout.js';
import { getValores } from '../lib/data.js';
import { esc, paras } from '../lib/util.js';

const [a, valores] = await Promise.all([initLayout(), getValores()]);
$('#historia').innerHTML = paras(a.historia);
$('#valores').innerHTML = valores.map((v) => `<li><h3>${esc(v.titulo)}</h3><p>${esc(v.descripcion)}</p></li>`).join('');
