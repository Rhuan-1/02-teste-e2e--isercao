describe('Practice Test Automation - Login', () => {
  const urlLogin = 'https://practicetestautomation.com/practice-test-login/';
  const urlSuccess = '/logged-in-successfully/';

  beforeEach(() => {
    cy.visit(urlLogin);
    cy.url().should('include', 'practice-test-login');
    cy.get('#username', { timeout: 10000 }).should('be.visible');
    cy.get('#password').should('be.visible');
  });

  it('✅ Login bem-sucedido', () => {
    cy.get('#username').clear().type('student');
    cy.get('#password').clear().type('Password123', { log: false });
    cy.get('#submit').should('be.visible').click();

    cy.location('pathname', { timeout: 10000 }).should('include', urlSuccess);
    cy.contains('Congratulations student. You successfully logged in!').should('be.visible');
    cy.contains('Log out').should('be.visible');

    cy.screenshot('login-successful');
  });

  it('❌ Falha: usuário inválido', () => {
    cy.get('#username').clear().type('wrongUser');
    cy.get('#password').clear().type('Password123', { log: false });
    cy.get('#submit').should('be.visible').click();

    cy.url().should('include', 'practice-test-login');
    cy.contains('Your username is invalid!').should('be.visible');

    cy.screenshot('login-invalid-username');
  });

  it('❌ Falha: senha inválida', () => {
    cy.get('#username').clear().type('student');
    cy.get('#password').clear().type('WrongPassword', { log: false });
    cy.get('#submit').should('be.visible').click();

    cy.url().should('include', 'practice-test-login');
    cy.contains('Your password is invalid!').should('be.visible');

    cy.screenshot('login-invalid-password');
  });
});
