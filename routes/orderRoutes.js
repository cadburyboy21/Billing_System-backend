const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.post('/', orderController.createOrder);
router.get('/sales-report', orderController.getSalesReport);
router.get('/:id/qr', orderController.getOrderQR);

module.exports = router;



