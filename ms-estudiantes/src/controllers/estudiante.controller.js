const estudianteService = require('../services/estudiante.service');

const registrar = async (req, res) => {
  try {
    const { codigo, nombres, apellidos, correo, carrera } = req.body;
    if (!codigo || !nombres || !apellidos || !correo || !carrera) {
      return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    const nuevo = await estudianteService.crearEstudiante({ codigo, nombres, apellidos, correo, carrera });
    return res.status(201).json(nuevo);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ mensaje: 'El código o correo ya está registrado' });
    }
    return res.status(500).json({ mensaje: 'Error interno del servidor', error: error.message });
  }
};

const listar = async (req, res) => {
  try {
    const lista = await estudianteService.listarEstudiantes();
    return res.status(200).json(lista);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al listar estudiantes', error: error.message });
  }
};

const consultar = async (req, res) => {
  try {
    const estudiante = await estudianteService.obtenerEstudiantePorId(req.params.id);
    if (!estudiante) {
      return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
    }
    return res.status(200).json(estudiante);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al consultar estudiante', error: error.message });
  }
};

const actualizar = async (req, res) => {
  try {
    const { codigo, nombres, apellidos, correo, carrera } = req.body;
    if (!codigo || !nombres || !apellidos || !correo || !carrera) {
      return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    const actualizado = await estudianteService.actualizarEstudiante(req.params.id, {
      codigo,
      nombres,
      apellidos,
      correo,
      carrera,
    });
    if (!actualizado) {
      return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
    }
    return res.status(200).json(actualizado);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ mensaje: 'El código o correo ya está en uso' });
    }
    return res.status(500).json({ mensaje: 'Error al actualizar estudiante', error: error.message });
  }
};

const eliminar = async (req, res) => {
  try {
    const eliminado = await estudianteService.eliminarEstudiante(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
    }
    return res.status(200).json({ mensaje: 'Estudiante eliminado correctamente', estudiante: eliminado });
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al eliminar estudiante', error: error.message });
  }
};

module.exports = { registrar, listar, consultar, actualizar, eliminar };