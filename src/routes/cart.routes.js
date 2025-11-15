const express = require('express');
const router = express.Router();
const { addToCart, removeFromCart, increaseCart } = require('../controllers/cart.controller');
const authMiddleware = require('../middlewares/auth'); 

router.post('/add', authMiddleware, addToCart);
router.post('/remove', authMiddleware, removeFromCart);
router.post('/increase', authMiddleware, increaseCart);

module.exports = router;
