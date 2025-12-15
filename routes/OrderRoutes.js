const express = require('express');
const router = express.Router();
const { createOrder, getAllOrders, updateOrder } = require('../controllers/OrderController');

router.post('/', createOrder);

router.get('/', getAllOrders);

router.put('/', updateOrder);

module.exports = router;
