const express = require('express');
const path = require('path');
require('dotenv').config();
const productRoutes = require('./routes/productRoutes');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'views')));

app.use('/api/products', productRoutes);

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'index.html')));
app.get('/add', (req, res) => res.sendFile(path.join(__dirname, 'views', 'add.html')));
app.get('/edit', (req, res) => res.sendFile(path.join(__dirname, 'views', 'edit.html')));

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});