const { defineConfig } = require('cypress');
module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    video: true,
    specPattern: 'cypress/e2e/**/*.cy.js'
  }
});