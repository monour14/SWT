Cypress.Commands.add('openWebsite', (url) => {
  // failOnStatusCode: false tells Cypress not to fail the test if the dummy server crashes
  cy.visit(url, { failOnStatusCode: false });
});

Cypress.Commands.add('performSearch', (term) => {
  // Adding {enter} ensures the frontend framework registers the text
  cy.get('[data-test="search-query"]').clear().type(`${term}{enter}`);
  cy.get('[data-test="search-submit"]').click();
});

Cypress.Commands.add('applyFilter', (filterName) => {
  // Added a 10-second timeout so Cypress waits for the backend API to render the sidebar
  cy.contains('label', filterName, { timeout: 10000 })
    .find('input[type="checkbox"]')
    .check({ force: true });
});

Cypress.Commands.add('sortProducts', (sortOption) => {
  // 1. Wait for the real products to load (meaning the page is fully rendered)
  cy.get('.card').not('.skeleton', { timeout: 10000 }).should('have.length.greaterThan', 0);
  
  // 2. Find the sort dropdown and select the option
  // We use a combined selector to catch it by data-test OR by its default Bootstrap class
  cy.get('[data-test="sort"], select.form-select', { timeout: 10000 })
    .first()
    .select(sortOption, { force: true });
});

Cypress.Commands.add('viewFirstProduct', () => {
  cy.get('.card').not('.skeleton').should('have.length.greaterThan', 0); 
  cy.get('.card').not('.skeleton').first().should('be.visible').click();
});

Cypress.Commands.add('addToCart', () => {
  cy.get('[data-test="add-to-cart"]').click();
});

Cypress.Commands.add('goToCart', () => {
  cy.get('[data-test="nav-cart"]').click();
});

Cypress.Commands.add('loginUser', (email, password) => {
  cy.get('[data-test="nav-sign-in"]').click(); 
  // Added .clear() and a typing delay to prevent the API from locking the account
  cy.get('[data-test="email"]').should('be.visible').clear().type(email, { delay: 50 });
  cy.get('[data-test="password"]').clear().type(password, { delay: 50 });
  cy.get('[data-test="login-submit"]').should('be.enabled').click();
});

Cypress.Commands.add('goToContactPage', () => {
  cy.get('[data-test="nav-contact"]').click();
});

Cypress.Commands.add('submitContactForm', (contactData) => {
  cy.get('[data-test="first-name"]').type(contactData.firstName);
  cy.get('[data-test="last-name"]').type(contactData.lastName);
  cy.get('[data-test="email"]').type(contactData.email);
  cy.get('[data-test="subject"]').select(contactData.subject);
  cy.get('[data-test="message"]').type(contactData.message);
  cy.get('[data-test="contact-submit"]').click();
});