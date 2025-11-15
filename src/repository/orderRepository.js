const fs = require("fs");
const path = require("path");

const orderPath = path.join(__dirname, "../../db/orders.json");

const getOrders = () => {
  const data = fs.readFileSync(orderPath, "utf-8");
  return JSON.parse(data);
};

const getOrderById = (id) => {
  const orders = getOrders();
  return orders.find((o) => o.id === id);
};

const createOrder = (data) => {
  const orders = getOrders();
  orders.push(data);
  fs.writeFileSync(orderPath, JSON.stringify(orders, null, 2));
  return data;
};

module.exports = {
  getOrders,
  getOrderById,
  createOrder,
};
