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
    orden: 1,
  },
  {
    nombre: 'Artes marciales chinas',
    escritura: '武術',
    descripcion:
      'El wushu reúne cientos de estilos con siglos de historia. Combina formas, trabajo de combate y cultivo de la energía interna, desde la explosividad del kung fu hasta la calma del tai chi.',
    orden: 2,
  },
  {
    nombre: 'Artes marciales coreanas',
    escritura: '무도',
    descripcion:
      'Reconocidas por su trabajo de piernas, velocidad y precisión. El taekwondo es deporte olímpico; el hapkido añade luxaciones, proyecciones y defensa personal.',
    orden: 3,
  },
  {
    nombre: 'Artes marciales mixtas',
    escritura: 'MMA',
    descripcion:
      'Integran golpeo, lucha de pie y trabajo en el suelo en un mismo sistema. Incluyen también los programas de defensa personal enfocados en situaciones reales.',
    orden: 4,
  },
  {
    nombre: 'Artes marciales modernas',
    escritura: 'XX',
    descripcion:
      'Sistemas creados en el siglo XX y XXI que recogen principios de varias tradiciones y los adaptan a la práctica contemporánea, deportiva o de defensa.',
    orden: 5,
  },
  {
    nombre: 'Otras artes marciales',
    escritura: '+',
    descripcion:
      'Estilos de otras regiones del mundo y modalidades afiliadas que enriquecen la diversidad marcial de Cuba. La asociación incorpora nuevas artes a medida que se afilian sus escuelas.',
    orden: 6,
  },
];

