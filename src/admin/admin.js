import { supabase, hasDb } from '../lib/supabase.js';
import { esc, safeUrl } from '../lib/util.js';
import { AJUSTES, TABLAS } from './config.js';

const app = document.getElementById('app');
const $ = (s, el = app) => el.querySelector(s);

let toastTimer;
function toast(msg, type = 'ok') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.className = 'toast'), 3500);
}

/* ============ Sin configurar ============ */
function renderNoDb() {
  app.className = 'center';
  app.innerHTML = `
    <div class="card">
      <h1>Falta conectar la base de datos</h1>
      <p>El panel necesita las variables <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code>.
      Sigue los pasos del archivo <code>README.md</code>.</p>
      <p><a href="./">Volver al sitio</a></p>
    </div>`;
}

/* ============ Login ============ */
function renderLogin(msg = '') {
  app.className = 'center';
  app.innerHTML = `
    <form class="card login" novalidate>
      <img src="./logo.svg" alt="" width="56" height="56" />
      <h1>Administración ACAM</h1>
      <label>Correo <input name="email" type="email" autocomplete="username" required /></label>
      <label>Contraseña <input name="password" type="password" autocomplete="current-password" required /></label>
      <button class="btn" type="submit">Entrar</button>
      <p class="err" role="alert">${esc(msg)}</p>
      <a href="./" class="muted">Volver al sitio</a>
    </form>`;
  const f = $('form');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('button', f);
    btn.disabled = true;
    btn.textContent = 'Entrando…';
    const { error } = await supabase.auth.signInWithPassword({
      email: f.email.value.trim(),
      password: f.password.value,
    });
    if (error) {
      btn.disabled = false;
      btn.textContent = 'Entrar';
      $('.err', f).textContent = 'Correo o contraseña incorrectos.';
    }
  });
}

/* ============ Shell ============ */
const SECCIONES = [
  ['ajustes', 'Textos y contacto'],
  ['disciplinas', 'Grupos de disciplinas'],
  ['artes', 'Artes marciales'],
  ['eventos', 'Eventos'],
  ['directiva', 'Directiva'],
  ['noticias', 'Noticias'],
  ['valores', 'Valores'],
  ['mensajes', 'Mensajes'],
  ['cuenta', 'Mi cuenta'],
];

function renderShell(user) {
  app.className = 'shell';
  app.innerHTML = `
    <aside class="side">
      <div class="side-brand"><img src="./logo.svg" alt="" width="36" height="36" /><strong>ACAM</strong></div>
      <nav>${SECCIONES.map(([id, t]) => `<a href="#${id}" data-sec="${id}">${t}<span class="badge" data-badge="${id}"></span></a>`).join('')}</nav>
      <div class="side-foot">
        <span class="muted">${esc(user.email)}</span>
        <a href="./" target="_blank" rel="noopener">Ver sitio</a>
        <button class="link" id="logout">Cerrar sesión</button>
      </div>
    </aside>
    <main class="main" id="main"></main>`;
  $('#logout').addEventListener('click', () => supabase.auth.signOut());
  if (!window.__acamRoute) {
    window.addEventListener('hashchange', route);
    window.__acamRoute = true;
  }
  route();
  refreshUnread();
}

async function refreshUnread() {
  const { count } = await supabase.from('mensajes').select('id', { count: 'exact', head: true }).eq('leido', false);
  const b = document.querySelector('[data-badge="mensajes"]');
  if (b) b.textContent = count ? String(count) : '';
}

function route() {
  if (!document.getElementById('main')) return;
  const id = location.hash.slice(1) || 'ajustes';
  document.querySelectorAll('[data-sec]').forEach((a) => a.classList.toggle('active', a.dataset.sec === id));
  if (id === 'ajustes') return viewAjustes();
  if (id === 'mensajes') return viewMensajes();
  if (id === 'cuenta') return viewCuenta();
  if (TABLAS[id]) return viewTabla(id);
  location.hash = 'ajustes';
}

