const orderRepository = require("../repository/orderRepository");

const getAllOrders = () => {
  return orderRepository.getOrders();
};

const getOrderById = (id) => {
  return orderRepository.getOrderById(id);
};

const createOrder = (data) => {
  return orderRepository.createOrder(data);
};

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
};
