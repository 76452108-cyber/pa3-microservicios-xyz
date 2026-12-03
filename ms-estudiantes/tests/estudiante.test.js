const request = require('supertest');
const app = require('../src/app');
const { pool, initDB } = require('../src/config/db');

let estudianteId;

beforeAll(async () => {
  await initDB();
});

afterAll(async () => {
  await pool.end();
});

describe('Microservicio de Estudiantes - API RESTful', () => {
  test('POST /api/estudiantes - Debe registrar un nuevo estudiante (201)', async () => {
    const res = await request(app).post('/api/estudiantes').send({
      codigo: 'EST-TEST-001',
      nombres: 'Diego',
      apellidos: 'Zegarra',
      correo: 'diego.test@xyz.edu.pe',
      carrera: 'Ingeniería de Sistemas',
    });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.codigo).toBe('EST-TEST-001');
    estudianteId = res.body.id;
  });

  test('POST /api/estudiantes - Debe fallar si faltan campos obligatorios (400)', async () => {
    const res = await request(app).post('/api/estudiantes').send({
      codigo: 'EST-INCOMPLETO',
    });

    expect(res.statusCode).toBe(400);
  });

  test('GET /api/estudiantes - Debe listar los estudiantes (200)', async () => {
    const res = await request(app).get('/api/estudiantes');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('GET /api/estudiantes/:id - Debe consultar un estudiante por ID (200)', async () => {
    const res = await request(app).get(`/api/estudiantes/${estudianteId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(estudianteId);
    expect(res.body.nombres).toBe('Diego');
  });

  test('PUT /api/estudiantes/:id - Debe actualizar un estudiante (200)', async () => {
    const res = await request(app).put(`/api/estudiantes/${estudianteId}`).send({
      codigo: 'EST-TEST-001',
      nombres: 'Diego Alonso',
      apellidos: 'Zegarra',
      correo: 'diego.test@xyz.edu.pe',
      carrera: 'Ingeniería de Software',
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.nombres).toBe('Diego Alonso');
    expect(res.body.carrera).toBe('Ingeniería de Software');
  });

  test('DELETE /api/estudiantes/:id - Debe eliminar el estudiante (200)', async () => {
    const res = await request(app).delete(`/api/estudiantes/${estudianteId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.estudiante.id).toBe(estudianteId);
  });

  test('GET /api/estudiantes/:id - Debe devolver 404 si el estudiante no existe', async () => {
    const res = await request(app).get(`/api/estudiantes/${estudianteId}`);

    expect(res.statusCode).toBe(404);
  });
});