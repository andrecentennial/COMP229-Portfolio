import { defineConfig } from 'cypress';
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    video: true,
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: false
  }
});
