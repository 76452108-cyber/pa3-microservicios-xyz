const app = require('./app');
const { initDB } = require('./config/db');
require('dotenv').config();

const PORT = process.env.PORT || 3001;

const start = async () => {
  try {
    await initDB();
    app.listen(PORT, () => {
      console.log(`Microservicio de Estudiantes corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar ms-estudiantes:', error);
    process.exit(1);
  }
};

start();