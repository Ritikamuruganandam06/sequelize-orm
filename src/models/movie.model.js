const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Movie = sequelize.define("Movie", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: DataTypes.STRING,
  year: DataTypes.INTEGER
}, {
  tableName: "movies",
  timestamps: true
});

module.exports = Movie;