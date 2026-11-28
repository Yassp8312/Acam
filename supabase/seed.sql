-- Contenido inicial de la ACAM (generado con npm run seed-sql)
-- Ejecutar después de schema.sql. Borra el contenido actual de estas tablas.

truncate public.artes, public.valores, public.disciplinas, public.eventos, public.directiva restart identity;

insert into public.ajustes (clave, valor) values
  ('hero_titulo', 'Asociación Cubana de Artes Marciales'),
  ('hero_frase', 'Uniendo tradición, disciplina y excelencia en el desarrollo de las artes marciales en Cuba.'),
  ('sobre_intro', 'La ACAM es el organismo rector de las artes marciales en Cuba. Fue constituida oficialmente el 11 de agosto de 2021 por la Dirección Nacional del INDER para ordenar, representar y hacer crecer la práctica marcial en todo el país.'),
  ('historia', 'La ACAM fue constituida oficialmente el 11 de agosto de 2021 por la Dirección Nacional del INDER. Ese mismo día quedó electa su primera directiva, encabezada por la presidenta Nubia Bregado Gutiérrez.

Su creación respondió a una necesidad concreta: en Cuba se practican decenas de artes marciales de distintos orígenes, y hacía falta una organización que las agrupara, las representara y garantizara un crecimiento ordenado.

En febrero de 2022 la asociación realizó la Inscripción Nacional de Artes Marciales, el proceso para registrar escuelas, maestros y practicantes de todas las modalidades del país.'),
  ('mision', 'Agrupar de forma organizada todas las artes marciales practicadas en Cuba, potenciando su crecimiento ordenado y la formación de valores como el amor a la patria, el respeto ciudadano y la disciplina social.'),
  ('fecha_constitucion', '2021-08-11'),
  ('unirse_texto', 'Si practicas o enseñas un arte marcial en Cuba, tu escuela puede formar parte de la asociación. Escríbenos y te explicamos los pasos de afiliación.'),
  ('email', 'info@acam-cuba.org'),
  ('telefono', ''),
  ('direccion', 'La Habana, Cuba'),
  ('facebook', ''),
  ('instagram', '')
on conflict (clave) do update set valor = excluded.valor;

insert into public.valores (titulo, descripcion, orden) values
  ('Amor a la patria', 'Practicamos artes de todo el mundo con raíz cubana: cada escuela forma parte del deporte nacional.', 1),
  ('Respeto', 'Al maestro, al compañero, al rival y a la comunidad. El saludo es el primer gesto de cualquier entrenamiento.', 2),
  ('Disciplina', 'Constancia en el entrenamiento y orden en la organización. Crecer de forma ordenada es parte de nuestra misión.', 3),
  ('Excelencia', 'Formación técnica rigurosa, grados reconocidos y maestros preparados para enseñar con calidad.', 4);

insert into public.disciplinas (nombre, escritura, descripcion, orden) values
  ('Artes marciales japonesas', '武道', 'El budō japonés une técnica y formación del carácter. Desde el golpeo del karate hasta las proyecciones del judo y la armonía del aikido, estas artes llegaron a Cuba hace décadas y hoy tienen una de las comunidades más grandes del país.', 1),
  ('Artes marciales chinas', '武術', 'El wushu reúne cientos de estilos con siglos de historia. Combina formas, trabajo de combate y cultivo de la energía interna, desde la explosividad del kung fu hasta la calma del tai chi.', 2),
  ('Artes marciales coreanas', '무도', 'Reconocidas por su trabajo de piernas, velocidad y precisión. El taekwondo es deporte olímpico; el hapkido añade luxaciones, proyecciones y defensa personal.', 3),
  ('Artes marciales mixtas', 'MMA', 'Integran golpeo, lucha de pie y trabajo en el suelo en un mismo sistema. Incluyen también los programas de defensa personal enfocados en situaciones reales.', 4),
  ('Artes marciales modernas', 'XX', 'Sistemas creados en el siglo XX y XXI que recogen principios de varias tradiciones y los adaptan a la práctica contemporánea, deportiva o de defensa.', 5),
  ('Otras artes marciales', '+', 'Estilos de otras regiones del mundo y modalidades afiliadas que enriquecen la diversidad marcial de Cuba. La asociación incorpora nuevas artes a medida que se afilian sus escuelas.', 6);

insert into public.artes (disciplina_id, nombre, origen, descripcion, orden)
select d.id, a.nombre, a.origen, a.descripcion, a.orden from (values
  (1, 'Karate', 'Okinawa, Japón', 'Arte de golpeo con puños, codos, rodillas y piernas, nacido en Okinawa y extendido por todo Japón a principios del siglo XX.

Su entrenamiento se divide en tres pilares: kihon (técnica básica), kata (formas) y kumite (combate). Es deporte olímpico y una de las artes marciales con más practicantes en Cuba.', 1),
  (1, 'Judo', 'Japón', 'Creado por Jigoro Kano en 1882 a partir de varias escuelas de jiu-jitsu. Se basa en proyecciones, inmovilizaciones, luxaciones y estrangulaciones, siempre aprovechando el equilibrio y la fuerza del rival.

Es olímpico desde 1964 y Cuba tiene una de las escuelas de judo más fuertes del mundo.', 2),
  (1, 'Aikido', 'Japón', 'Desarrollado por Morihei Ueshiba en el siglo XX. Busca neutralizar al atacante redirigiendo su fuerza mediante desplazamientos circulares, luxaciones y proyecciones.

No tiene competición: se entrena en parejas y pone el acento en el control y en no dañar innecesariamente al otro.', 3),
  (1, 'Kendo', 'Japón', 'La esgrima japonesa moderna, heredera de las técnicas de sable de los samuráis. Se practica con un sable de bambú (shinai) y una armadura protectora (bogu).

Combina velocidad, precisión y una fuerte disciplina en la etiqueta y el espíritu del combate.', 4),
  (2, 'Kung Fu', 'China', 'Nombre con el que se conoce popularmente al wushu, el conjunto de artes marciales chinas. Reúne cientos de estilos, desde los del templo Shaolin hasta las escuelas familiares del sur.

Se entrena con formas (taolu), trabajo de combate y, en muchos estilos, armas tradicionales.', 1),
  (2, 'Tai Chi', 'China', 'El taijiquan es un arte marcial interno de movimientos lentos, continuos y circulares. Hoy se practica sobre todo por sus beneficios para la salud, el equilibrio y la concentración, pero conserva sus aplicaciones de combate.

Es accesible a cualquier edad. Sus estilos más conocidos son Chen y Yang.', 2),
  (2, 'Wing Chun', 'Sur de China', 'Estilo de combate a corta distancia que protege la línea central del cuerpo y ataca y defiende al mismo tiempo.

Su ejercicio más característico es el chi sau (manos pegajosas), que entrena la sensibilidad y los reflejos. Lo popularizó el maestro Ip Man.', 3),
  (3, 'Taekwondo', 'Corea', 'Arte marcial coreano famoso por la variedad, la altura y la velocidad de sus patadas. Combina formas (poomsae), combate y rompimientos.

Es deporte olímpico desde Sídney 2000 y Cuba ha logrado medallas en esta disciplina.', 1),
  (3, 'Hapkido', 'Corea', 'Sistema completo de defensa personal que mezcla patadas y golpes con luxaciones, proyecciones y control de articulaciones.

Su principio es usar la energía del agresor en su contra, por lo que resulta eficaz sin depender de la fuerza física.', 2),
  (4, 'MMA', 'Internacional', 'Las artes marciales mixtas son un deporte de combate que permite golpeo de pie, derribos y lucha en el suelo dentro de un mismo enfrentamiento.

Sus practicantes combinan normalmente boxeo, muay thai, lucha y jiu-jitsu.', 1),
  (4, 'Sistemas de defensa personal', 'Internacional', 'Programas orientados a situaciones reales: prevención, lectura del entorno, escapes de agarres y respuesta ante agresiones.

Priorizan técnicas simples que se aprenden rápido y funcionan bajo estrés, sin enfoque competitivo.', 2),
  (5, 'Kickboxing', 'Japón y Estados Unidos', 'Deporte de combate de pie que combina los golpes de puño del boxeo con patadas. Surgió entre las décadas de 1960 y 1970.

Se practica en varias modalidades según las técnicas permitidas, y es muy usado para la preparación física.', 1),
  (5, 'Krav Maga', 'Israel', 'Sistema de defensa personal desarrollado por Imi Lichtenfeld a mediados del siglo XX.

Se centra en neutralizar amenazas de forma rápida y directa, incluidas situaciones con armas o varios agresores.', 2),
  (5, 'Jeet Kune Do', 'Estados Unidos', 'Filosofía de combate creada por Bruce Lee en 1967. Rechaza los estilos rígidos y propone quedarse con lo que funciona de cada arte.

Se basa en la economía de movimientos, la interceptación y la adaptación al rival.', 3),
  (6, 'Capoeira', 'Brasil', 'Arte de raíz afrobrasileña que une lucha, danza, acrobacia y música. Se juega en la roda, un círculo donde los practicantes se enfrentan al ritmo del berimbau.

Desarrolla agilidad, flexibilidad y un fuerte sentido comunitario.', 1),
  (6, 'Muay Thai', 'Tailandia', 'Conocido como el arte de las ocho extremidades porque usa puños, codos, rodillas y piernas. Incluye también el trabajo en el clinch.

Es uno de los sistemas de golpeo más completos y la base de muchos peleadores de MMA.', 2),
  (6, 'Sambo', 'Unión Soviética', 'Creado en la Unión Soviética en las décadas de 1920 y 1930, combina técnicas de judo y de luchas tradicionales.

Tiene una modalidad deportiva, centrada en proyecciones y luxaciones de piernas, y otra de combate, que añade golpes.', 3)
) as a(grupo, nombre, origen, descripcion, orden)
join public.disciplinas d on d.orden = a.grupo;

insert into public.eventos (titulo, fecha, descripcion, imagen_url) values
  ('Constitución oficial de la ACAM', '2021-08-11', 'La Dirección Nacional del INDER constituye oficialmente la Asociación Cubana de Artes Marciales y se elige su primera directiva.', ''),
  ('Inscripción Nacional de Artes Marciales', '2022-02-01', 'Proceso nacional para registrar escuelas, maestros y practicantes de todas las modalidades bajo la asociación.', '');

insert into public.directiva (nombre, cargo, foto_url, orden) values
  ('Nubia Bregado Gutiérrez', 'Presidenta', '', 1),
  ('Nombre por confirmar', 'Vicepresidente', '', 2),
  ('Nombre por confirmar', 'Vicepresidente', '', 3),
  ('Nombre por confirmar', 'Secretaria', '', 4),
  ('Nombre por confirmar', 'Vocal', '', 5),
  ('Nombre por confirmar', 'Presidente del Consejo de Maestros', '', 6);

