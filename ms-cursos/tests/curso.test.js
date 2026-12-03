const request = require('supertest');
const app = require('../src/app');
const { pool, initDB } = require('../src/config/db');

let cursoId;

beforeAll(async () => {
  await initDB();
});

afterAll(async () => {
  await pool.end();
});

describe('Microservicio de Cursos - API RESTful', () => {
  test('POST /api/cursos - Debe registrar un nuevo curso (201)', async () => {
    const res = await request(app).post('/api/cursos').send({
      codigo: 'CUR-TEST-101',
      nombre: 'Desarrollo de Aplicaciones Web',
      creditos: 4,
      docente: 'Ing. Christian Vega',
    });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.codigo).toBe('CUR-TEST-101');
    cursoId = res.body.id;
  });

  test('POST /api/cursos - Debe fallar si faltan campos obligatorios (400)', async () => {
    const res = await request(app).post('/api/cursos').send({
      codigo: 'CUR-INCOMPLETO',
    });

    expect(res.statusCode).toBe(400);
  });

  test('GET /api/cursos - Debe listar los cursos (200)', async () => {
    const res = await request(app).get('/api/cursos');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('GET /api/cursos/:id - Debe consultar un curso por ID (200)', async () => {
    const res = await request(app).get(`/api/cursos/${cursoId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(cursoId);
    expect(res.body.nombre).toBe('Desarrollo de Aplicaciones Web');
  });

  test('PUT /api/cursos/:id - Debe actualizar un curso (200)', async () => {
    const res = await request(app).put(`/api/cursos/${cursoId}`).send({
      codigo: 'CUR-TEST-101',
      nombre: 'Arquitectura de Microservicios',
      creditos: 5,
      docente: 'Ing. Christian Vega',
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.nombre).toBe('Arquitectura de Microservicios');
    expect(res.body.creditos).toBe(5);
  });

  test('DELETE /api/cursos/:id - Debe eliminar el curso (200)', async () => {
    const res = await request(app).delete(`/api/cursos/${cursoId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.curso.id).toBe(cursoId);
  });

  test('GET /api/cursos/:id - Debe devolver 404 si el curso no existe', async () => {
    const res = await request(app).get(`/api/cursos/${cursoId}`);

    expect(res.statusCode).toBe(404);
  });
});