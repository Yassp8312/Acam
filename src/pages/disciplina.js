import { initLayout, $, param, notFound } from '../lib/layout.js';
import { getDisciplinas } from '../lib/data.js';
import { disciplinaRows } from '../lib/render.js';
import { esc, safeUrl, paras } from '../lib/util.js';

const [, list] = await Promise.all([initLayout(), getDisciplinas()]);
const id = param('id');
const d = list.find((x) => String(x.id) === String(id));
const root = $('#disciplina-root');

if (!d) {
  notFound(root, 'Esta disciplina no existe o fue retirada.', './disciplinas.html', 'Ver todas las disciplinas');
} else {
  document.title = `${d.nombre} · ACAM`;
  const artes = Array.isArray(d.artes) ? d.artes : [];
  const img = safeUrl(d.imagen_url);
  const otras = list.filter((x) => x.id !== d.id);
  root.innerHTML = `
    <section class="page-hero disc-hero">
      <div class="wrap">
        <nav class="crumb" aria-label="Ruta"><a href="./">Inicio</a><span aria-hidden="true">/</span><a href="./disciplinas.html">Disciplinas</a><span aria-hidden="true">/</span><span>${esc(d.nombre)}</span></nav>
        <h1 class="page-title">${esc(d.nombre)}</h1>
      </div>
      <span class="disc-hero-script" aria-hidden="true">${esc(d.escritura)}</span>
      <div class="belt belt-thin" aria-hidden="true"><div class="belt-band"></div></div>
    </section>

    <section class="section">
      <div class="wrap disc-detail">
        <div class="prose">
          ${paras(d.descripcion)}
          ${img ? `<img src="${esc(img)}" alt="Práctica de ${esc(d.nombre.toLowerCase())}" />` : ''}
        </div>
        <aside class="styles-box" aria-labelledby="t-estilos">
          <h2 id="t-estilos">Estilos en este grupo</h2>
          <ul>${artes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <p>¿Tu escuela practica alguno de estos estilos y aún no está afiliada?</p>
          <a class="btn btn-red" href="./contacto.html?asunto=Afiliación">Solicitar afiliación</a>
        </aside>
      </div>
    </section>

    <section class="section section-dark" aria-labelledby="t-otras">
      <div class="wrap">
        <h2 id="t-otras" class="h2 section-title">Otras disciplinas</h2>
        <div class="disc-list">${disciplinaRows(otras, { compact: true })}</div>
      </div>
    </section>`;
}
