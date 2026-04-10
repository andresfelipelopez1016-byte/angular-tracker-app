describe('Página Home — Tracking de clicks', () => {

  beforeEach(() => {
    cy.visit('/');
  });

  it('CT-01: debe cargar la página de inicio correctamente', () => {
    cy.get('app-navbar').should('exist');
    cy.get('app-counter').should('exist');
    cy.get('.hero h1').should('contain.text', 'ClickTracker');
    cy.get('.action-buttons').should('be.visible');
  });

  it('CT-02: debe registrar clicks en botones con tracking tags y actualizar el contador', () => {
    // Verificar que el panel de tracking está vacío al inicio
    cy.get('.empty-state').should('be.visible');

    // Hacer click en el botón de carrito
    cy.get('[data-track-tag="btn-cart"]').click();

    // El contador debe aparecer con valor 1
    cy.get('.tag-card').should('have.length.at.least', 1);
    cy.get('.tag-label').should('contain.text', 'btn-cart');
    cy.get('.tag-count').should('contain.text', '1');
  });

  it('CT-03: debe incrementar el contador al hacer múltiples clicks en el mismo tag', () => {
    cy.get('[data-track-tag="btn-favorite"]').click();
    cy.get('[data-track-tag="btn-favorite"]').click();
    cy.get('[data-track-tag="btn-favorite"]').click();

    cy.get('.tag-card').within(() => {
      cy.get('.tag-label').should('contain.text', 'btn-favorite');
      cy.get('.tag-count').should('contain.text', '3');
    });

    cy.get('.total-badge .total-num').should('contain.text', '3');
  });

  it('CT-04: debe registrar distintos tags de forma independiente', () => {
    cy.get('[data-track-tag="btn-cart"]').click();
    cy.get('[data-track-tag="btn-search"]').click();
    cy.get('[data-track-tag="btn-orders"]').click();
    cy.get('[data-track-tag="btn-cart"]').click();

    cy.get('.tag-card').should('have.length', 3);
    cy.get('.total-badge .total-num').should('contain.text', '4');
  });

  it('CT-05: debe resetear todos los contadores al hacer click en el botón de reinicio', () => {
    cy.get('[data-track-tag="btn-notification"]').click();
    cy.get('[data-track-tag="btn-favorite"]').click();
    cy.get('.tag-card').should('have.length.at.least', 1);

    cy.get('.reset-btn').click();

    cy.get('.empty-state').should('be.visible');
    cy.get('.total-badge .total-num').should('contain.text', '0');
  });

});
