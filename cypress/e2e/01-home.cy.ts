/// <reference types="cypress" />

describe('01 — Página de Inicio', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('debe mostrar el título principal de la aplicación', () => {
    cy.get('.hero h1').should('be.visible');
    cy.get('.hero h1').contains('ClickTracker');
  });

  it('debe mostrar la navbar con los enlaces de navegación', () => {
    cy.get('app-navbar').should('exist');
    cy.get('.navbar-links a').should('have.length.gte', 2);
    cy.get('.navbar-links a').first().contains('Inicio');
  });

  it('debe mostrar el panel de mapa interactivo', () => {
    cy.get('app-map').should('exist');
    cy.get('.map-wrapper').should('be.visible');
    cy.get('.map-header h3').contains('Mapa');
  });

  it('debe mostrar el panel de contador de tracking', () => {
    cy.get('app-counter').should('exist');
    cy.get('.counter-panel').should('be.visible');
    cy.get('.panel-header h2').contains('Tracking');
  });

  it('debe mostrar los botones de prueba con directiva de tracking', () => {
    cy.get('.track-btn').should('have.length.gte', 3);
    cy.get('.track-btn').each(($btn) => {
      cy.wrap($btn).should('have.attr', 'data-track-tag');
    });
  });
});
