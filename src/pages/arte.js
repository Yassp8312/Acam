import { initLayout, $, param, notFound } from '../lib/layout.js';
import { getDisciplinas, getArtes, artesDe } from '../lib/data.js';
import { arteCards, disciplinaUrl } from '../lib/render.js';
import { esc, safeUrl, paras } from '../lib/util.js';

const [, grupos, artes] = await Promise.all([initLayout(), getDisciplinas(), getArtes()]);
const a = artes.find((x) => String(x.id) === String(param('id')));
const root = $('#arte-root');

if (!a) {
  notFound(root, 'Este arte marcial no existe o fue retirado.', './disciplinas.html', 'Ver todas las disciplinas');
} else {
  const g = grupos.find((x) => String(x.id) === String(a.disciplina_id));
  document.title = `${a.nombre} · ACAM`;
  const img = safeUrl(a.imagen_url);
  const hermanas = g ? artesDe(artes, g.id).filter((x) => x.id !== a.id) : [];
  const asunto = encodeURIComponent('Afiliación');
  root.innerHTML = `
    <section class="page-hero disc-hero">
      <div class="wrap">
        <nav class="crumb" aria-label="Ruta">
          <a href="./">Inicio</a><span aria-hidden="true">/</span>
          <a href="./disciplinas.html">Disciplinas</a><span aria-hidden="true">/</span>
          ${g ? `<a href="${disciplinaUrl(g)}">${esc(g.nombre)}</a><span aria-hidden="true">/</span>` : ''}
          <span aria-current="page">${esc(a.nombre)}</span>
        </nav>
        <h1 class="page-title">${esc(a.nombre)}</h1>
        <dl class="arte-meta">
          ${a.origen ? `<div><dt>Origen</dt><dd>${esc(a.origen)}</dd></div>` : ''}
          ${g ? `<div><dt>Grupo</dt><dd><a href="${disciplinaUrl(g)}">${esc(g.nombre)}</a></dd></div>` : ''}
        </dl>
      </div>
      ${g ? `<span class="disc-hero-script" aria-hidden="true">${esc(g.escritura)}</span>` : ''}
      <div class="belt belt-thin" aria-hidden="true"><div class="belt-band"></div></div>
    </section>

    <section class="section">
      <div class="wrap disc-detail">
        <div class="prose">
          ${img ? `<img class="prose-lead-img" src="${esc(img)}" alt="Práctica de ${esc(a.nombre)}" />` : ''}
          ${paras(a.descripcion)}
        </div>
        <aside class="styles-box" aria-labelledby="t-afil">
          <h2 id="t-afil">¿Practicas o enseñas ${esc(a.nombre)}?</h2>
          <p>Las escuelas y maestros de ${esc(a.nombre)} en Cuba pueden afiliarse a la ACAM para competir, certificar grados y participar en sus eventos.</p>
          <a class="btn btn-red" href="./contacto.html?asunto=${asunto}">Solicitar afiliación</a>
          ${g ? `<p class="styles-box-back"><a class="text-link" href="${disciplinaUrl(g)}">Volver a ${esc(g.nombre.toLowerCase())}</a></p>` : ''}
        </aside>
      </div>
    </section>

    ${
      hermanas.length
        ? `<section class="section section-grey" aria-labelledby="t-mas">
            <div class="wrap">
              <h2 id="t-mas" class="h2 section-title">Más ${esc(g.nombre.toLowerCase())}</h2>
              <div class="arte-grid">${arteCards(hermanas)}</div>
            </div>
          </section>`
        : ''
    }`;
}
