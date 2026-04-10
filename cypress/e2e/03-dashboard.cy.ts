/// <reference types="cypress" />

describe('03 — Dashboard de Actividad', () => {
  it('debe navegar al dashboard correctamente', () => {
    cy.visit('/');
    cy.get('.navbar-links a').contains('Dashboard').click();
    cy.url().should('include', '/dashboard');
    cy.get('app-dashboard').should('exist');
  });

  it('debe mostrar el estado vacío cuando no hay clicks registrados', () => {
    cy.visit('/dashboard');
    cy.get('.no-data').should('be.visible');
  });

  it('debe mostrar el total de clicks en el header del dashboard', () => {
    cy.visit('/dashboard');
    cy.get('.total-pill').should('be.visible');
    cy.get('.total-pill strong').should('exist');
  });

  it('debe mostrar estadísticas después de generar actividad', () => {
    // Generar actividad en Home
    cy.visit('/');
    cy.get('.track-btn').eq(0).click();
    cy.get('.track-btn').eq(0).click();
    cy.get('.track-btn').eq(1).click();
    cy.get('.track-btn').eq(2).click();

    // Navegar al dashboard
    cy.get('.navbar-links a').contains('Dashboard').click();

    // Verificar que aparecen las barras del chart
    cy.get('.bar-row').should('have.length.gte', 1);

    // Verificar que aparecen las stat-cards
    cy.get('.stats-cards').should('be.visible');
    cy.get('.stat-card').should('have.length', 3);
  });

  it('debe mostrar el total acumulado correcto en el dashboard', () => {
    cy.visit('/');

    // 5 clicks en distintos botones
    cy.get('.track-btn').eq(0).click();
    cy.get('.track-btn').eq(1).click();
    cy.get('.track-btn').eq(0).click();
    cy.get('.track-btn').eq(2).click();
    cy.get('.track-btn').eq(0).click();

    cy.get('.navbar-links a').contains('Dashboard').click();

    cy.get('.total-pill strong').invoke('text').then((text) => {
      expect(parseInt(text)).to.be.gte(5);
    });
  });

  it('debe tener los elementos del chart con data-track-tag correctos', () => {
    cy.visit('/');
    cy.get('.track-btn').first().click();
    cy.get('.navbar-links a').contains('Dashboard').click();

    cy.get('.bar-row').each(($row) => {
      cy.wrap($row).should('have.attr', 'data-track-tag');
    });
  });
});
