const AsyncHandler = require('express-async-handler');
const Cart = require('../model/Cart');
const Product = require('../model/Products');
const Invoice = require('../model/Invoices');
const Tool = require('../model/Tools');
const mongoose = require('mongoose');

exports.createCart = AsyncHandler(async (req, res) => {
  const {
    tool,
    totalPrice, // ✅ GET FROM FRONTEND
    quantity
  } = req.body;

  if(tool) {
    const toolDetails = await Tool.findOne({ _id: tool });
    const calculatedPrice = quantity * toolDetails.price;
    const cart = await Cart.create({ 
      ...req.body, 
      totalPrice: totalPrice || calculatedPrice, // ✅ USE FRONTEND VALUE
      tool: {id: tool, quantity: quantity} 
    });
    res.status(200).json({
      status: 'success',
      message: 'Cart created successfully',
      data: cart,
    });
  } else {
    // ✅ JUST USE THE FRONTEND'S totalPrice
    const cart = await Cart.create({ 
      ...req.body, 
      totalPrice: totalPrice, // ✅ USE WHAT FRONTEND SENDS
      quantity: quantity || 1
    });
    console.log("Cart created:", cart);
    res.status(200).json({
      status: 'success',
      message: 'Cart created successfully',
      data: cart,
    });
  }
});

exports.updateCart = AsyncHandler(async (req, res) => {
  const { tool, cartId, quantity } = req.body;
  let cart = await Cart.findOne({_id: cartId});

  if(tool) {
    const toolIdx = cart.tool?.findIndex(el => el.id == tool);
    if(toolIdx !== -1) {
      cart.tool[toolIdx].quantity = quantity;
      await cart.save();
    } else {
      cart.tool = [...cart.tool, {id: tool, quantity: quantity}];
      await cart.save();
    }

  } else {
    cart = await Cart.findOneAndUpdate({_id: req.body.cartId}, { ...req.body }, {new: true});
  }

  res.status(200).json({
    status: 'success',
    message: 'Cart updated successfully',
    data: cart,
  });
});

exports.deleteToolFromCart = AsyncHandler(async (req, res) => {
  const { cartId, tool } = req.body;
  let cart = await Cart.findOne({_id: cartId});

  if(tool) {
    const tools = cart.tool.filter(el => el.id != tool);
    cart.tool = tools;

    await cart.save();
  }

res.status(200).json({
  status: 'success',
  message: 'Cart tool deleted successfully',
  data: cart,
});
});

exports.getCartDetails = AsyncHandler(async (req, res) => {
  const cart = await Cart.findById(req.params.cartId).populate('tool.id');
  res.status(200).json({
    status: 'success',
    message: 'Cart fetched successfully',
    data: cart,
  });
});

exports.getCartProductDetails = AsyncHandler(async (req, res) => {
  try {
    const cart = await Cart.findById(req.params.cartId).populate('tool.id');
    const cartCopy = JSON.parse(JSON.stringify(cart));
    if(cart.magnification) {
      const prodMagnification = await Product.findOne(
        { 'magnifications': { $elemMatch: { _id: cart.magnification } } },
        { 'magnifications.$': 1 } // Project only the matched magnification
      );
      console.log('prodMagnification', prodMagnification);
      cartCopy.magnification = prodMagnification.magnifications[0];
    }
    if(cart.frameSize) {
      const prodFrameSize = await Product.findOne(
        { 'frameSize': { $elemMatch: { _id: cart.frameSize } } },
        { 'frameSize.$': 1 }
      );
      cartCopy.frameSize = prodFrameSize?.frameSize[0] || null;      
    }
     
    if(cart.color) {
      const prodColor = await Product.findOne(
        { 'colors': { $elemMatch: { _id: cart.color } } },
        { 'colors.$': 1 } // Project only the matched magnification
      );
      cartCopy.color = prodColor.colors[0];
    }
    if (cart.lightSystem && cart.lightSystem.length > 0) {
      const lightSystemIds = cart.lightSystem.map(id => new mongoose.Types.ObjectId(id)); // Convert to ObjectId
    
      const prodLightSystem = await Product.findOne(
        { 'lightSystem._id': { $in: lightSystemIds } },
        {
          lightSystem: {
            $filter: {
              input: '$lightSystem',
              as: 'light',
              cond: { $in: ['$$light._id', lightSystemIds] } // Match only selected IDs
            }
          }
        }
      );
    
      cartCopy.lightSystem = prodLightSystem ? prodLightSystem.lightSystem : [];
    }
    if (cart.lightSystemAccessories && cart.lightSystemAccessories.length > 0) {
      // const accessoriesIds = cart.lightSystemAccessories.map(id => new mongoose.Types.ObjectId(id)); // Convert to ObjectId
      const tools = []; 
      for(let i = 0; i < cart.lightSystemAccessories.length; i++) {
        const tool = await Tool.findOne({ _id: cart.lightSystemAccessories[i] });
        tools.push(tool);
      }

      cartCopy.lightSystemAccessories = tools ? tools : [];
    }
    res.status(200).json({
      status: 'success',
      message: 'Cart fetched successfully',
      data: cartCopy,
    });
  } catch(err) {
    console.log('error', err);
    res.status(500).json({
      status: 'false',
      message: err?.message,
      data: null,
    });
  }
});

exports.updateCartDetails = AsyncHandler(async (req, res) => {
  try {
    const { params, body } = req;
    const { cartId } = params;
    const invocie = await Invoice.findOne({ cart: cartId });
    if(!invocie) {
      return res.status(400).json({
        status: 'false',
        message: 'No Invoice generated against this cart',
        data: null,
      });
    }
    const updatedCart = await Cart.findOneAndUpdate({_id: cartId}, {...body}, {new: true});
    res.status(200).json({
      status: 'success',
      message: 'Cart updated successfully',
      data: updatedCart,
    });
  } catch(err) {
    console.log('error', err);
    res.status(500).json({
      status: 'false',
      message: err?.message,
      data: null,
    });
  }
});