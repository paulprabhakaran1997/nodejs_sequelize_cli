const express = require('express');
const router = express.Router();

const userRoutes = require('./UserRoutes');
const orderRoutes = require('./OrderRoutes');

router.use('/users', userRoutes);
router.use('/orders', orderRoutes);

module.exports = router;
