const express = require('express');

const router = express.Router();

const {
  getProducts,
  createProduct,
} = require('../controllers/productController');


// GET PRODUCTS

router.get('/', getProducts);


// CREATE PRODUCT

router.post('/', createProduct);


module.exports = router;