/* ============ Campos ============ */
function fieldHtml(f, value) {
  const id = `f-${f.key}`;
  const v = value ?? '';
  const req = f.required ? 'required' : '';
  switch (f.type) {
    case 'textarea':
      return `<label class="fld" for="${id}">${esc(f.label)}<textarea id="${id}" name="${f.key}" rows="${f.rows || 4}" ${req}>${esc(v)}</textarea></label>`;
    case 'date':
      return `<label class="fld" for="${id}">${esc(f.label)}<input id="${id}" type="date" name="${f.key}" value="${esc(String(v).slice(0, 10))}" ${req} /></label>`;
    case 'number':
      return `<label class="fld fld-sm" for="${id}">${esc(f.label)}<input id="${id}" type="number" name="${f.key}" value="${esc(v)}" /></label>`;
    case 'tags':
      return `<label class="fld" for="${id}">${esc(f.label)}<input id="${id}" name="${f.key}" value="${esc((v || []).join(', '))}" /></label>`;
    case 'select':
      return `<label class="fld" for="${id}">${esc(f.label)}<select id="${id}" name="${f.key}" ${req}>
        <option value="">Elige una opción</option>
        ${(f.options || []).map((o) => `<option value="${esc(o.value)}" ${String(o.value) === String(v) ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
      </select></label>`;
    case 'checkbox':
      return `<label class="fld-check"><input type="checkbox" name="${f.key}" ${v ? 'checked' : ''} /> ${esc(f.label)}</label>`;
    case 'image': {
      const url = safeUrl(v);
      return `
        <div class="fld fld-img" data-img="${f.key}">
          <span>${esc(f.label)}</span>
          <div class="img-row">
            <div class="img-prev">${url ? `<img src="${esc(url)}" alt="" />` : '<span>Sin imagen</span>'}</div>
            <div class="img-ctrl">
              <label class="btn btn-sec">Subir imagen<input type="file" accept="image/*" hidden /></label>
              <button type="button" class="link" data-clear>Quitar</button>
              <input type="hidden" name="${f.key}" value="${esc(v)}" />
            </div>
          </div>
        </div>`;
    }
    default:
      return `<label class="fld" for="${id}">${esc(f.label)}<input id="${id}" name="${f.key}" value="${esc(v)}" ${req} /></label>`;
  }
}

function bindImages(form) {
  form.querySelectorAll('[data-img]').forEach((box) => {
    const hidden = box.querySelector('input[type="hidden"]');
    const prev = box.querySelector('.img-prev');
    box.querySelector('input[type="file"]').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) return toast('La imagen pesa más de 5 MB. Redúcela e inténtalo otra vez.', 'err');
      prev.innerHTML = '<span>Subiendo…</span>';
      const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage.from('media').upload(path, file, { cacheControl: '31536000' });
      if (error) {
        prev.innerHTML = '<span>Error</span>';
        return toast('No se pudo subir la imagen: ' + error.message, 'err');
      }
      const { data } = supabase.storage.from('media').getPublicUrl(path);
      hidden.value = data.publicUrl;
      prev.innerHTML = `<img src="${esc(data.publicUrl)}" alt="" />`;
    });
    box.querySelector('[data-clear]').addEventListener('click', () => {
      hidden.value = '';
      prev.innerHTML = '<span>Sin imagen</span>';
    });
  });
}

function readForm(form, campos) {
  const out = {};
  for (const f of campos) {
    const el = form.elements[f.key];
    if (f.type === 'checkbox') out[f.key] = el.checked;
    else if (f.type === 'number') out[f.key] = el.value === '' ? 0 : Number(el.value);
    else if (f.type === 'select') out[f.key] = el.value === '' ? null : Number(el.value);
    else if (f.type === 'tags') out[f.key] = el.value.split(',').map((s) => s.trim()).filter(Boolean);
    else out[f.key] = el.value.trim();
  }
  return out;
}

/* ============ Ajustes ============ */
async function viewAjustes() {
  const main = $('#main');
  main.innerHTML = '<h1>Textos y contacto</h1><p class="muted">Cargando…</p>';
  const { data, error } = await supabase.from('ajustes').select('*');
  if (error) return (main.innerHTML = `<h1>Textos y contacto</h1><p class="err">${esc(error.message)}</p>`);
  const map = Object.fromEntries(data.map((r) => [r.clave, r.valor]));
  main.innerHTML = `
    <header class="main-head"><h1>Textos y contacto</h1></header>
    <form class="panel form-grid" novalidate>
      ${AJUSTES.map((f) => fieldHtml(f, map[f.key])).join('')}
      <div class="form-actions"><button class="btn" type="submit">Guardar cambios</button></div>
    </form>`;
  const form = $('form', main);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const vals = readForm(form, AJUSTES);
    const rows = Object.entries(vals).map(([clave, valor]) => ({ clave, valor: String(valor) }));
    const { error } = await supabase.from('ajustes').upsert(rows);
    error ? toast('No se guardó: ' + error.message, 'err') : toast('Cambios guardados');
  });
}

/* ============ Tablas genéricas ============ */
async function viewTabla(tabla) {
  const cfg = TABLAS[tabla];
  const main = $('#main');
  main.innerHTML = `<h1>${cfg.titulo}</h1><p class="muted">Cargando…</p>`;
  let q = supabase.from(tabla).select(cfg.select || '*');
  for (const o of cfg.orden) q = q.order(o.col, { ascending: o.asc });
  const { data, error } = await q;
  if (error) return (main.innerHTML = `<h1>${cfg.titulo}</h1><p class="err">${esc(error.message)}</p>`);

  main.innerHTML = `
    <header class="main-head">
      <h1>${cfg.titulo}</h1>
      <button class="btn" data-new>${cfg.nuevo || `Añadir ${cfg.singular}`}</button>
    </header>
    ${cfg.ayuda ? `<p class="muted help">${esc(cfg.ayuda)}</p>` : ''}
    ${
      data.length
        ? `<ul class="rows">${data
            .map((r) => {
              const [a, b] = cfg.lista(r);
              return `<li><div><strong>${esc(a)}</strong><span class="muted">${esc(b)}</span></div>
                <div class="row-act"><button class="btn btn-sec" data-edit="${r.id}">Editar</button>
                <button class="link danger" data-del="${r.id}">Eliminar</button></div></li>`;
            })
            .join('')}</ul>`
        : `<div class="panel empty"><p>Todavía no hay ${cfg.titulo.toLowerCase()}.</p><button class="btn" data-new>${cfg.nuevo || `Añadir ${cfg.singular}`}</button></div>`
    }`;

  main.onclick = async (e) => {
    const t = e.target;
    if (t.closest('[data-new]')) return editor(tabla, null);
    const ed = t.closest('[data-edit]');
    if (ed) return editor(tabla, data.find((r) => String(r.id) === ed.dataset.edit));
    const del = t.closest('[data-del]');
    if (del) {
      const row = data.find((r) => String(r.id) === del.dataset.del);
      if (!confirm(`¿Eliminar "${cfg.lista(row)[0]}"? No se puede deshacer.`)) return;
      const { error } = await supabase.from(tabla).delete().eq('id', row.id);
      if (error) return toast(error.code === '23503' && cfg.errorBorrar ? cfg.errorBorrar : 'No se eliminó: ' + error.message, 'err');
      toast('Eliminado');
      viewTabla(tabla);
    }
  };
}

async function editor(tabla, row) {
  const cfg = TABLAS[tabla];
  const main = $('#main');
  for (const f of cfg.campos.filter((c) => c.type === 'select')) {
    const { data: opts } = await supabase.from(f.from).select(`id, ${f.optionLabel}`).order('orden');
    f.options = (opts || []).map((o) => ({ value: o.id, label: o[f.optionLabel] }));
  }
  const defaults = { publicado: true, fecha: new Date().toISOString().slice(0, 10), orden: 0 };
  const r = row || defaults;
  main.onclick = null;
  main.innerHTML = `
    <header class="main-head">
      <h1>${row ? 'Editar' : 'Añadir'} ${cfg.singular}</h1>
      <a href="#${tabla}" class="link" data-back>Volver a ${cfg.titulo.toLowerCase()}</a>
    </header>
    <form class="panel form-grid" novalidate>
      ${cfg.campos.map((f) => fieldHtml(f, r[f.key])).join('')}
      <div class="form-actions">
        <button class="btn" type="submit">${row ? 'Guardar cambios' : `Añadir ${cfg.singular}`}</button>
        <button class="btn btn-sec" type="button" data-back>Cancelar</button>
      </div>
    </form>`;
  const form = $('form', main);
  bindImages(form);
  main.querySelectorAll('[data-back]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.preventDefault();
      viewTabla(tabla);
    })
  );
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const vals = readForm(form, cfg.campos);
    const missing = cfg.campos.filter((f) => f.required && !vals[f.key]);
    if (missing.length) return toast(`Completa: ${missing.map((f) => f.label).join(', ')}`, 'err');
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    const q = row ? supabase.from(tabla).update(vals).eq('id', row.id) : supabase.from(tabla).insert(vals);
    const { error } = await q;
    btn.disabled = false;
    if (error) return toast('No se guardó: ' + error.message, 'err');
    toast(row ? 'Cambios guardados' : 'Añadido correctamente');
    viewTabla(tabla);
  });
}

/* ============ Mensajes ============ */
async function viewMensajes() {
  const main = $('#main');
  main.innerHTML = '<h1>Mensajes</h1><p class="muted">Cargando…</p>';
  const { data, error } = await supabase.from('mensajes').select('*').order('creado', { ascending: false });
  if (error) return (main.innerHTML = `<h1>Mensajes</h1><p class="err">${esc(error.message)}</p>`);
  main.innerHTML = `
    <header class="main-head"><h1>Mensajes</h1></header>
    ${
      data.length
        ? `<ul class="msgs">${data
            .map(
              (m) => `
          <li class="${m.leido ? '' : 'unread'}">
            <div class="msg-head">
              <strong>${esc(m.nombre)}</strong>
              <span class="tag">${esc(m.asunto)}</span>
              <time class="muted">${new Date(m.creado).toLocaleString('es-CU')}</time>
            </div>
            <p class="msg-body">${esc(m.mensaje)}</p>
            <div class="row-act">
              <a class="btn btn-sec" href="mailto:${esc(m.email)}?subject=${encodeURIComponent('Re: ' + m.asunto)}">Responder a ${esc(m.email)}</a>
              <button class="link" data-read="${m.id}" data-v="${m.leido ? 0 : 1}">${m.leido ? 'Marcar como no leído' : 'Marcar como leído'}</button>
              <button class="link danger" data-del="${m.id}">Eliminar</button>
            </div>
          </li>`
            )
            .join('')}</ul>`
        : '<div class="panel empty"><p>No hay mensajes. Los que lleguen desde el formulario de contacto aparecerán aquí.</p></div>'
    }`;
  main.onclick = async (e) => {
    const rd = e.target.closest('[data-read]');
    if (rd) {
      await supabase.from('mensajes').update({ leido: rd.dataset.v === '1' }).eq('id', rd.dataset.read);
      refreshUnread();
      return viewMensajes();
    }
    const del = e.target.closest('[data-del]');
    if (del && confirm('¿Eliminar este mensaje? No se puede deshacer.')) {
      await supabase.from('mensajes').delete().eq('id', del.dataset.del);
      toast('Mensaje eliminado');
      refreshUnread();
      viewMensajes();
    }
  };
}

/* ============ Mi cuenta ============ */
async function viewCuenta() {
  const main = $('#main');
  const { data } = await supabase.auth.getUser();
  main.onclick = null;
  main.innerHTML = `
    <header class="main-head"><h1>Mi cuenta</h1></header>
    <form class="panel form-grid" novalidate autocomplete="off">
      <p class="muted">Sesión iniciada como <strong>${esc(data?.user?.email || '')}</strong></p>
      <h2 class="h-sub">Cambiar contraseña</h2>
      <label class="fld">Nueva contraseña (mínimo 8 caracteres)
        <input name="p1" type="password" autocomplete="new-password" minlength="8" required /></label>
      <label class="fld">Repite la nueva contraseña
        <input name="p2" type="password" autocomplete="new-password" minlength="8" required /></label>
      <div class="form-actions"><button class="btn" type="submit">Cambiar contraseña</button></div>
    </form>`;
  const form = $('form', main);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const p1 = form.p1.value;
    const p2 = form.p2.value;
    if (p1.length < 8) return toast('La contraseña debe tener al menos 8 caracteres.', 'err');
    if (p1 !== p2) return toast('Las dos contraseñas no coinciden.', 'err');
    const btn = form.querySelector('button');
    btn.disabled = true;
    const { error } = await supabase.auth.updateUser({ password: p1 });
    btn.disabled = false;
    if (error) return toast('No se cambió la contraseña: ' + error.message, 'err');
    form.reset();
    toast('Contraseña cambiada');
  });
}

/* ============ Arranque ============ */
let loginMsg = '';
async function onSession(session) {
  if (!session) {
    renderLogin(loginMsg);
    loginMsg = '';
    return;
  }
  const { data: isAdmin, error } = await supabase.rpc('is_admin');
  if (error || !isAdmin) {
    loginMsg = 'Esta cuenta no tiene permisos de administración.';
    await supabase.auth.signOut();
    return;
  }
  renderShell(session.user);
}

if (!hasDb) {
  renderNoDb();
} else {
  let current; // undefined hasta el primer evento (INITIAL_SESSION)
  supabase.auth.onAuthStateChange((_ev, session) => {
    const uid = session?.user?.id ?? null;
    if (uid === current) return;
    current = uid;
    // Diferir para no llamar a Supabase dentro del callback de auth
    setTimeout(() => onSession(session), 0);
  });
}
