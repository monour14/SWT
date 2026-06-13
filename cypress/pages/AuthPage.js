class AuthPage {
  get navSignIn() { return cy.get('[data-test="nav-sign-in"]'); }
  get emailInput() { return cy.get('[data-test="email"]'); }
  get passwordInput() { return cy.get('[data-test="password"]'); }
  get loginSubmit() { return cy.get('[data-test="login-submit"]'); }
  get loginError() { return cy.get('[data-test="login-error"]'); }
  get accountHeader() { return cy.get('h1'); }

  loginAs(email, password) {
    this.navSignIn.click();
    this.emailInput.should('be.visible').clear().type(email, { delay: 50 });
    this.passwordInput.clear().type(password, { delay: 50 });
    this.loginSubmit.should('be.enabled').click();
  }
}
export default new AuthPage();