// Contenido inicial del sitio.
// Se usa en dos sitios: (1) como respaldo si Supabase no está configurado o no responde,
// (2) para generar supabase/seed.sql con `npm run seed-sql`.
// Una vez conectada la base de datos, el contenido se edita desde /admin.html.

export const ajustes = {
  hero_titulo: 'Asociación Cubana de Artes Marciales',
  hero_frase: 'Uniendo tradición, disciplina y excelencia en el desarrollo de las artes marciales en Cuba.',
  sobre_intro:
    'La ACAM es el organismo rector de las artes marciales en Cuba. Fue constituida oficialmente el 11 de agosto de 2021 por la Dirección Nacional del INDER para ordenar, representar y hacer crecer la práctica marcial en todo el país.',
  historia:
    'La ACAM fue constituida oficialmente el 11 de agosto de 2021 por la Dirección Nacional del INDER. Ese mismo día quedó electa su primera directiva, encabezada por la presidenta Nubia Bregado Gutiérrez.\n\nSu creación respondió a una necesidad concreta: en Cuba se practican decenas de artes marciales de distintos orígenes, y hacía falta una organización que las agrupara, las representara y garantizara un crecimiento ordenado.\n\nEn febrero de 2022 la asociación realizó la Inscripción Nacional de Artes Marciales, el proceso para registrar escuelas, maestros y practicantes de todas las modalidades del país.',
  mision:
    'Agrupar de forma organizada todas las artes marciales practicadas en Cuba, potenciando su crecimiento ordenado y la formación de valores como el amor a la patria, el respeto ciudadano y la disciplina social.',
  fecha_constitucion: '2021-08-11',
  unirse_texto:
    'Si practicas o enseñas un arte marcial en Cuba, tu escuela puede formar parte de la asociación. Escríbenos y te explicamos los pasos de afiliación.',
  email: 'info@acam-cuba.org',
  telefono: '',
  direccion: 'La Habana, Cuba',
  facebook: '',
  instagram: '',
};

export const valores = [
  { titulo: 'Amor a la patria', descripcion: 'Practicamos artes de todo el mundo con raíz cubana: cada escuela forma parte del deporte nacional.', orden: 1 },
  { titulo: 'Respeto', descripcion: 'Al maestro, al compañero, al rival y a la comunidad. El saludo es el primer gesto de cualquier entrenamiento.', orden: 2 },
  { titulo: 'Disciplina', descripcion: 'Constancia en el entrenamiento y orden en la organización. Crecer de forma ordenada es parte de nuestra misión.', orden: 3 },
  { titulo: 'Excelencia', descripcion: 'Formación técnica rigurosa, grados reconocidos y maestros preparados para enseñar con calidad.', orden: 4 },
];

export const disciplinas = [
  {
    nombre: 'Artes marciales japonesas',
    escritura: '武道',
    descripcion:
      'El budō japonés une técnica y formación del carácter. Desde el golpeo del karate hasta las proyecciones del judo y la armonía del aikido, estas artes llegaron a Cuba hace décadas y hoy tienen una de las comunidades más grandes del país.',
    artes: ['Karate', 'Judo', 'Aikido', 'Kendo'],
    orden: 1,
  },
  {
    nombre: 'Artes marciales chinas',
    escritura: '武術',
    descripcion:
      'El wushu reúne cientos de estilos con siglos de historia. Combina formas, trabajo de combate y cultivo de la energía interna, desde la explosividad del kung fu hasta la calma del tai chi.',
    artes: ['Kung Fu', 'Tai Chi', 'Wing Chun'],
    orden: 2,
  },
  {
    nombre: 'Artes marciales coreanas',
    escritura: '무도',
    descripcion:
      'Reconocidas por su trabajo de piernas, velocidad y precisión. El taekwondo es deporte olímpico; el hapkido añade luxaciones, proyecciones y defensa personal.',
    artes: ['Taekwondo', 'Hapkido'],
    orden: 3,
  },
  {
    nombre: 'Artes marciales mixtas',
    escritura: 'MMA',
    descripcion:
      'Integran golpeo, lucha de pie y trabajo en el suelo en un mismo sistema. Incluyen también los programas de defensa personal enfocados en situaciones reales.',
    artes: ['MMA', 'Sistemas de defensa personal'],
    orden: 4,
  },
  {
    nombre: 'Artes marciales modernas',
    escritura: 'XX',
    descripcion:
      'Sistemas creados en el siglo XX y XXI que recogen principios de varias tradiciones y los adaptan a la práctica contemporánea, deportiva o de defensa.',
    artes: ['Kickboxing', 'Krav Maga', 'Jeet Kune Do'],
    orden: 5,
  },
  {
    nombre: 'Otras artes marciales',
    escritura: '+',
    descripcion:
      'Estilos de otras regiones del mundo y modalidades afiliadas que enriquecen la diversidad marcial de Cuba. La asociación incorpora nuevas artes a medida que se afilian sus escuelas.',
    artes: ['Capoeira', 'Muay Thai', 'Sambo'],
    orden: 6,
  },
];

export const eventos = [
  {
    titulo: 'Constitución oficial de la ACAM',
    fecha: '2021-08-11',
    descripcion:
      'La Dirección Nacional del INDER constituye oficialmente la Asociación Cubana de Artes Marciales y se elige su primera directiva.',
    imagen_url: '',
  },
  {
    titulo: 'Inscripción Nacional de Artes Marciales',
    fecha: '2022-02-01',
    descripcion:
      'Proceso nacional para registrar escuelas, maestros y practicantes de todas las modalidades bajo la asociación.',
    imagen_url: '',
  },
];

export const directiva = [
  { nombre: 'Nubia Bregado Gutiérrez', cargo: 'Presidenta', foto_url: '', orden: 1 },
  { nombre: 'Nombre por confirmar', cargo: 'Vicepresidente', foto_url: '', orden: 2 },
  { nombre: 'Nombre por confirmar', cargo: 'Vicepresidente', foto_url: '', orden: 3 },
  { nombre: 'Nombre por confirmar', cargo: 'Secretaria', foto_url: '', orden: 4 },
  { nombre: 'Nombre por confirmar', cargo: 'Vocal', foto_url: '', orden: 5 },
  { nombre: 'Nombre por confirmar', cargo: 'Presidente del Consejo de Maestros', foto_url: '', orden: 6 },
];

export const noticias = [];
