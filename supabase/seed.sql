-- Contenido inicial de la ACAM (generado con npm run seed-sql)
-- Ejecutar después de schema.sql. Borra el contenido actual de estas tablas.

truncate public.valores, public.disciplinas, public.eventos, public.directiva restart identity;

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

insert into public.disciplinas (nombre, escritura, descripcion, artes, orden) values
  ('Artes marciales japonesas', '武道', 'El budō japonés une técnica y formación del carácter. Desde el golpeo del karate hasta las proyecciones del judo y la armonía del aikido, estas artes llegaron a Cuba hace décadas y hoy tienen una de las comunidades más grandes del país.', array['Karate', 'Judo', 'Aikido', 'Kendo']::text[], 1),
  ('Artes marciales chinas', '武術', 'El wushu reúne cientos de estilos con siglos de historia. Combina formas, trabajo de combate y cultivo de la energía interna, desde la explosividad del kung fu hasta la calma del tai chi.', array['Kung Fu', 'Tai Chi', 'Wing Chun']::text[], 2),
  ('Artes marciales coreanas', '무도', 'Reconocidas por su trabajo de piernas, velocidad y precisión. El taekwondo es deporte olímpico; el hapkido añade luxaciones, proyecciones y defensa personal.', array['Taekwondo', 'Hapkido']::text[], 3),
  ('Artes marciales mixtas', 'MMA', 'Integran golpeo, lucha de pie y trabajo en el suelo en un mismo sistema. Incluyen también los programas de defensa personal enfocados en situaciones reales.', array['MMA', 'Sistemas de defensa personal']::text[], 4),
  ('Artes marciales modernas', 'XX', 'Sistemas creados en el siglo XX y XXI que recogen principios de varias tradiciones y los adaptan a la práctica contemporánea, deportiva o de defensa.', array['Kickboxing', 'Krav Maga', 'Jeet Kune Do']::text[], 5),
  ('Otras artes marciales', '+', 'Estilos de otras regiones del mundo y modalidades afiliadas que enriquecen la diversidad marcial de Cuba. La asociación incorpora nuevas artes a medida que se afilian sus escuelas.', array['Capoeira', 'Muay Thai', 'Sambo']::text[], 6);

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

