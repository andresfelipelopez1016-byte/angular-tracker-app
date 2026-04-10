describe('Mapa Interactivo - Markers y Popover', () => {

  beforeEach(() => {
    cy.visit('/');
  });

  it('debe renderizar el componente del mapa', () => {
    cy.get('app-map').should('exist');
    cy.get('.map-wrapper').should('be.visible');
    cy.get('.map-header h3').should('contain', 'Mapa');
  });

  it('debe mostrar los marcadores en el mapa', () => {
    cy.get('.fallback-marker').should('have.length.greaterThan', 0);
  });

  it('debe mostrar un popover al hacer click en un marker', () => {
    cy.get('.fallback-marker').first().click();
    cy.get('.popover-box').should('be.visible');
    cy.get('.popover-title').should('not.be.empty');
    cy.get('.popover-desc').should('not.be.empty');
  });

  it('debe cerrar el popover al hacer click en el botón cerrar', () => {
    cy.get('.fallback-marker').first().click();
    cy.get('.popover-box').should('be.visible');
    cy.get('.popover-close').click();
    cy.get('.popover-box').should('not.exist');
  });

  it('debe registrar el click del marker en el tracker', () => {
    cy.get('.fallback-marker').first().click();
    cy.get('.tag-card').should('have.length.greaterThan', 0);
  });
});
