const express = require('express');
require('dotenv').config()
const app = express();
const commonRoutes = require('./routes');
const PORT = process.env.PORT || 8000;

app.use(express.json());

app.use(commonRoutes);

app.listen(PORT, () => console.log('Server running on port ', PORT));
