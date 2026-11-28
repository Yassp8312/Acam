import { initLayout, $, $$ } from '../lib/layout.js';
import { getDisciplinas, getArtes, artesDe } from '../lib/data.js';
import { disciplinaUrl, arteUrl } from '../lib/render.js';
import { esc } from '../lib/util.js';

const [, grupos, artes] = await Promise.all([initLayout(), getDisciplinas(), getArtes()]);

// Quita tildes y pasa a minúsculas para que "taekwondo" encuentre "Taekwondo" y "tai chi" encuentre "Tai Chi"
const norm = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

$('#group-index').innerHTML = grupos
  .map((g) => {
    const corto = g.nombre.replace(/^Otras artes marciales$/i, 'Otras').replace(/^Artes marciales\s+/i, '');
    return `<a href="#grupo-${esc(g.id)}">${esc(corto.charAt(0).toUpperCase() + corto.slice(1))}</a>`;
  })
  .join('');

$('#grupos').innerHTML = grupos
  .map((g) => {
    const list = artesDe(artes, g.id);
    return `
    <section class="group" id="grupo-${esc(g.id)}" aria-labelledby="g-${esc(g.id)}" data-grupo>
      <header class="group-head">
        <span class="group-script" aria-hidden="true">${esc(g.escritura)}</span>
        <div>
          <h2 id="g-${esc(g.id)}" class="group-name"><a href="${disciplinaUrl(g)}">${esc(g.nombre)}</a></h2>
          <p class="group-count">${list.length} ${list.length === 1 ? 'arte marcial' : 'artes marciales'}</p>
        </div>
        <a class="text-link group-more" href="${disciplinaUrl(g)}">Sobre este grupo<span class="sr-only">: ${esc(g.nombre)}</span></a>
      </header>
      <ul class="arte-list">
        ${list
          .map(
            (a) => `<li data-arte="${esc(norm(a.nombre + ' ' + a.origen))}">
              <a href="${arteUrl(a)}"><span class="arte-list-name">${esc(a.nombre)}</span>${a.origen ? `<span class="arte-list-origen">${esc(a.origen)}</span>` : ''}</a>
            </li>`
          )
          .join('')}
      </ul>
    </section>`;
  })
  .join('');

// ---------- Buscador ----------
const input = $('#q');
const clear = $('#q-clear');
const status = $('#q-status');
const empty = $('#sin-resultados');
const index = $('#group-index');

function filtrar() {
  const q = norm(input.value);
  clear.hidden = !q;
  index.hidden = Boolean(q);
  let total = 0;
  $$('[data-grupo]').forEach((g) => {
    let visibles = 0;
    $$('[data-arte]', g).forEach((li) => {
      const ok = !q || li.dataset.arte.includes(q);
      li.hidden = !ok;
      if (ok) visibles++;
    });
    g.hidden = q && visibles === 0;
    total += visibles;
  });
  empty.hidden = !q || total > 0;
  status.textContent = q ? (total ? `${total} ${total === 1 ? 'resultado' : 'resultados'} para «${input.value.trim()}»` : '') : '';
}

input.addEventListener('input', filtrar);
$('#buscador').addEventListener('submit', (e) => {
  e.preventDefault();
  const first = $('[data-arte]:not([hidden]) a');
  first?.focus();
});
clear.addEventListener('click', () => {
  input.value = '';
  filtrar();
  input.focus();
});
