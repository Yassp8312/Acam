import { initLayout, $, param, notFound } from '../lib/layout.js';
import { getDisciplinas, getArtes, artesDe } from '../lib/data.js';
import { disciplinaRows, arteCards } from '../lib/render.js';
import { esc, safeUrl, paras } from '../lib/util.js';

const [, list, artes] = await Promise.all([initLayout(), getDisciplinas(), getArtes()]);
const d = list.find((x) => String(x.id) === String(param('id')));
const root = $('#disciplina-root');

if (!d) {
  notFound(root, 'Este grupo de disciplinas no existe o fue retirado.', './disciplinas.html', 'Ver todas las disciplinas');
} else {
  document.title = `${d.nombre} · ACAM`;
  const img = safeUrl(d.imagen_url);
  const suyas = artesDe(artes, d.id);
  const otras = list.filter((x) => x.id !== d.id);
  root.innerHTML = `
    <section class="page-hero disc-hero">
      <div class="wrap">
        <nav class="crumb" aria-label="Ruta"><a href="./">Inicio</a><span aria-hidden="true">/</span><a href="./disciplinas.html">Disciplinas</a><span aria-hidden="true">/</span><span aria-current="page">${esc(d.nombre)}</span></nav>
        <h1 class="page-title">${esc(d.nombre)}</h1>
      </div>
      <span class="disc-hero-script" aria-hidden="true">${esc(d.escritura)}</span>
      <div class="belt belt-thin" aria-hidden="true"><div class="belt-band"></div></div>
    </section>

    <section class="section">
      <div class="wrap disc-detail">
        <div class="prose">
          ${paras(d.descripcion)}
          ${img ? `<img src="${esc(img)}" alt="" />` : ''}
        </div>
        <aside class="styles-box" aria-labelledby="t-afil">
          <h2 id="t-afil">¿Tu escuela practica alguna de estas artes?</h2>
          <p>Si todavía no está afiliada a la ACAM, escríbenos y te explicamos los pasos.</p>
          <a class="btn btn-red" href="./contacto.html?asunto=Afiliación">Solicitar afiliación</a>
        </aside>
      </div>
    </section>

    <section class="section section-grey" aria-labelledby="t-artes">
      <div class="wrap">
        <h2 id="t-artes" class="h2 section-title">Artes de este grupo</h2>
        ${suyas.length ? `<div class="arte-grid">${arteCards(suyas)}</div>` : '<p class="empty-note">Todavía no hay artes marciales publicadas en este grupo.</p>'}
      </div>
    </section>

    <section class="section section-dark" aria-labelledby="t-otras">
      <div class="wrap">
        <h2 id="t-otras" class="h2 section-title">Otros grupos</h2>
        <div class="disc-list">${disciplinaRows(otras, { compact: true, artes })}</div>
      </div>
    </section>`;
}
