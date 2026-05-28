-- =====================================================================
-- DATOS DEMO · ejecutar después de las migrations
-- =====================================================================
-- Importante: los usuarios deben crearse primero desde Supabase Auth
-- (Authentication → Users → Add User) y luego registrarlos en
-- public.usuarios con su id. Este seed asume IDs hardcodeados de demo.
-- En producción esto lo hace el CMS desde la UI de Admin.
-- =====================================================================

-- ---------- Programas ----------
insert into programas (id, nombre, descripcion, target_grado, modalidad, orden) values
  (uuid_generate_v4(), 'Nivelación', 'Reforzamos las bases para que el alumno no se quede atrás.', 'Todos', 'ambas', 1),
  (uuid_generate_v4(), 'Reforzamiento', 'Apoyo escolar continuo durante el año académico.', 'Primaria/Secundaria', 'ambas', 2),
  (uuid_generate_v4(), 'Avanzado', 'Para alumnos con base sólida que buscan profundizar.', 'Secundaria', 'ambas', 3),
  (uuid_generate_v4(), 'Círculo SMARTER', 'Programa intensivo de élite académica.', '4°-5° Secundaria', 'ambas', 4),
  (uuid_generate_v4(), 'Ciclo Anual', 'Acompañamiento integral todo el año.', 'Secundaria', 'ambas', 5),
  (uuid_generate_v4(), 'Clases Particulares', 'Atención uno a uno personalizada.', 'Todos', 'ambas', 6);

-- ---------- Materiales públicos ----------
insert into materiales_publicos (titulo, descripcion, url_archivo, grado, paginas, orden) values
  ('Operaciones combinadas', 'Ejercicios resueltos paso a paso.', '/materiales/operaciones-combinadas.pdf', '5° Primaria', 24, 1),
  ('Ecuaciones de 1° grado', 'Separata con teoría y práctica.', '/materiales/ecuaciones-1.pdf', '1° Secundaria', 32, 2),
  ('Tabla periódica explicada', 'Guía visual de elementos.', '/materiales/tabla-periodica.pdf', '3°-5° Secundaria', 12, 3),
  ('Comprensión lectora', '20 textos con preguntas.', '/materiales/comprension.pdf', 'Secundaria', 28, 4);

-- ---------- Testimonios ----------
insert into testimonios (nombre, rol, contenido, orden) values
  ('María García', 'Madre de Luis · 6° Primaria', 'Mi hijo pasó de 12 a 17 en matemática en un mes. Los profesores son muy pacientes.', 1),
  ('Carlos Mendoza', 'Padre de Ana · 3° Secundaria', 'Excelente acompañamiento, mi hija ya entró a Pre-Católica.', 2),
  ('Sofía Palacios', 'Alumna · 5° Secundaria', 'Las clases son divertidas y los materiales muy claros. ¡Me encanta el Banco SMARTER!', 3);

-- ---------- Items de canje del Banco ----------
insert into canje_items (nombre, descripcion, categoria, precio_tipo, precio_cantidad, activo) values
  ('Pack Stickers SMARTER', '12 stickers exclusivos para WhatsApp', 'stickers', 'circulo', 1, true),
  ('Sticker "Mejor del mes"', 'Sticker exclusivo de logro', 'stickers', 'triangulo', 1, true),
  ('Skin Triángulo Rosa', 'Skin de avatar premium', 'skins', 'triangulo', 2, true),
  ('Skin Jefe Edición Oro', 'Skin premium del Jefe', 'skins', 'cuadrado', 3, true),
  ('Marco Animado Rosa', 'Marco de perfil exclusivo', 'skins', 'jefe', 1, true),
  ('Caja sorpresa SMARTER', 'Útiles + golosinas', 'premios', 'cuadrado', 2, true),
  ('Pase al cine', 'Cine doble + canchita', 'premios', 'cuadrado', 4, true),
  ('Sesión gaming privada', '2 horas con tus amigos', 'premios', 'jefe', 2, true);
