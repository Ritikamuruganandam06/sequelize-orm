const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");
const Astronaut = sequelize.define("Astronaut", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: DataTypes.STRING,
  mission: DataTypes.STRING
}, {
  tableName: "astronauts",
  timestamps: true
});
module.exports = Astronaut;