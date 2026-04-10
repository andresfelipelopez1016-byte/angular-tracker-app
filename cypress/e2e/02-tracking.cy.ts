/// <reference types="cypress" />

describe('02 — Sistema de Tracking de Clicks (NgRx)', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('debe actualizar el contador al hacer click en un botón trackeado', () => {
    // Al inicio el total debe ser 0 o el panel de empty state visible
    cy.get('.counter-panel').should('exist');

    // Click en primer botón trackeado
    cy.get('.track-btn').first().click();

    // El contador debe mostrar al menos 1 tag
    cy.get('.tag-card').should('have.length.gte', 1);
  });

  it('debe incrementar el contador de total reactivamente con cada click', () => {
    // Hacer 3 clicks
    cy.get('.track-btn').first().click();
    cy.get('.track-btn').first().click();
    cy.get('.track-btn').first().click();

    // El total debe reflejar al menos 3 clicks
    cy.get('.total-num').invoke('text').then((text) => {
      expect(parseInt(text)).to.be.gte(3);
    });
  });

  it('debe registrar tags distintos al hacer click en botones diferentes', () => {
    cy.get('.track-btn').eq(0).click();
    cy.get('.track-btn').eq(1).click();
    cy.get('.track-btn').eq(2).click();

    // Deben aparecer al menos 2 tag-cards distintas
    cy.get('.tag-card').should('have.length.gte', 2);
  });

  it('debe reiniciar todos los contadores al hacer click en Reset', () => {
    // Primero generar clicks
    cy.get('.track-btn').first().click();
    cy.get('.track-btn').first().click();

    // Luego resetear
    cy.get('.reset-btn').click();

    // El panel debe quedar vacío
    cy.get('.empty-state').should('be.visible');
  });

  it('los elementos con directiva deben tener el atributo data-track-tag', () => {
    cy.get('[data-track-tag]').should('have.length.gte', 5);
  });
});
