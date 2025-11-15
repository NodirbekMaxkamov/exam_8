const { CartItem, Product } = require('../models');

exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user.id;

    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    let cartItem = await CartItem.findOne({ where: { userId, productId, purchased: false } });
    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      cartItem = await CartItem.create({ userId, productId, quantity });
    }

    res.status(201).json(cartItem);
  } catch (err) {
    next(err);
  }
};

exports.removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.body;
    const userId = req.user.id;

    const cartItem = await CartItem.findOne({ where: { userId, productId, purchased: false } });
    if (!cartItem) return res.status(404).json({ message: 'Cart item not found' });

    await cartItem.destroy();
    res.status(200).json({ message: 'Item removed from cart' });
  } catch (err) {
    next(err);
  }
};

exports.increaseCart = async (req, res, next) => {
  try {
    const { productId, amount } = req.body;
    const userId = req.user.id;

    const cartItem = await CartItem.findOne({ where: { userId, productId, purchased: false } });
    if (!cartItem) return res.status(404).json({ message: 'Cart item not found' });

    cartItem.quantity += amount;
    await cartItem.save();
    res.status(200).json(cartItem);
  } catch (err) {
    next(err);
  }
};
