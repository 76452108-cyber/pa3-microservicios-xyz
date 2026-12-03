const cursoService = require('../services/curso.service');

const registrar = async (req, res) => {
  try {
    const { codigo, nombre, creditos, docente } = req.body;
    if (!codigo || !nombre || creditos === undefined || !docente) {
      return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    const nuevo = await cursoService.crearCurso({ codigo, nombre, creditos, docente });
    return res.status(201).json(nuevo);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ mensaje: 'El código del curso ya está registrado' });
    }
    return res.status(500).json({ mensaje: 'Error interno del servidor', error: error.message });
  }
};

const listar = async (req, res) => {
  try {
    const lista = await cursoService.listarCursos();
    return res.status(200).json(lista);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al listar cursos', error: error.message });
  }
};

const consultar = async (req, res) => {
  try {
    const curso = await cursoService.obtenerCursoPorId(req.params.id);
    if (!curso) {
      return res.status(404).json({ mensaje: 'Curso no encontrado' });
    }
    return res.status(200).json(curso);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al consultar curso', error: error.message });
  }
};

const actualizar = async (req, res) => {
  try {
    const { codigo, nombre, creditos, docente } = req.body;
    if (!codigo || !nombre || creditos === undefined || !docente) {
      return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    const actualizado = await cursoService.actualizarCurso(req.params.id, {
      codigo,
      nombre,
      creditos,
      docente,
    });
    if (!actualizado) {
      return res.status(404).json({ mensaje: 'Curso no encontrado' });
    }
    return res.status(200).json(actualizado);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ mensaje: 'El código del curso ya está en uso' });
    }
    return res.status(500).json({ mensaje: 'Error al actualizar curso', error: error.message });
  }
};

const eliminar = async (req, res) => {
  try {
    const eliminado = await cursoService.eliminarCurso(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ mensaje: 'Curso no encontrado' });
    }
    return res.status(200).json({ mensaje: 'Curso eliminado correctamente', curso: eliminado });
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al eliminar curso', error: error.message });
  }
};

module.exports = { registrar, listar, consultar, actualizar, eliminar };