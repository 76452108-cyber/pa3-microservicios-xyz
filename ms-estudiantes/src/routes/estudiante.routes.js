const { Router } = require('express');
const controller = require('../controllers/estudiante.controller');

const router = Router();

router.post('/', controller.registrar);
router.get('/', controller.listar);
router.get('/:id', controller.consultar);
router.put('/:id', controller.actualizar);
router.delete('/:id', controller.eliminar);

module.exports = router;