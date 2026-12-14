const express = require('express');
const { products, categories, brands } = require('./Data');

const app = express();

app.get('/', (req, res) => {
    res.send('hello backend');
})

app.get('/products', (req, res) => {
    res.status(200).json({
        status: true,
        _data: products,
        total: products.length
    });
});

app.get('/categories', (req, res) => {
    res.status(200).json({
        status: true,
        _data: categories,
        total: categories.length
    });
});

app.get('/brands', (req, res) => {
    res.status(200).json({
        status: true,
        _data: brands,
        total: brands.length
    })
});

let PORT = 8000;

app.listen(PORT, (req, res) => {
    console.log(`Server Start with http://localhost:${PORT}`);
})