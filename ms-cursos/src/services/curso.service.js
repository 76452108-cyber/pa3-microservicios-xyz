const { pool } = require('../config/db');

const crearCurso = async ({ codigo, nombre, creditos, docente }) => {
  const query = `
    INSERT INTO cursos (codigo, nombre, creditos, docente)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;
  const { rows } = await pool.query(query, [codigo, nombre, creditos, docente]);
  return rows[0];
};

const listarCursos = async () => {
  const { rows } = await pool.query('SELECT * FROM cursos ORDER BY id ASC;');
  return rows;
};

const obtenerCursoPorId = async (id) => {
  const { rows } = await pool.query('SELECT * FROM cursos WHERE id = $1;', [id]);
  return rows[0];
};

const actualizarCurso = async (id, { codigo, nombre, creditos, docente }) => {
  const query = `
    UPDATE cursos
    SET codigo = $1, nombre = $2, creditos = $3, docente = $4
    WHERE id = $5
    RETURNING *;
  `;
  const { rows } = await pool.query(query, [codigo, nombre, creditos, docente, id]);
  return rows[0];
};

const eliminarCurso = async (id) => {
  const { rows } = await pool.query('DELETE FROM cursos WHERE id = $1 RETURNING *;', [id]);
  return rows[0];
};

module.exports = {
  crearCurso,
  listarCursos,
  obtenerCursoPorId,
  actualizarCurso,
  eliminarCurso,
};