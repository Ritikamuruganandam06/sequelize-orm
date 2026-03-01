'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameTable('users', 'people');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.renameTable('people', 'users');
  }
};