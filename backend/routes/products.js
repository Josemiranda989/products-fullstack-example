var express = require('express');
const { list, detail, newProd, deleteProd, last} = require('../controllers/products.controller');
var router = express.Router();

// Listado de productos
router.get('/', list)
// Ultimo producto
router.get('/last', last)
// Detalle de un producto
router.get('/detail/:id', detail)
// Nuevo producto
router.post('/create', newProd)
// Eliminar producto
router.delete('/delete/:id', deleteProd)




module.exports = router;
