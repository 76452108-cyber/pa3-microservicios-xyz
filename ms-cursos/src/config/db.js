const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5434,
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASSWORD || 'password123',
  database: process.env.DB_NAME || 'cursos_db',
});

const initDB = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS cursos (
      id SERIAL PRIMARY KEY,
      codigo VARCHAR(20) UNIQUE NOT NULL,
      nombre VARCHAR(120) NOT NULL,
      creditos INTEGER NOT NULL,
      docente VARCHAR(120) NOT NULL
    );
  `;
  await pool.query(query);
};

module.exports = { pool, initDB };