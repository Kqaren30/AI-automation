describe('Login', () => {
  it('debería iniciar sesión con credenciales válidas', () => {
    cy.visit('/login');
    cy.get('[data-cy=login-email]').type('test@nutriapp.com');
    cy.get('[data-cy=login-password]').type('nutriapp123');
    cy.get('[data-cy=login-submit]').click();
    cy.url().should('include', '/dishes');
  });

  it('debería mostrar error con credenciales inválidas', () => {
    cy.visit('/login');
    cy.get('[data-cy=login-email]').type('usuario@falso.com');
    cy.get('[data-cy=login-password]').type('incorrecta');
    cy.get('[data-cy=login-submit]').click();
    cy.get('[data-cy=login-error]').should('be.visible');
  });

  it('debería navegar al registro', () => {
    cy.visit('/login');
    cy.get('[data-cy=login-register-link]').click();
    cy.url().should('include', '/register');
  });
});
