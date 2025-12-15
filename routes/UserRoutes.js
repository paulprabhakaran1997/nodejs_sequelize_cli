const express = require('express');
const router = express.Router();
const { createUser, getAllUsers, updateUser } = require('../controllers/UserController');

// Now paths are relative to /users
router.post('/', createUser);
router.get('/', getAllUsers);
router.put('/', updateUser);

module.exports = router;
