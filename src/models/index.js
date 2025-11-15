const { sequelize } = require('../config/db');

const User = require('./User')(sequelize);
const RefreshToken = require('./refreshToken')(sequelize);
const Product = require('./Product')(sequelize);
const CartItem = require('./CartItem')(sequelize);
const Address = require('./Address')(sequelize);
const ShippingType = require('./ShippingType')(sequelize);


User.hasMany(RefreshToken, { foreignKey: 'userId', onDelete: 'CASCADE' });
RefreshToken.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Address, { foreignKey: 'userId', onDelete: 'CASCADE' });
Address.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(CartItem, { foreignKey: 'userId', onDelete: 'CASCADE' });
CartItem.belongsTo(User, { foreignKey: 'userId' });

Product.hasMany(CartItem, { foreignKey: 'productId', onDelete: 'CASCADE' });
CartItem.belongsTo(Product, { foreignKey: 'productId' });

ShippingType.hasMany(Product, { foreignKey: 'shippingTypeId' });
Product.belongsTo(ShippingType, { foreignKey: 'shippingTypeId' });

module.exports = {
  sequelize,
  User,
  RefreshToken,
  Product,
  CartItem,
  Address,
  ShippingType
};
