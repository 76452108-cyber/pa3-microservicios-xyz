const express = require('express');
const cors = require('cors');
const estudianteRoutes = require('./routes/estudiante.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.status(200).json({ status: 'OK', service: 'ms-estudiantes' }));
app.use('/api/estudiantes', estudianteRoutes);

module.exports = app;