// Cada arte pertenece a un grupo: `grupo` es la posición del grupo en `disciplinas` (1 = japonesas…)
export const artes = [
  { grupo: 1, nombre: 'Karate', origen: 'Okinawa, Japón', orden: 1,
    descripcion: 'Arte de golpeo con puños, codos, rodillas y piernas, nacido en Okinawa y extendido por todo Japón a principios del siglo XX.\n\nSu entrenamiento se divide en tres pilares: kihon (técnica básica), kata (formas) y kumite (combate). Es deporte olímpico y una de las artes marciales con más practicantes en Cuba.' },
  { grupo: 1, nombre: 'Judo', origen: 'Japón', orden: 2,
    descripcion: 'Creado por Jigoro Kano en 1882 a partir de varias escuelas de jiu-jitsu. Se basa en proyecciones, inmovilizaciones, luxaciones y estrangulaciones, siempre aprovechando el equilibrio y la fuerza del rival.\n\nEs olímpico desde 1964 y Cuba tiene una de las escuelas de judo más fuertes del mundo.' },
  { grupo: 1, nombre: 'Aikido', origen: 'Japón', orden: 3,
    descripcion: 'Desarrollado por Morihei Ueshiba en el siglo XX. Busca neutralizar al atacante redirigiendo su fuerza mediante desplazamientos circulares, luxaciones y proyecciones.\n\nNo tiene competición: se entrena en parejas y pone el acento en el control y en no dañar innecesariamente al otro.' },
  { grupo: 1, nombre: 'Kendo', origen: 'Japón', orden: 4,
    descripcion: 'La esgrima japonesa moderna, heredera de las técnicas de sable de los samuráis. Se practica con un sable de bambú (shinai) y una armadura protectora (bogu).\n\nCombina velocidad, precisión y una fuerte disciplina en la etiqueta y el espíritu del combate.' },
  { grupo: 2, nombre: 'Kung Fu', origen: 'China', orden: 1,
    descripcion: 'Nombre con el que se conoce popularmente al wushu, el conjunto de artes marciales chinas. Reúne cientos de estilos, desde los del templo Shaolin hasta las escuelas familiares del sur.\n\nSe entrena con formas (taolu), trabajo de combate y, en muchos estilos, armas tradicionales.' },
  { grupo: 2, nombre: 'Tai Chi', origen: 'China', orden: 2,
    descripcion: 'El taijiquan es un arte marcial interno de movimientos lentos, continuos y circulares. Hoy se practica sobre todo por sus beneficios para la salud, el equilibrio y la concentración, pero conserva sus aplicaciones de combate.\n\nEs accesible a cualquier edad. Sus estilos más conocidos son Chen y Yang.' },
  { grupo: 2, nombre: 'Wing Chun', origen: 'Sur de China', orden: 3,
    descripcion: 'Estilo de combate a corta distancia que protege la línea central del cuerpo y ataca y defiende al mismo tiempo.\n\nSu ejercicio más característico es el chi sau (manos pegajosas), que entrena la sensibilidad y los reflejos. Lo popularizó el maestro Ip Man.' },
  { grupo: 3, nombre: 'Taekwondo', origen: 'Corea', orden: 1,
    descripcion: 'Arte marcial coreano famoso por la variedad, la altura y la velocidad de sus patadas. Combina formas (poomsae), combate y rompimientos.\n\nEs deporte olímpico desde Sídney 2000 y Cuba ha logrado medallas en esta disciplina.' },
  { grupo: 3, nombre: 'Hapkido', origen: 'Corea', orden: 2,
    descripcion: 'Sistema completo de defensa personal que mezcla patadas y golpes con luxaciones, proyecciones y control de articulaciones.\n\nSu principio es usar la energía del agresor en su contra, por lo que resulta eficaz sin depender de la fuerza física.' },
  { grupo: 4, nombre: 'MMA', origen: 'Internacional', orden: 1,
    descripcion: 'Las artes marciales mixtas son un deporte de combate que permite golpeo de pie, derribos y lucha en el suelo dentro de un mismo enfrentamiento.\n\nSus practicantes combinan normalmente boxeo, muay thai, lucha y jiu-jitsu.' },
  { grupo: 4, nombre: 'Sistemas de defensa personal', origen: 'Internacional', orden: 2,
    descripcion: 'Programas orientados a situaciones reales: prevención, lectura del entorno, escapes de agarres y respuesta ante agresiones.\n\nPriorizan técnicas simples que se aprenden rápido y funcionan bajo estrés, sin enfoque competitivo.' },
  { grupo: 5, nombre: 'Kickboxing', origen: 'Japón y Estados Unidos', orden: 1,
    descripcion: 'Deporte de combate de pie que combina los golpes de puño del boxeo con patadas. Surgió entre las décadas de 1960 y 1970.\n\nSe practica en varias modalidades según las técnicas permitidas, y es muy usado para la preparación física.' },
  { grupo: 5, nombre: 'Krav Maga', origen: 'Israel', orden: 2,
    descripcion: 'Sistema de defensa personal desarrollado por Imi Lichtenfeld a mediados del siglo XX.\n\nSe centra en neutralizar amenazas de forma rápida y directa, incluidas situaciones con armas o varios agresores.' },
  { grupo: 5, nombre: 'Jeet Kune Do', origen: 'Estados Unidos', orden: 3,
    descripcion: 'Filosofía de combate creada por Bruce Lee en 1967. Rechaza los estilos rígidos y propone quedarse con lo que funciona de cada arte.\n\nSe basa en la economía de movimientos, la interceptación y la adaptación al rival.' },
  { grupo: 6, nombre: 'Capoeira', origen: 'Brasil', orden: 1,
    descripcion: 'Arte de raíz afrobrasileña que une lucha, danza, acrobacia y música. Se juega en la roda, un círculo donde los practicantes se enfrentan al ritmo del berimbau.\n\nDesarrolla agilidad, flexibilidad y un fuerte sentido comunitario.' },
  { grupo: 6, nombre: 'Muay Thai', origen: 'Tailandia', orden: 2,
    descripcion: 'Conocido como el arte de las ocho extremidades porque usa puños, codos, rodillas y piernas. Incluye también el trabajo en el clinch.\n\nEs uno de los sistemas de golpeo más completos y la base de muchos peleadores de MMA.' },
  { grupo: 6, nombre: 'Sambo', origen: 'Unión Soviética', orden: 3,
    descripcion: 'Creado en la Unión Soviética en las décadas de 1920 y 1930, combina técnicas de judo y de luchas tradicionales.\n\nTiene una modalidad deportiva, centrada en proyecciones y luxaciones de piernas, y otra de combate, que añade golpes.' },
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
