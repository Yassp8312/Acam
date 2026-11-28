import { supabase } from './supabase.js';
import * as seed from '../data/seed.js';

// Respaldo con ids (en la BD los ids empiezan en 1 en el mismo orden que seed.sql)
const withIds = (arr) => arr.map((r, i) => ({ id: i + 1, ...r }));
const FALLBACK = {
  valores: withIds(seed.valores),
  disciplinas: withIds(seed.disciplinas),
  eventos: withIds(seed.eventos),
  directiva: withIds(seed.directiva),
  noticias: withIds(seed.noticias),
  artes: withIds(seed.artes).map(({ grupo, ...a }) => ({ ...a, disciplina_id: grupo })),
};

async function fromDb(table, build) {
  if (!supabase) return null;
  try {
    // Si la base de datos no responde en 8 s, se usa el contenido de respaldo
    const { data, error } = await build(supabase.from(table).select('*')).abortSignal(AbortSignal.timeout(8000));
    if (error) throw error;
    return data;
  } catch (err) {
    console.warn(`[ACAM] No se pudo leer "${table}":`, err?.message || err);
    return null;
  }
}

let ajustesCache;
export function getAjustes() {
  ajustesCache ??= fromDb('ajustes', (q) => q).then((rows) => {
    const a = { ...seed.ajustes };
    if (rows) for (const { clave, valor } of rows) a[clave] = valor;
    return a;
  });
  return ajustesCache;
}

const byOrden = (a, b) => (a.orden ?? 0) - (b.orden ?? 0);
const byFecha = (a, b) => String(a.fecha).localeCompare(String(b.fecha));

export async function getValores() {
  return (await fromDb('valores', (q) => q.order('orden'))) ?? [...FALLBACK.valores].sort(byOrden);
}

export async function getDisciplinas() {
  return (await fromDb('disciplinas', (q) => q.order('orden'))) ?? [...FALLBACK.disciplinas].sort(byOrden);
}

const byNombre = (a, b) => a.nombre.localeCompare(b.nombre, 'es');

/** Todas las artes marciales, ordenadas por grupo y orden */
export async function getArtes() {
  const db = await fromDb('artes', (q) => q.order('disciplina_id').order('orden'));
  return db ?? [...FALLBACK.artes].sort((a, b) => a.disciplina_id - b.disciplina_id || byOrden(a, b));
}

export const artesDe = (artes, disciplinaId) =>
  artes.filter((a) => String(a.disciplina_id) === String(disciplinaId)).sort(byOrden);

export const ordenAlfabetico = (list) => [...list].sort(byNombre);

/** Eventos en orden cronológico. `ultimos` = los N más recientes (siguen en orden cronológico). */
export async function getEventos({ ultimos } = {}) {
  let list = (await fromDb('eventos', (q) => q.order('fecha'))) ?? [...FALLBACK.eventos].sort(byFecha);
  if (ultimos) list = list.slice(-ultimos);
  return list;
}

export async function getDirectiva() {
  return (await fromDb('directiva', (q) => q.order('orden'))) ?? [...FALLBACK.directiva].sort(byOrden);
}

export async function getNoticias({ limit } = {}) {
  const db = await fromDb('noticias', (q) => {
    q = q.eq('publicado', true).order('fecha', { ascending: false });
    return limit ? q.limit(limit) : q;
  });
  const list = db ?? [...FALLBACK.noticias].sort((a, b) => byFecha(b, a));
  return limit ? list.slice(0, limit) : list;
}

export async function getNoticia(id) {
  const db = await fromDb('noticias', (q) => q.eq('id', id).eq('publicado', true).limit(1));
  if (db) return db[0] ?? null;
  return FALLBACK.noticias.find((n) => String(n.id) === String(id)) ?? null;
}

export async function sendMessage({ nombre, email, asunto, mensaje }) {
  if (!supabase) {
    throw new Error('El formulario todavía no está conectado. Escríbenos directamente al correo.');
  }
  const { error } = await supabase.from('mensajes').insert({ nombre, email, asunto, mensaje });
  if (error) throw new Error('No se pudo enviar el mensaje. Revisa tu conexión e inténtalo de nuevo.');
}
