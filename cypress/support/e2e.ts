// cypress/support/e2e.ts
// Soporte global para los tests E2E

Cypress.on('uncaught:exception', (err) => {
  // Ignorar errores de Mapbox (token inválido en test) para no romper los tests
  if (err.message.includes('mapbox') || err.message.includes('Mapbox')) {
    return false;
  }
  return true;
});
