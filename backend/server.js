const express = require('express');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 7000;

app.get('/', (req, res) => res.send('Hello World!'));

app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));

// Connect to Database
connectDB();