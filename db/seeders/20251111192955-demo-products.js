'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Products', [
      {
        name: 'Boquilla de acero endurecido 0.4mm',
        description: 'Boquilla resistente para filamentos abrasivos, compatible con Bambu Lab X1 y P1P',
        price: 3500,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Placa PEI flexible',
        description: 'Superficie de impresión magnética para buena adherencia y fácil remoción',
        price: 8200,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Ventilador de capa 4010',
        description: 'Repuesto original para enfriamiento de capa en impresoras Bambu Lab',
        price: 2900,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Sensor de filamento',
        description: 'Detector de presencia de filamento para evitar impresiones fallidas',
        price: 4500,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Correa GT2 6mm',
        description: 'Correa de transmisión para eje X/Y, compatible con modelos Bambu Lab',
        price: 1200,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Products', null, {});
  }
};