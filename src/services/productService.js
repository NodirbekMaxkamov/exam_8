const productRepository = require("../repository/productRepository");

const getAllProducts = () => {
  return productRepository.getProducts();
};

const getProductById = (id) => {
  return productRepository.getProductById(id);
};

const createProduct = (data) => {
  return productRepository.createProduct(data);
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
};
