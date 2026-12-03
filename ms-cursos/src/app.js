const express = require('express');
const cors = require('cors');
const cursoRoutes = require('./routes/curso.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.status(200).json({ status: 'OK', service: 'ms-cursos' }));
app.use('/api/cursos', cursoRoutes);

module.exports = app;