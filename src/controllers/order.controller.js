const { CartItem } = require('../models');

exports.createOrder = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const cartItems = await CartItem.findAll({
      where: { userId, purchased: false }
    });

    if (!cartItems.length) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    for (let item of cartItems) {
      item.purchased = true;
      item.purchasedAt = new Date();
      await item.save();
    }

    res.status(201).json({ message: 'Order created', items: cartItems });
  } catch (err) {
    next(err);
  }
};
