// Definición de lo que se puede editar en el panel.
// Para añadir un campo nuevo: créalo en la tabla de Supabase y añádelo aquí.
// Tipos: text, textarea, date, number, tags, image, checkbox, select (opciones de otra tabla)

export const AJUSTES = [
  { key: 'hero_titulo', label: 'Título principal (portada)', type: 'text' },
  { key: 'hero_frase', label: 'Frase de la portada', type: 'textarea' },
  { key: 'fecha_constitucion', label: 'Fecha de constitución', type: 'date' },
  { key: 'sobre_intro', label: 'Texto "Sobre nosotros"', type: 'textarea' },
  { key: 'historia', label: 'Historia (página Nosotros). Deja una línea en blanco entre párrafos', type: 'textarea', rows: 8 },
  { key: 'mision', label: 'Misión', type: 'textarea' },
  { key: 'unirse_texto', label: 'Texto de la sección "Únete"', type: 'textarea' },
  { key: 'email', label: 'Correo de contacto', type: 'text' },
  { key: 'telefono', label: 'Teléfono (vacío = no se muestra)', type: 'text' },
  { key: 'direccion', label: 'Dirección', type: 'text' },
  { key: 'facebook', label: 'Enlace de Facebook', type: 'text' },
  { key: 'instagram', label: 'Enlace de Instagram', type: 'text' },
];

export const TABLAS = {
  disciplinas: {
    titulo: 'Grupos de disciplinas',
    singular: 'grupo',
    nuevo: 'Añadir grupo',
    ayuda: 'Los grandes grupos (japonesas, chinas…). Cada grupo tiene su página. Las artes marciales de cada grupo se gestionan en "Artes marciales".',
    select: '*, artes(count)',
    orden: [{ col: 'orden', asc: true }],
    lista: (r) => [r.nombre, `${r.artes?.[0]?.count ?? 0} artes marciales`],
    errorBorrar: 'Este grupo todavía tiene artes marciales. Muévelas a otro grupo o elimínalas primero en "Artes marciales".',
    campos: [
      { key: 'nombre', label: 'Nombre del grupo', type: 'text', required: true },
      { key: 'escritura', label: 'Símbolo o escritura que sale de fondo (ej. 武道)', type: 'text' },
      { key: 'descripcion', label: 'Descripción. Deja una línea en blanco entre párrafos', type: 'textarea', rows: 6 },
      { key: 'imagen_url', label: 'Imagen (opcional)', type: 'image' },
      { key: 'orden', label: 'Orden en la página', type: 'number' },
    ],
  },
  artes: {
    titulo: 'Artes marciales',
    singular: 'arte marcial',
    nuevo: 'Añadir arte marcial',
    ayuda: 'Cada arte marcial tiene su propia página dentro de su grupo.',
    select: '*, disciplinas(nombre)',
    orden: [{ col: 'disciplina_id', asc: true }, { col: 'orden', asc: true }],
    lista: (r) => [r.nombre, r.disciplinas?.nombre ?? 'Sin grupo'],
    campos: [
      { key: 'nombre', label: 'Nombre', type: 'text', required: true },
      { key: 'disciplina_id', label: 'Grupo al que pertenece', type: 'select', from: 'disciplinas', optionLabel: 'nombre', required: true },
      { key: 'origen', label: 'País o región de origen', type: 'text' },
      { key: 'descripcion', label: 'Descripción. Deja una línea en blanco entre párrafos', type: 'textarea', rows: 8 },
      { key: 'imagen_url', label: 'Foto', type: 'image' },
      { key: 'orden', label: 'Orden dentro del grupo', type: 'number' },
    ],
  },
  eventos: {
    titulo: 'Eventos',
    singular: 'evento',
    orden: [{ col: 'fecha', asc: false }],
    lista: (r) => [r.titulo, r.fecha],
    campos: [
      { key: 'titulo', label: 'Título', type: 'text', required: true },
      { key: 'fecha', label: 'Fecha', type: 'date', required: true },
      { key: 'descripcion', label: 'Descripción', type: 'textarea' },
      { key: 'imagen_url', label: 'Foto del evento', type: 'image' },
    ],
  },
  directiva: {
    titulo: 'Directiva',
    singular: 'miembro',
    orden: [{ col: 'orden', asc: true }],
    lista: (r) => [r.nombre, r.cargo],
    campos: [
      { key: 'nombre', label: 'Nombre completo', type: 'text', required: true },
      { key: 'cargo', label: 'Cargo', type: 'text', required: true },
      { key: 'foto_url', label: 'Foto', type: 'image' },
      { key: 'orden', label: 'Orden (1 = aparece destacado)', type: 'number' },
    ],
  },
  noticias: {
    titulo: 'Noticias',
    singular: 'noticia',
    orden: [{ col: 'fecha', asc: false }],
    lista: (r) => [r.titulo, `${r.fecha}${r.publicado ? '' : ' · borrador'}`],
    campos: [
      { key: 'titulo', label: 'Título', type: 'text', required: true },
      { key: 'fecha', label: 'Fecha', type: 'date', required: true },
      { key: 'resumen', label: 'Resumen (se ve en la tarjeta)', type: 'textarea' },
      { key: 'contenido', label: 'Texto completo', type: 'textarea', rows: 10 },
      { key: 'imagen_url', label: 'Imagen', type: 'image' },
      { key: 'publicado', label: 'Publicada (visible en la web)', type: 'checkbox' },
    ],
  },
  valores: {
    titulo: 'Valores',
    singular: 'valor',
    orden: [{ col: 'orden', asc: true }],
    lista: (r) => [r.titulo, ''],
    campos: [
      { key: 'titulo', label: 'Valor', type: 'text', required: true },
      { key: 'descripcion', label: 'Descripción', type: 'textarea' },
      { key: 'orden', label: 'Orden', type: 'number' },
    ],
  },
};
