const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const CartItem = sequelize.define('CartItem', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: { min: 1 }
    },
    purchased: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    purchasedAt: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    tableName: 'cart_items',
    timestamps: true,
    indexes: [
      { fields: ['userId'] },
      { fields: ['productId'] }
    ]
  });

  return CartItem;
};
