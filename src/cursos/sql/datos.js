// Bases de datos de ejemplo del curso de SQL. Cada ejecución parte de una copia nueva
// (se crea en memoria con estos scripts), así que nada de lo que se haga en un ejercicio
// afecta a otro. Los datos son inventados.
//
// Los ejemplos y actividades eligen su base con `pagina: 'tienda' | 'biblioteca' | 'motos' | 'hoja'`
// (el mismo campo que usan HTML, CSS y JavaScript para su página fija).

export const BASES = {
  tienda: {
    nombre: 'Tienda',
    descripcion: 'Una tienda online: clientes, productos, pedidos y las líneas de cada pedido.',
    sql: `CREATE TABLE clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL,
  ciudad VARCHAR(40),
  email VARCHAR(80) UNIQUE,
  fecha_alta DATE NOT NULL
);
CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL,
  categoria VARCHAR(30) NOT NULL,
  precio DECIMAL(8,2) NOT NULL CHECK (precio >= 0),
  stock INT NOT NULL DEFAULT 0
);
CREATE TABLE pedidos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente_id INT NOT NULL,
  fecha DATE NOT NULL,
  estado VARCHAR(20) NOT NULL,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);
CREATE TABLE lineas_pedido (
  pedido_id INT NOT NULL,
  producto_id INT NOT NULL,
  cantidad INT NOT NULL,
  precio_unidad DECIMAL(8,2) NOT NULL,
  PRIMARY KEY (pedido_id, producto_id),
  FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
  FOREIGN KEY (producto_id) REFERENCES productos(id)
);
INSERT INTO clientes VALUES
  (1, 'Ana Torres', 'Madrid', 'ana.torres@correo.es', '2025-01-14'),
  (2, 'Luis Pérez', 'Sevilla', 'luis.perez@correo.es', '2025-02-03'),
  (3, 'Marta Gil', 'Valencia', NULL, '2025-02-20'),
  (4, 'Jorge Ruiz', 'Madrid', 'jorge.ruiz@correo.es', '2025-03-11'),
  (5, 'Sara Méndez', 'Bilbao', 'sara.mendez@correo.es', '2025-04-02'),
  (6, 'Pablo Núñez', NULL, 'pablo.nunez@correo.es', '2025-05-18'),
  (7, 'Elena Castro', 'Sevilla', 'elena.castro@correo.es', '2025-06-07'),
  (8, 'Diego Romero', 'Valencia', 'diego.romero@correo.es', '2025-07-23'),
  (9, 'Lucía Vidal', 'Madrid', NULL, '2025-09-01'),
  (10, 'Hugo Sanz', 'Zaragoza', 'hugo.sanz@correo.es', '2025-10-15');
INSERT INTO productos VALUES
  (1, 'Auriculares inalámbricos', 'Electrónica', 59.90, 25),
  (2, 'Teclado mecánico', 'Electrónica', 89.00, 12),
  (3, 'Ratón ergonómico', 'Electrónica', 34.50, 40),
  (4, 'Monitor 27 pulgadas', 'Electrónica', 249.00, 6),
  (5, 'Cuaderno de tapa dura', 'Papelería', 7.95, 120),
  (6, 'Bolígrafos de colores', 'Papelería', 4.50, 300),
  (7, 'Agenda 2026', 'Papelería', 14.90, 0),
  (8, 'Mochila urbana', 'Accesorios', 45.00, 18),
  (9, 'Funda para portátil', 'Accesorios', 22.00, 30),
  (10, 'Taza térmica', 'Hogar', 16.75, 55),
  (11, 'Lámpara de escritorio', 'Hogar', 38.00, 9),
  (12, 'Alfombrilla XXL', 'Accesorios', 19.99, 0);
INSERT INTO pedidos VALUES
  (1, 1, '2025-03-02', 'entregado'),
  (2, 2, '2025-03-15', 'entregado'),
  (3, 1, '2025-04-20', 'entregado'),
  (4, 3, '2025-05-05', 'cancelado'),
  (5, 4, '2025-05-30', 'entregado'),
  (6, 5, '2025-06-12', 'enviado'),
  (7, 7, '2025-07-01', 'entregado'),
  (8, 2, '2025-08-19', 'enviado'),
  (9, 8, '2025-09-09', 'pendiente'),
  (10, 1, '2025-10-03', 'pendiente'),
  (11, 9, '2025-10-21', 'entregado'),
  (12, 4, '2025-11-11', 'pendiente');
INSERT INTO lineas_pedido VALUES
  (1, 1, 1, 59.90), (1, 5, 3, 7.95),
  (2, 2, 1, 89.00), (2, 3, 1, 34.50),
  (3, 6, 10, 4.50),
  (4, 4, 1, 249.00),
  (5, 8, 1, 45.00), (5, 9, 1, 22.00), (5, 10, 2, 16.75),
  (6, 11, 1, 38.00), (6, 5, 2, 7.95),
  (7, 1, 2, 59.90),
  (8, 4, 1, 249.00), (8, 12, 1, 19.99),
  (9, 3, 2, 34.50),
  (10, 10, 1, 16.75), (10, 6, 5, 4.50),
  (11, 2, 1, 89.00), (11, 8, 1, 45.00), (11, 5, 4, 7.95),
  (12, 9, 2, 22.00);`,
  },

  biblioteca: {
    nombre: 'Biblioteca',
    descripcion: 'Una biblioteca de barrio: autores, libros, socios y préstamos.',
    sql: `CREATE TABLE autores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL,
  pais VARCHAR(40),
  nacimiento INT
);
CREATE TABLE libros (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(100) NOT NULL,
  autor_id INT,
  anio INT,
  genero VARCHAR(30),
  paginas INT,
  FOREIGN KEY (autor_id) REFERENCES autores(id)
);
CREATE TABLE socios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL,
  barrio VARCHAR(40),
  fecha_alta DATE NOT NULL
);
CREATE TABLE prestamos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  libro_id INT NOT NULL,
  socio_id INT NOT NULL,
  fecha_salida DATE NOT NULL,
  fecha_devolucion DATE,
  FOREIGN KEY (libro_id) REFERENCES libros(id),
  FOREIGN KEY (socio_id) REFERENCES socios(id)
);
INSERT INTO autores VALUES
  (1, 'Gabriel García Márquez', 'Colombia', 1927),
  (2, 'Isabel Allende', 'Chile', 1942),
  (3, 'Miguel de Cervantes', 'España', 1547),
  (4, 'Carmen Laforet', 'España', 1921),
  (5, 'Jane Austen', 'Reino Unido', 1775),
  (6, 'Haruki Murakami', 'Japón', 1949),
  (7, 'Ursula K. Le Guin', 'Estados Unidos', 1929),
  (8, 'Elvira Lindo', 'España', 1962);
INSERT INTO libros VALUES
  (1, 'Cien años de soledad', 1, 1967, 'Novela', 471),
  (2, 'El amor en los tiempos del cólera', 1, 1985, 'Novela', 368),
  (3, 'La casa de los espíritus', 2, 1982, 'Novela', 448),
  (4, 'Don Quijote de la Mancha', 3, 1605, 'Clásico', 1056),
  (5, 'Nada', 4, 1945, 'Novela', 280),
  (6, 'Orgullo y prejuicio', 5, 1813, 'Clásico', 432),
  (7, 'Tokio blues', 6, 1987, 'Novela', 384),
  (8, 'Kafka en la orilla', 6, 2002, 'Fantasía', 576),
  (9, 'Un mago de Terramar', 7, 1968, 'Fantasía', 224),
  (10, 'La mano izquierda de la oscuridad', 7, 1969, 'Ciencia ficción', 304),
  (11, 'Manolito Gafotas', 8, 1994, 'Infantil', 160),
  (12, 'Antología de cuentos', NULL, 2010, 'Cuentos', 198);
INSERT INTO socios VALUES
  (1, 'Irene Molina', 'Centro', '2024-09-10'),
  (2, 'Óscar Herrera', 'Norte', '2024-11-02'),
  (3, 'Nuria Campos', 'Centro', '2025-01-20'),
  (4, 'Raúl Ortega', 'Sur', '2025-03-08'),
  (5, 'Carla Benítez', NULL, '2025-06-15'),
  (6, 'Iván Prieto', 'Norte', '2025-09-30');
INSERT INTO prestamos VALUES
  (1, 1, 1, '2025-09-01', '2025-09-20'),
  (2, 4, 2, '2025-09-05', '2025-10-10'),
  (3, 7, 1, '2025-10-02', '2025-10-18'),
  (4, 9, 3, '2025-10-10', NULL),
  (5, 6, 4, '2025-10-15', '2025-11-01'),
  (6, 1, 3, '2025-11-03', NULL),
  (7, 11, 2, '2025-11-08', '2025-11-12'),
  (8, 8, 1, '2025-11-20', NULL),
  (9, 3, 6, '2025-11-22', NULL),
  (10, 5, 4, '2025-11-25', '2025-11-30');`,
  },

  motos: {
    nombre: 'Club de motos',
    descripcion: 'El club de motos de Lunakiri: socias, sus motos, las rutas y las salidas que hacen juntas.',
    sql: `CREATE TABLE socias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(40) NOT NULL,
  ciudad VARCHAR(40),
  carnet VARCHAR(3) NOT NULL,
  alta INT NOT NULL
);
CREATE TABLE motos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  socia_id INT,
  marca VARCHAR(30) NOT NULL,
  modelo VARCHAR(40) NOT NULL,
  cc INT NOT NULL,
  anio INT NOT NULL,
  color VARCHAR(20),
  FOREIGN KEY (socia_id) REFERENCES socias(id)
);
CREATE TABLE rutas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL,
  km INT NOT NULL,
  dificultad VARCHAR(20) NOT NULL
);
CREATE TABLE salidas (
  ruta_id INT NOT NULL,
  socia_id INT NOT NULL,
  fecha DATE NOT NULL,
  PRIMARY KEY (ruta_id, socia_id, fecha),
  FOREIGN KEY (ruta_id) REFERENCES rutas(id),
  FOREIGN KEY (socia_id) REFERENCES socias(id)
);
INSERT INTO socias VALUES
  (1, 'Lunakiri', 'Madrid', 'A', 2020),
  (2, 'Nerea', 'Bilbao', 'A2', 2022),
  (3, 'Carmen', 'Madrid', 'A', 2021),
  (4, 'Valeria', 'Granada', 'A2', 2024),
  (5, 'Iris', 'Madrid', 'A1', 2025),
  (6, 'Rocío', 'Sevilla', 'A', 2023);
INSERT INTO motos VALUES
  (1, 1, 'Kawasaki', 'ZX-4RR', 399, 2023, 'morado'),
  (2, 1, 'Vespa', 'Primavera', 125, 2019, 'lila'),
  (3, 2, 'Yamaha', 'MT-07', 689, 2021, 'negro'),
  (4, 3, 'Ducati', 'Monster', 937, 2022, 'rojo'),
  (5, 4, 'Honda', 'CB500F', 471, 2024, 'blanco'),
  (6, 5, 'Honda', 'CB125R', 125, 2025, 'negro'),
  (7, 6, 'Kawasaki', 'Z650', 649, 2020, 'verde'),
  (8, 6, 'Triumph', 'Trident 660', 660, 2023, NULL),
  (9, NULL, 'Suzuki', 'GSX-8S', 776, 2024, 'azul');
INSERT INTO rutas VALUES
  (1, 'Puerto de Navacerrada', 120, 'media'),
  (2, 'Costa Vasca', 210, 'difícil'),
  (3, 'Sierra Nevada', 180, 'difícil'),
  (4, 'Vuelta al embalse', 60, 'fácil'),
  (5, 'Ruta de los pueblos blancos', 150, 'media');
INSERT INTO salidas VALUES
  (1, 1, '2025-04-12'), (1, 3, '2025-04-12'), (1, 5, '2025-04-12'),
  (2, 2, '2025-05-24'), (2, 1, '2025-05-24'),
  (3, 4, '2025-06-21'), (3, 6, '2025-06-21'),
  (4, 5, '2025-07-05'), (4, 1, '2025-07-05'), (4, 3, '2025-07-05'),
  (5, 6, '2025-09-13'), (5, 4, '2025-09-13'),
  (1, 1, '2025-10-04');`,
  },

  // Una sola tabla «de hoja de cálculo», con datos repetidos: para practicar la normalización (Ampliación A3).
  hoja: {
    nombre: 'Hoja de cálculo del club',
    descripcion: 'Cómo apuntaba el club sus salidas antes de tener base de datos: todo en una sola tabla, con datos repetidos.',
    sql: `CREATE TABLE hoja_salidas (
  fecha DATE,
  ruta VARCHAR(60),
  km INT,
  socia VARCHAR(40),
  ciudad VARCHAR(40),
  carnet VARCHAR(3)
);
INSERT INTO hoja_salidas VALUES
  ('2025-04-12', 'Puerto de Navacerrada', 120, 'Lunakiri', 'Madrid', 'A'),
  ('2025-04-12', 'Puerto de Navacerrada', 120, 'Carmen', 'Madrid', 'A'),
  ('2025-04-12', 'Puerto de Navacerrada', 120, 'Iris', 'Madrid', 'A1'),
  ('2025-05-24', 'Costa Vasca', 210, 'Nerea', 'Bilbao', 'A2'),
  ('2025-05-24', 'Costa Vasca', 210, 'Lunakiri', 'Madrid', 'A'),
  ('2025-06-21', 'Sierra Nevada', 180, 'Valeria', 'Granada', 'A2'),
  ('2025-06-21', 'Sierra Nevada', 180, 'Rocío', 'Sevilla', 'A'),
  ('2025-07-05', 'Vuelta al embalse', 60, 'Iris', 'Madrid', 'A1'),
  ('2025-07-05', 'Vuelta al embalse', 60, 'Lunakiri', 'Madrid', 'A'),
  ('2025-07-05', 'Vuelta al embalse', 60, 'Carmen', 'Madrid', 'A'),
  ('2025-09-13', 'Ruta de los pueblos blancos', 150, 'Rocío', 'Sevilla', 'A'),
  ('2025-09-13', 'Ruta de los pueblos blancos', 150, 'Valeria', 'Granada', 'A2'),
  ('2025-10-04', 'Puerto de Navacerrada', 120, 'Lunakiri', 'Madrid', 'A');`,
  },
};

/** Base por defecto (laboratorio y ejemplos sin `pagina`). */
export const BASE_INICIAL = 'tienda';
