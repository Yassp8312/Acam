// Fragmentos de HTML reutilizados en varias páginas
import { esc, safeUrl, fechaLarga, mesAnio, iniciales } from './util.js';

export const disciplinaUrl = (d) => `./disciplina.html?id=${encodeURIComponent(d.id)}`;
export const arteUrl = (a) => `./arte.html?id=${encodeURIComponent(a.id)}`;
export const noticiaUrl = (n) => `./noticia.html?id=${encodeURIComponent(n.id)}`;

/** Primer párrafo recortado, para tarjetas */
export const extracto = (txt, max = 150) => {
  const p = String(txt ?? '').split(/\n{2,}/)[0].trim();
  return p.length > max ? p.slice(0, p.lastIndexOf(' ', max)).replace(/[,;:.]$/, '') + '…' : p;
};

/** Lista de disciplinas (grupos) como filas enlazadas. `artes` = todas las artes, para listar sus nombres */
export function disciplinaRows(list, { compact = false, artes = [] } = {}) {
  return list
    .map((d) => {
      const nombres = artes
        .filter((a) => String(a.disciplina_id) === String(d.id))
        .sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0))
        .map((a) => a.nombre);
      return `
      <a class="disc-row${compact ? ' is-compact' : ''}" href="${disciplinaUrl(d)}">
        <span class="disc-script" aria-hidden="true">${esc(d.escritura)}</span>
        <span class="disc-main">
          <span class="disc-name">${esc(d.nombre)}</span>
          <span class="disc-arts">${nombres.map(esc).join(', ')}</span>
        </span>
        <span class="disc-go">Ver grupo</span>
      </a>`;
    })
    .join('');
}

/** Tarjetas de artes marciales enlazadas a su página */
export function arteCards(list, { headingLevel = 3 } = {}) {
  const h = `h${headingLevel}`;
  return list
    .map((a) => {
      const img = safeUrl(a.imagen_url);
      return `
      <a class="arte-card" href="${arteUrl(a)}">
        ${img ? `<img src="${esc(img)}" alt="" loading="lazy" />` : ''}
        <span class="arte-card-body">
          <${h} class="arte-card-name">${esc(a.nombre)}</${h}>
          ${a.origen ? `<span class="arte-card-origen">${esc(a.origen)}</span>` : ''}
          <span class="arte-card-text">${esc(extracto(a.descripcion))}</span>
          <span class="arte-card-go" aria-hidden="true">Leer más</span>
        </span>
      </a>`;
    })
    .join('');
}

export function timelineItems(list) {
  return list
    .map((ev) => {
      const img = safeUrl(ev.imagen_url);
      return `
      <li class="tl-item">
        <time class="tl-date" datetime="${esc(ev.fecha)}">${esc(mesAnio(ev.fecha))}</time>
        <span class="tl-dot" aria-hidden="true"></span>
        <h3>${esc(ev.titulo)}</h3>
        <p>${esc(ev.descripcion)}</p>
        ${img ? `<img src="${esc(img)}" alt="${esc(ev.titulo)}" loading="lazy" />` : ''}
      </li>`;
    })
    .join('');
}

export function newsCards(list) {
  return list
    .map((n) => {
      const img = safeUrl(n.imagen_url);
      return `
      <a class="news-item" href="${noticiaUrl(n)}">
        ${img ? `<img src="${esc(img)}" alt="" loading="lazy" />` : '<div class="news-ph" aria-hidden="true"></div>'}
        <time datetime="${esc(n.fecha)}">${esc(fechaLarga(n.fecha))}</time>
        <h3>${esc(n.titulo)}</h3>
        <p>${esc(n.resumen)}</p>
      </a>`;
    })
    .join('');
}

export function person(p) {
  const img = safeUrl(p.foto_url);
  const pending = /por confirmar/i.test(p.nombre);
  const photo = img
    ? `<img class="person-photo" src="${esc(img)}" alt="${esc(p.nombre)}" loading="lazy" />`
    : `<div class="person-photo" aria-hidden="true">${pending ? '' : esc(iniciales(p.nombre))}</div>`;
  return `
    <article class="person">
      ${photo}
      <p class="person-cargo">${esc(p.cargo)}</p>
      <h3 class="person-name${pending ? ' is-pending' : ''}">${esc(p.nombre)}</h3>
    </article>`;
}
