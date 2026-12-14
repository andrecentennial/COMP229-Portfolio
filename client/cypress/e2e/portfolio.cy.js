describe('portfolio navigation', () => {
  it('opens projects from the home page', () => {
    cy.visit('/');
    cy.contains('Learning by building things');
    cy.contains('Explore my work').click();
    cy.url().should('include', '/projects');
    cy.contains('Gym Staff Scheduling System');
  });
});