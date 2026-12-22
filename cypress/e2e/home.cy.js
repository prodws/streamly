describe('GUI-01: otwarcie strony głównej', () => {
  it('pokazuje nazwę aplikacji i sekcję Discover', () => {
    cy.visit('/');
    cy.get('header h1').should('have.text', 'Streamly');
    cy.get('#discover-heading').should('have.text', 'Discover');
  });
});

