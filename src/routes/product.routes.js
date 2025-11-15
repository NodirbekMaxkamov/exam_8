const express = require('express');
const router = express.Router();
const { getProducts } = require('../controllers/product.controller');
const authMiddleware = require('../middlewares/auth');

router.get('/', authMiddleware, getProducts);

module.exports = router;
