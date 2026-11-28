// Comportamiento común a todas las páginas: menú, enlace activo, año, datos de contacto del pie
import { getAjustes } from './data.js';
import { esc, safeUrl } from './util.js';

export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];

function initNav() {
  const toggle = $('.nav-toggle');
  const nav = $('#nav');
  if (!toggle || !nav) return;
  const set = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };
  toggle.addEventListener('click', () => set(!nav.classList.contains('is-open')));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && set(false));

  const page = document.body.dataset.page;
  const active = $(`[data-nav="${page}"]`, nav);
  if (active) {
    active.classList.add('is-active');
    active.setAttribute('aria-current', 'page');
  }
}

/** Rellena los elementos con data-bind="clave" con el valor de ajustes */
export function bindAjustes(a, root = document) {
  $$('[data-bind]', root).forEach((el) => {
    const v = a[el.dataset.bind];
    if (v) el.textContent = v;
  });
}

export function contactRows(a) {
  const rows = [];
  if (a.email) rows.push(['Correo', `<a href="mailto:${esc(a.email)}">${esc(a.email)}</a>`]);
  if (a.telefono) rows.push(['Teléfono', `<a href="tel:${esc(a.telefono.replace(/[^\d+]/g, ''))}">${esc(a.telefono)}</a>`]);
  if (a.direccion) rows.push(['Ubicación', esc(a.direccion)]);
  const redes = [
    safeUrl(a.facebook) && `<a href="${esc(safeUrl(a.facebook))}" target="_blank" rel="noopener">Facebook</a>`,
    safeUrl(a.instagram) && `<a href="${esc(safeUrl(a.instagram))}" target="_blank" rel="noopener">Instagram</a>`,
  ].filter(Boolean);
  if (redes.length) rows.push(['Redes sociales', redes.join(', ')]);
  return rows;
}

/** Arranque común. Devuelve los ajustes para que cada página los use. */
export async function initLayout() {
  initNav();
  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
  const a = await getAjustes();
  bindAjustes(a);
  const fc = $('[data-footer-contact]');
  if (fc) {
    fc.innerHTML =
      '<h2>Contacto</h2>' + contactRows(a).map(([, v]) => `<p>${v}</p>`).join('');
  }
  return a;
}

/** Mensaje cuando algo no existe (ej. ?id inválido) */
export function notFound(el, texto, href, enlace) {
  el.innerHTML = `
    <div class="wrap empty-state">
      <h1 class="h2">No encontrado</h1>
      <p>${esc(texto)}</p>
      <a class="btn btn-red" href="${href}">${esc(enlace)}</a>
    </div>`;
}

export const param = (k) => new URLSearchParams(location.search).get(k);
