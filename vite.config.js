import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync, readdirSync } from 'node:fs';

const root = import.meta.dirname;

// Páginas del sitio: cada .html de la raíz es una página
const pages = Object.fromEntries(
  readdirSync(root)
    .filter((f) => f.endsWith('.html'))
    .map((f) => [f.replace('.html', ''), resolve(root, f)])
);

// <!-- @include header --> → contenido de partials/header.html
// Así el header, el footer y el <head> común se escriben una sola vez.
const partials = () => ({
  name: 'acam-partials',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) =>
      html.replace(/<!--\s*@include\s+([\w-]+)\s*-->/g, (_, name) =>
        readFileSync(resolve(root, 'partials', `${name}.html`), 'utf8')
      ),
  },
});

export default defineConfig({
  // Rutas relativas: funciona en GitHub Pages (usuario.github.io/repo), dominio propio o cualquier hosting estático
  base: './',
  plugins: [partials()],
  build: { target: 'es2022', rollupOptions: { input: pages } },
});
