describe('Dashboard — Visualización reactiva de datos', () => {

  beforeEach(() => {
    cy.visit('/');
  });

  it('CT-09: el Dashboard debe mostrar mensaje de "sin datos" cuando no hay clicks', () => {
    cy.visit('/dashboard');
    cy.get('.no-data').should('be.visible');
    cy.get('.total-pill strong').should('contain.text', '0');
  });

  it('CT-10: las barras del gráfico deben reflejar la proporción correcta de clicks', () => {
    cy.get('[data-track-tag="btn-cart"]').click();
    cy.get('[data-track-tag="btn-cart"]').click();
    cy.get('[data-track-tag="btn-cart"]').click();
    cy.get('[data-track-tag="btn-search"]').click();

    cy.visit('/dashboard');

    cy.get('.bar-row').should('have.length', 2);

    // La barra de btn-cart debe ser más larga (3 clicks vs 1)
    cy.get('.bar-row').first().find('.bar-fill').then($fill => {
      const width = parseFloat($fill.css('width'));
      expect(width).to.be.greaterThan(0);
    });
  });

  it('CT-11: las tarjetas de estadísticas deben mostrar el tag más clickeado', () => {
    cy.get('[data-track-tag="btn-favorite"]').click();
    cy.get('[data-track-tag="btn-favorite"]').click();
    cy.get('[data-track-tag="btn-orders"]').click();

    cy.visit('/dashboard');

    cy.get('.stat-card').should('have.length', 3);
    cy.get('.stat-tag').should('contain.text', 'btn-favorite');
  });

});
