import { initLayout, $, param, notFound } from '../lib/layout.js';
import { getNoticia, getNoticias } from '../lib/data.js';
import { newsCards } from '../lib/render.js';
import { esc, safeUrl, paras, fechaLarga } from '../lib/util.js';

const id = param('id');
const [, n, recientes] = await Promise.all([initLayout(), id ? getNoticia(id) : null, getNoticias({ limit: 4 })]);
const root = $('#noticia-root');

if (!n) {
  notFound(root, 'Esta noticia no existe o ya no está publicada.', './noticias.html', 'Ver todas las noticias');
} else {
  document.title = `${n.titulo} · ACAM`;
  const img = safeUrl(n.imagen_url);
  const otras = recientes.filter((x) => String(x.id) !== String(n.id)).slice(0, 3);
  root.innerHTML = `
    <article>
      <header class="page-hero">
        <div class="wrap">
          <nav class="crumb" aria-label="Ruta"><a href="./">Inicio</a><span aria-hidden="true">/</span><a href="./noticias.html">Noticias</a></nav>
          <h1 class="page-title page-title-article">${esc(n.titulo)}</h1>
          <p class="page-lead"><time datetime="${esc(n.fecha)}">${esc(fechaLarga(n.fecha))}</time></p>
        </div>
        <div class="belt belt-thin" aria-hidden="true"><div class="belt-band"></div></div>
      </header>
      <div class="section">
        <div class="wrap article">
          ${n.resumen ? `<p class="lead">${esc(n.resumen)}</p>` : ''}
          ${img ? `<img src="${esc(img)}" alt="" />` : ''}
          <div class="prose">${paras(n.contenido)}</div>
        </div>
      </div>
    </article>
    ${
      otras.length
        ? `<section class="section section-grey" aria-labelledby="t-mas"><div class="wrap">
             <h2 id="t-mas" class="h2 section-title">Más noticias</h2>
             <div class="news">${newsCards(otras)}</div></div></section>`
        : ''
    }`;
}
