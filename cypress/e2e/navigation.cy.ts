describe('Navegación y Routing', () => {

  it('CT-06: debe navegar al Dashboard desde la navbar', () => {
    cy.visit('/');
    cy.get('a[routerLink="/dashboard"], a[href="/dashboard"]').click();
    cy.url().should('include', '/dashboard');
    cy.get('app-dashboard').should('exist');
    cy.get('.dash-header h1').should('contain.text', 'Dashboard');
  });

  it('CT-07: el Dashboard debe mostrar los datos acumulados en Home', () => {
    cy.visit('/');
    cy.get('[data-track-tag="btn-cart"]').click();
    cy.get('[data-track-tag="btn-cart"]').click();
    cy.get('[data-track-tag="btn-search"]').click();

    cy.get('a[routerLink="/dashboard"], a[href="/dashboard"]').click();
    cy.url().should('include', '/dashboard');

    cy.get('.total-pill strong').should('contain.text', '3');
    cy.get('.bar-row').should('have.length', 2);
  });

  it('CT-08: debe volver a Home desde el Dashboard', () => {
    cy.visit('/dashboard');
    cy.get('a[routerLink="/"], a[href="/"]').click();
    cy.url().should('not.include', '/dashboard');
    cy.get('app-home').should('exist');
  });

});
