-- ============================================================
--  ACAM — Esquema de base de datos (Supabase / PostgreSQL)
--  Ejecutar UNA vez en Supabase → SQL Editor → New query → Run.
--  Después ejecutar seed.sql para cargar el contenido inicial.
-- ============================================================

-- ---------- Administradores ----------
-- Solo los correos de esta tabla pueden editar contenido.
create table if not exists public.admins (
  email text primary key
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- ---------- Contenido ----------
create table if not exists public.ajustes (
  clave text primary key,
  valor text not null default ''
);

create table if not exists public.valores (
  id bigint generated always as identity primary key,
  titulo text not null,
  descripcion text not null default '',
  orden int not null default 0
);

create table if not exists public.disciplinas (
  id bigint generated always as identity primary key,
  nombre text not null,
  escritura text not null default '',
  descripcion text not null default '',
  imagen_url text not null default '',
  orden int not null default 0
);

-- Cada arte marcial pertenece a un grupo (disciplina) y tiene su propia página
create table if not exists public.artes (
  id bigint generated always as identity primary key,
  disciplina_id bigint not null references public.disciplinas(id) on delete restrict,
  nombre text not null,
  origen text not null default '',
  descripcion text not null default '',
  imagen_url text not null default '',
  orden int not null default 0
);
create index if not exists artes_disciplina_idx on public.artes(disciplina_id);

create table if not exists public.eventos (
  id bigint generated always as identity primary key,
  titulo text not null,
  fecha date not null,
  descripcion text not null default '',
  imagen_url text not null default ''
);

create table if not exists public.directiva (
  id bigint generated always as identity primary key,
  nombre text not null,
  cargo text not null,
  foto_url text not null default '',
  orden int not null default 0
);

create table if not exists public.noticias (
  id bigint generated always as identity primary key,
  titulo text not null,
  resumen text not null default '',
  contenido text not null default '',
  imagen_url text not null default '',
  fecha date not null default current_date,
  publicado boolean not null default true
);

-- Mensajes del formulario de contacto
create table if not exists public.mensajes (
  id bigint generated always as identity primary key,
  nombre text not null check (char_length(nombre) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  asunto text not null default 'Consulta general' check (char_length(asunto) <= 120),
  mensaje text not null check (char_length(mensaje) between 1 and 4000),
  leido boolean not null default false,
  creado timestamptz not null default now()
);

-- ---------- Seguridad (RLS) ----------
alter table public.admins      enable row level security;
alter table public.ajustes     enable row level security;
alter table public.valores     enable row level security;
alter table public.disciplinas enable row level security;
alter table public.artes       enable row level security;
alter table public.eventos     enable row level security;
alter table public.directiva   enable row level security;
alter table public.noticias    enable row level security;
alter table public.mensajes    enable row level security;

-- Lectura pública del contenido, escritura solo admins
do $$
declare t text;
begin
  foreach t in array array['ajustes','valores','disciplinas','artes','eventos','directiva'] loop
    execute format('drop policy if exists "lectura publica" on public.%I', t);
    execute format('create policy "lectura publica" on public.%I for select using (true)', t);
    execute format('drop policy if exists "admins escriben" on public.%I', t);
    execute format('create policy "admins escriben" on public.%I for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- Noticias: el público solo ve las publicadas
drop policy if exists "lectura publica" on public.noticias;
create policy "lectura publica" on public.noticias for select using (publicado or public.is_admin());
drop policy if exists "admins escriben" on public.noticias;
create policy "admins escriben" on public.noticias for all using (public.is_admin()) with check (public.is_admin());

-- Mensajes: cualquiera envía, solo admins leen/editan/borran
drop policy if exists "cualquiera envia" on public.mensajes;
create policy "cualquiera envia" on public.mensajes for insert with check (leido = false);
drop policy if exists "admins leen" on public.mensajes;
create policy "admins leen" on public.mensajes for select using (public.is_admin());
drop policy if exists "admins editan" on public.mensajes;
create policy "admins editan" on public.mensajes for update using (public.is_admin());
drop policy if exists "admins borran" on public.mensajes;
create policy "admins borran" on public.mensajes for delete using (public.is_admin());

-- Admins: cada usuario puede comprobar si él mismo es admin
drop policy if exists "ver propio" on public.admins;
create policy "ver propio" on public.admins for select using (public.is_admin());

-- ---------- Permisos de la API ----------
grant usage on schema public to anon, authenticated;
grant select on public.ajustes, public.valores, public.disciplinas, public.artes, public.eventos, public.directiva, public.noticias to anon, authenticated;
grant insert on public.mensajes to anon, authenticated;
grant select, insert, update, delete on public.ajustes, public.valores, public.disciplinas, public.artes, public.eventos, public.directiva, public.noticias, public.mensajes to authenticated;
grant select on public.admins to authenticated;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------- Imágenes (Storage) ----------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

-- El bucket es público: las imágenes se sirven por URL sin necesidad de política de lectura
-- (así nadie puede listar todos los archivos).
drop policy if exists "media lectura publica" on storage.objects;
drop policy if exists "media admins suben" on storage.objects;
create policy "media admins suben" on storage.objects for insert with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admins editan" on storage.objects;
create policy "media admins editan" on storage.objects for update using (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admins borran" on storage.objects;
create policy "media admins borran" on storage.objects for delete using (bucket_id = 'media' and public.is_admin());

-- ---------- Primer administrador ----------
-- Cambia el correo por el de quien va a administrar y ejecútalo:
-- insert into public.admins (email) values ('tu-correo@ejemplo.com');
