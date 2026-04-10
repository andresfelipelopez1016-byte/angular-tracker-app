// Comandos personalizados de Cypress
// Ejemplo de uso: cy.clickTracked('[data-track-tag="btn-cart"]')
Cypress.Commands.add('clickTracked' as any, (selector: string) => {
  cy.get(selector).click();
});
