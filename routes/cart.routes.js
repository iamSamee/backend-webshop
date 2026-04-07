const express = require('express');
const { createCart, updateCart, getCartDetails, deleteToolFromCart, getCartProductDetails, updateCartDetails } = require('../controller/cart.controller');

const cartRouter = express.Router();

cartRouter.post('/create', createCart);
cartRouter.put('/update', updateCart);
cartRouter.put('/update/:cartId', updateCartDetails);
cartRouter.put('/deletetool', deleteToolFromCart);
cartRouter.get('/details/:cartId', getCartProductDetails);
cartRouter.get('/:cartId', getCartDetails);

module.exports = cartRouter;