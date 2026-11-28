const MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escapa texto para insertarlo en HTML. Todo el contenido de la BD pasa por aquí. */
export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => MAP[c]);

/** Solo permite URLs http(s) o rutas relativas para imágenes. */
export const safeUrl = (u) => {
  const s = String(u ?? '').trim();
  return /^(https?:\/\/|\/|\.\/)/i.test(s) ? s : '';
};

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

export function parseDate(iso) {
  const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number);
  return { y, m, d };
}

export const fechaLarga = (iso) => {
  const { y, m, d } = parseDate(iso);
  return y ? `${d} de ${MESES[m - 1]} de ${y}` : '';
};

export const mesAnio = (iso) => {
  const { y, m } = parseDate(iso);
  return y ? `${MESES[m - 1]} ${y}` : '';
};

/** Párrafos desde texto plano con saltos de línea. */
export const paras = (txt) =>
  String(txt ?? '')
    .split(/\n{2,}/)
    .filter((p) => p.trim())
    .map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`)
    .join('');

export const iniciales = (nombre) =>
  String(nombre ?? '')
    .split(/\s+/)
    .filter((w) => w && w[0] === w[0].toUpperCase() && /[A-ZÁÉÍÓÚÑ]/.test(w[0]))
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
