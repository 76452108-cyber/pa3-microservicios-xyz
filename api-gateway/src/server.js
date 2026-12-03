const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');
require('dotenv').config();

const app = express();
app.disable('x-powered-by');

const PORT = process.env.PORT || 3000;
const ESTUDIANTES_URL = process.env.MS_ESTUDIANTES_URL || 'http://localhost:3001';
const CURSOS_URL = process.env.MS_CURSOS_URL || 'http://localhost:3002';

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000' }));

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    service: 'api-gateway',
    rutas: {
      estudiantes: `http://localhost:${PORT}/api/estudiantes`,
      cursos: `http://localhost:${PORT}/api/cursos`,
    },
  });
});

app.use(
  '/api/estudiantes',
  createProxyMiddleware({
    target: ESTUDIANTES_URL,
    changeOrigin: true,
    pathRewrite: (path) => `/api/estudiantes${path}`,
  })
);

app.use(
  '/api/cursos',
  createProxyMiddleware({
    target: CURSOS_URL,
    changeOrigin: true,
    pathRewrite: (path) => `/api/cursos${path}`,
  })
);

app.listen(PORT, () => {
  console.log(`API Gateway corriendo en http://localhost:${PORT}`);
});