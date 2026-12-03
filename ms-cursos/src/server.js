const app = require('./app');
const { initDB } = require('./config/db');
require('dotenv').config();

const PORT = process.env.PORT || 3002;

const start = async () => {
  try {
    await initDB();
    app.listen(PORT, () => {
      console.log(`Microservicio de Cursos corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar ms-cursos:', error);
    process.exit(1);
  }
};

start();