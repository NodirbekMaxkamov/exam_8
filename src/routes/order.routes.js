const express = require('express');
const router = express.Router();
const { createOrder } = require('../controllers/order.controller');
const authMiddleware = require('../middlewares/auth');

router.post('/', authMiddleware, createOrder);

module.exports = router;
