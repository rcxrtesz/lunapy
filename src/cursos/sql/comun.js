// Utilidades del curso de SQL.

/** Actividades: la base de datos que muestran (`pagina`) es también la que usa su validador. */
export const conBase = (acts) => Object.fromEntries(Object.entries(acts).map(([k, a]) => [k, a.pagina && a.spec ? { ...a, spec: { ...a.spec, bd: a.pagina } } : a]));

/** Otros datos para comprobar que una consulta no está «hecha a mano» para los del ejercicio. */
export const OTROS_DATOS = {
  tienda: { label: 'Con otros datos', sql: "INSERT INTO clientes VALUES (11, 'Noa Lara', 'Madrid', 'noa.lara@correo.es', '2025-11-30'), (12, 'Iker Soto', 'Bilbao', NULL, '2025-12-01');\nINSERT INTO productos VALUES (13, 'Webcam HD', 'Electrónica', 42.00, 15), (14, 'Archivador', 'Papelería', 9.50, 0);\nUPDATE productos SET precio = precio + 1 WHERE id IN (3, 6, 10);" },
  biblioteca: { label: 'Con otros datos', sql: "INSERT INTO autores VALUES (9, 'Almudena Grandes', 'España', 1960);\nINSERT INTO libros VALUES (13, 'Los aires difíciles', 9, 2002, 'Novela', 704), (14, 'El ingenioso hidalgo (edición escolar)', 3, 1999, 'Clásico', 320);\nINSERT INTO prestamos VALUES (11, 13, 5, '2025-12-01', NULL);" },
  motos: { label: 'Con otros datos', sql: "INSERT INTO socias VALUES (7, 'Alba', 'Bilbao', 'A2', 2025);\nINSERT INTO motos VALUES (10, 7, 'BMW', 'G 310 R', 313, 2025, 'blanco'), (11, 2, 'Kawasaki', 'Ninja 500', 451, 2025, 'verde');\nINSERT INTO salidas VALUES (2, 7, '2025-11-15');" },
  hoja: { label: 'Con otros datos', sql: "INSERT INTO hoja_salidas VALUES ('2025-11-15', 'Costa Vasca', 210, 'Alba', 'Bilbao', 'A2'), ('2025-11-15', 'Ruta del Cares', 95, 'Nerea', 'Bilbao', 'A2');" },
};
