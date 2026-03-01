const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Person = sequelize.define("Person", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  }
}, {
  tableName: "people",
  timestamps: true
});

module.exports = Person;