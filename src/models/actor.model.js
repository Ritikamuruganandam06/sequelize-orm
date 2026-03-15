const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Actor = sequelize.define("Actor", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: DataTypes.STRING,
  nationality: DataTypes.STRING
}, {
  tableName: "actors",
  timestamps: true
});

module.exports = Actor;