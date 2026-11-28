# Sitio web de la ACAM

Sitio de la Asociación Cubana de Artes Marciales, con panel de administración y base de datos.

- **Sitio público (multipágina):** Inicio, Nosotros, Disciplinas (con buscador; una página por cada grupo y otra por cada arte marcial), Eventos, Directiva, Noticias (y una página por noticia) y Contacto
- **Panel de administración:** `admin.html` (no está enlazado en el menú; se entra escribiendo `/admin.html` en la dirección)
- **Base de datos:** Supabase (PostgreSQL, plan gratuito)
- **Hosting:** GitHub Pages (gratis), con publicación automática en cada `git push`

Si todavía no se ha conectado Supabase, el sitio funciona igual y muestra el contenido inicial de `src/data/seed.js`.

## Cómo está organizado

```
*.html                Una página por archivo (index, nosotros, disciplinas, disciplina, arte, eventos,
                      directiva, noticias, noticia, contacto) + admin.html
partials/             Header, footer, <head> y bloque "Únete": se escriben una vez y se
                      insertan en todas las páginas con <!-- @include nombre -->
src/pages/            El JavaScript de cada página
src/lib/layout.js     Menú, enlace activo, pie de página (común a todas)
src/lib/render.js     Piezas reutilizadas (filas de disciplinas, línea de tiempo, tarjetas)
src/admin/            Panel: config.js define qué se puede editar, admin.js la lógica
src/lib/              Conexión a Supabase, lectura de datos y utilidades
src/data/seed.js      Contenido inicial / respaldo sin conexión
src/styles/           Estilos (main.css sitio, admin.css panel)
public/logo.svg       Logo provisional: reemplazar por el oficial (mismo nombre)
supabase/schema.sql   Tablas, permisos y almacenamiento de imágenes
supabase/seed.sql     Contenido inicial (se genera con npm run seed-sql)
```

## Qué se puede editar desde el panel

Textos de portada, "Sobre nosotros", misión, datos de contacto y redes · Grupos de disciplinas · Artes marciales (cada una con su página: grupo, origen, descripción, foto, orden) · Eventos (con foto) · Directiva (con foto y orden; el número 1 sale destacado) · Noticias (borrador o publicada; la sección aparece sola cuando hay alguna publicada) · Valores · Mensajes recibidos desde el formulario de contacto.

## Puesta en marcha (una sola vez)

### 1. Base de datos (Supabase)

1. Crear una cuenta en https://supabase.com y un proyecto nuevo (plan Free).
2. En **SQL Editor → New query**, pegar el contenido de `supabase/schema.sql` y pulsar **Run**.
3. Nueva query con el contenido de `supabase/seed.sql` → **Run**.
4. **Authentication → Users → Add user → Create new user**: correo y contraseña de quien va a administrar (marcar *Auto Confirm User*).
5. En el SQL Editor, dar permisos de administrador a ese correo:
   ```sql
   insert into public.admins (email) values ('correo-del-admin@ejemplo.com');
   ```
6. **Authentication → Sign In / Providers**: desactivar *Allow new users to sign up* (así nadie más puede crear cuentas).
7. **Project Settings → API**: copiar *Project URL* y la clave *anon public*.

### 2. Probar en local

```bash
npm install
npm run dev
```

Abrir http://localhost:5173 (sitio) y http://localhost:5173/admin.html (panel).

### 3. Publicar en GitHub Pages

1. Crear un repositorio en GitHub y subir el proyecto:
   ```bash
   git init && git add . && git commit -m "Sitio ACAM"
   git branch -M main
   git remote add origin https://github.com/USUARIO/acam.git
   git push -u origin main
   ```
2. (Opcional) La URL y la clave publishable ya están en `src/lib/supabase.js`. Solo si cambias de proyecto de Supabase: **Settings → Secrets and variables → Actions** y crear `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
3. **Settings → Pages → Source: GitHub Actions**.
4. **Actions → Publicar en GitHub Pages → Run workflow** (o hacer cualquier push). En 1–2 minutos queda en `https://USUARIO.github.io/acam/`.

### 4. Dominio propio (opcional)

Si la ACAM tiene `acam-cuba.org`: en **Settings → Pages → Custom domain** escribir el dominio y en el proveedor del dominio crear un registro `CNAME` de `www` apuntando a `USUARIO.github.io`.

## Seguridad

- La clave *anon* es pública por diseño; lo que protege los datos son las reglas RLS de `schema.sql`: cualquiera puede **leer** el contenido y **enviar** mensajes, pero solo los correos de la tabla `admins` pueden editar, subir imágenes o leer mensajes.
- Nunca poner la clave *service_role* en este proyecto.
- El plan gratuito de Supabase pausa el proyecto tras 7 días sin actividad. Las visitas al sitio cuentan como actividad; si se pausa, se reactiva desde el panel de Supabase con un clic.

## Mantenimiento

- **Añadir un campo nuevo editable:** crear la columna en Supabase, añadirla en `src/admin/config.js` y usarla en la página correspondiente de `src/pages/`.
- **Añadir una página nueva:** copiar cualquier `.html` (por ejemplo `eventos.html`), cambiar título y contenido, crear su script en `src/pages/` y añadir el enlace en `partials/header.html`. Vite la detecta sola al compilar.
- **Añadir una sección con datos nuevos:** crear la tabla con las mismas reglas que las demás (copiar el bloque de `schema.sql`), añadirla en `TABLAS` de `config.js` y pintarla en la página que toque.
- **Cambiar colores o tipografía:** variables al inicio de `src/styles/main.css`.
