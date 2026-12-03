const { pool } = require('../config/db');

const crearEstudiante = async ({ codigo, nombres, apellidos, correo, carrera }) => {
  const query = `
    INSERT INTO estudiantes (codigo, nombres, apellidos, correo, carrera)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
  `;
  const { rows } = await pool.query(query, [codigo, nombres, apellidos, correo, carrera]);
  return rows[0];
};

const listarEstudiantes = async () => {
  const { rows } = await pool.query('SELECT * FROM estudiantes ORDER BY id ASC;');
  return rows;
};

const obtenerEstudiantePorId = async (id) => {
  const { rows } = await pool.query('SELECT * FROM estudiantes WHERE id = $1;', [id]);
  return rows[0];
};

const actualizarEstudiante = async (id, { codigo, nombres, apellidos, correo, carrera }) => {
  const query = `
    UPDATE estudiantes
    SET codigo = $1, nombres = $2, apellidos = $3, correo = $4, carrera = $5
    WHERE id = $6
    RETURNING *;
  `;
  const { rows } = await pool.query(query, [codigo, nombres, apellidos, correo, carrera, id]);
  return rows[0];
};

const eliminarEstudiante = async (id) => {
  const { rows } = await pool.query('DELETE FROM estudiantes WHERE id = $1 RETURNING *;', [id]);
  return rows[0];
};

module.exports = {
  crearEstudiante,
  listarEstudiantes,
  obtenerEstudiantePorId,
  actualizarEstudiante,
  eliminarEstudiante,
};