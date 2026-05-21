const Product = require('../models/Product');


// GET PRODUCTS

const getProducts = async (req, res) => {

  try {

    const products = await Product.find();

    res.json(products);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: 'Server Error',
    });
  }
};


// CREATE PRODUCT

const createProduct = async (req, res) => {

  try {

    const {
      name,
      price,
      image,
      description,
    } = req.body;

    const product = await Product.create({
      name,
      price,
      image,
      description,
    });

    res.status(201).json(product);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: 'Server Error',
    });
  }
};


module.exports = {
  getProducts,
  createProduct,
};