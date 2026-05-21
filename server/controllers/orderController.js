const Order = require('../models/Order');


// CREATE ORDER

const createOrder = async (req, res) => {

  try {

    const {
      orderItems,
      totalPrice,
    } = req.body;

    const order = await Order.create({
      user: req.user._id,
      orderItems,
      totalPrice,
    });

    res.status(201).json(order);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: 'Server Error',
    });
  }
};


// GET USER ORDERS

const getMyOrders = async (req, res) => {

  try {

    const orders = await Order.find({
      user: req.user._id,
    });

    res.json(orders);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: 'Server Error',
    });
  }
};


module.exports = {
  createOrder,
  getMyOrders,
};