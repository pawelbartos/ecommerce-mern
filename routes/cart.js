const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Product = require('../models/Product');

// Get cart
router.get('/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate('cart.product');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add to cart
router.post('/:userId', async (req, res) => {
  try {
    const { productId, unit, quantity } = req.body;
    const user = await User.findById(req.params.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    const unitData = product.units.find(u => u.unit === unit);
    if (!unitData) {
      return res.status(400).json({ message: 'Invalid unit' });
    }
    
    const existingItemIndex = user.cart.findIndex(
      item => item.product.toString() === productId && item.unit === unit
    );
    
    if (existingItemIndex > -1) {
      user.cart[existingItemIndex].quantity += quantity || 1;
    } else {
      user.cart.push({
        product: productId,
        unit,
        quantity: quantity || 1,
        price: unitData.price
      });
    }
    
    await user.save();
    const updatedUser = await User.findById(req.params.userId).populate('cart.product');
    res.json(updatedUser.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update cart item
router.put('/:userId/:itemId', async (req, res) => {
  try {
    const { quantity } = req.body;
    const user = await User.findById(req.params.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const item = user.cart.id(req.params.itemId);
    if (!item) {
      return res.status(404).json({ message: 'Cart item not found' });
    }
    
    item.quantity = quantity;
    await user.save();
    
    const updatedUser = await User.findById(req.params.userId).populate('cart.product');
    res.json(updatedUser.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Remove from cart
router.delete('/:userId/:itemId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    user.cart.id(req.params.itemId).remove();
    await user.save();
    
    const updatedUser = await User.findById(req.params.userId).populate('cart.product');
    res.json(updatedUser.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Clear cart
router.delete('/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    user.cart = [];
    await user.save();
    
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

