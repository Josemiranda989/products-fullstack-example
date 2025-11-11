var express = require('express');
const { list, detail, newProd, deleteProd} = require('../controllers/products.controller');
var router = express.Router();

// Listado de productos
router.get('/', list)
// Detalle de un producto
router.get('/detail/:id', detail)
// Listado de productos
router.post('/create', newProd)
// Listado de productos
router.get('/delete/:id', deleteProd)




module.exports = router;
