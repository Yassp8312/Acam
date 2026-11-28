// Genera supabase/seed.sql a partir de src/data/seed.js
// Uso: npm run seed-sql
import { writeFileSync } from 'node:fs';
import * as seed from '../src/data/seed.js';

const q = (v) => {
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  if (Array.isArray(v)) return `array[${v.map(q).join(', ')}]::text[]`;
  return `'${String(v).replace(/'/g, "''")}'`;
};

const insert = (table, rows) => {
  if (!rows.length) return '';
  const cols = Object.keys(rows[0]);
  const values = rows.map((r) => `  (${cols.map((c) => q(r[c])).join(', ')})`).join(',\n');
  return `insert into public.${table} (${cols.join(', ')}) values\n${values};\n`;
};

const ajustesRows = Object.entries(seed.ajustes).map(([clave, valor]) => ({ clave, valor }));

const sql = `-- Contenido inicial de la ACAM (generado con npm run seed-sql)
-- Ejecutar después de schema.sql. Borra el contenido actual de estas tablas.

truncate public.valores, public.disciplinas, public.eventos, public.directiva restart identity;

${insert('ajustes', ajustesRows).replace(/;\n$/, '\non conflict (clave) do update set valor = excluded.valor;\n')}
${insert('valores', seed.valores)}
${insert('disciplinas', seed.disciplinas)}
${insert('eventos', seed.eventos)}
${insert('directiva', seed.directiva)}
`;

writeFileSync(new URL('../supabase/seed.sql', import.meta.url), sql);
console.log('supabase/seed.sql generado');
