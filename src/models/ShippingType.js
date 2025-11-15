const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ShippingType = sequelize.define('ShippingType', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    price: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false,
      validate: { min: 0 }
    }
  }, {
    tableName: 'shipping_types',
    timestamps: true
  });

  return ShippingType;
};
