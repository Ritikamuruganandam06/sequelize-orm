const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Order = sequelize.define("Order", {
  ord_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  cus_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  ord_date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  payment: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: "orders",
  timestamps: false   // IMPORTANT (your table has no createdAt/updatedAt)
});

module.exports = Order;