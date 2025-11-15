const fs = require("fs");
const path = require("path");

const productPath = path.join(__dirname, "../../db/products.json");

const getProducts = () => {
  const data = fs.readFileSync(productPath, "utf-8");
  return JSON.parse(data);
};

const getProductById = (id) => {
  const products = getProducts();
  return products.find((p) => p.id === id);
};

const createProduct = (data) => {
  const products = getProducts();
  products.push(data);
  fs.writeFileSync(productPath, JSON.stringify(products, null, 2));
  return data;
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
};
