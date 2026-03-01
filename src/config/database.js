require("dotenv").config();
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "learningdb",     
  "user1",          
  "User@2026",      
  {
    host: "localhost",  
    port: 5432,
    dialect: "postgres",
    logging: false,
  }
);

async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully!");
  } catch (error) {
    console.error("Unable to connect:", error.message);
  }
}

module.exports = { sequelize, connectDB };