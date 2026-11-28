import { createClient } from '@supabase/supabase-js';

// Proyecto Supabase de la ACAM.
// La clave publishable es pública por diseño: lo que protege los datos son las reglas RLS
// de supabase/schema.sql. NUNCA poner aquí la clave secret (sb_secret_…) ni la service_role.
// Se pueden sobrescribir con VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY en un archivo .env.
const url = import.meta.env.VITE_SUPABASE_URL || 'https://sxwhxvyjpyvwjdlnmdnb.supabase.co';
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_-dZ059CObRaCxn0C1VK2HQ_K1I7ZRht';

export const supabase = url && key ? createClient(url, key) : null;
export const hasDb = Boolean(supabase);
