const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");
const SpaceSuit = sequelize.define("SpaceSuit", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  color: DataTypes.STRING,
  oxygenCapacity: DataTypes.INTEGER,
  astronautId: DataTypes.INTEGER
}, {
  tableName: "spacesuits",
  timestamps: true
});
module.exports = SpaceSuit;
