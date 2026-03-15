'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
await queryInterface.createTable('spacesuits', {
  id: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  color: {
    type: Sequelize.STRING,
    allowNull: false
  },
  oxygenCapacity: {
    type: Sequelize.INTEGER,
    allowNull: false
  },
  astronautId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    unique: true,   // 🔥 THIS makes it one-to-one
    references: {
      model: 'astronauts',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  createdAt: {
    allowNull: false,
    type: Sequelize.DATE
  },
  updatedAt: {
    allowNull: false,
    type: Sequelize.DATE
  }
});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('spacesuits');   
  }
};