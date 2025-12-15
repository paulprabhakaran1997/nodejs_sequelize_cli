const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/authMiddleware');

const userRoutes = require('./UserRoutes');
const orderRoutes = require('./OrderRoutes');
const authRoutes = require('./AuthRoutes');

router.use('/auth', authRoutes);


router.use(verifyToken);

router.use('/users', userRoutes);
router.use('/orders', orderRoutes);

module.exports = router;
