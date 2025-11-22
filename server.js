require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

// conectar db
connectDB(process.env.MONGODB_URI);

// rutas
app.use('/api/games', require('./routes/games'));
app.use('/api/reviews', require('./routes/reviews'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server escuchando en ${PORT}`));
