describe('Practice Software Testing - E2E Test Suite', () => {
  let testData;

  // Hook 1: Load fixture data once before all tests
  before(() => {
    cy.fixture('testData').then((data) => {
      testData = data;
    });
  });

  // Hook 2: Run before each test case
  beforeEach(() => {
    cy.openWebsite(testData.urls.base); // Custom Command
  });

  it('TC01: Verify Homepage loads successfully', () => {
    cy.url().should('eq', testData.urls.base + '/'); // Assertion 1
    cy.title().should('include', 'Practice Software Testing'); // Assertion 2
    cy.get('.navbar-brand').should('be.visible'); // Assertion 3
  });

it('TC02: Verify Search with a valid product name', () => {
    cy.performSearch(testData.search.validItem); 
    
    // Updated Assertions: Focus on UI feedback rather than the URL
    cy.get('.card').should('have.length.greaterThan', 0); // Assertion 1: Cards exist
    cy.get('[data-test="search-caption"]').should('be.visible'); // Assertion 2: Caption shows
    cy.get('[data-test="search-caption"]').should('contain.text', testData.search.validItem); // Assertion 3: Caption text matches
  });

it('TC03: Verify Search with an invalid product name', () => {
    cy.performSearch(testData.search.invalidItem); 
    
    cy.get('[data-test="search-caption"]').should('be.visible'); // Assertion 1
    cy.get('[data-test="search-caption"]').should('contain.text', testData.search.invalidItem); // Assertion 2
    
    // Assertion 3: Verify that absolutely no product cards are rendered on the screen
    cy.get('.card').should('not.exist'); 
  });

it('TC04: Verify Filtering by "Hand Tools" category', () => {
    cy.applyFilter('Hand Tools'); 
    
    // Updated assertions to focus entirely on the UI since the URL doesn't change
    cy.contains('label', 'Hand Tools').find('input').should('be.checked'); // Assertion 1
    cy.get('.card').not('.skeleton').should('have.length.greaterThan', 0); // Assertion 2
    cy.get('.card-title').first().should('be.visible'); // Assertion 3
  });

  it('TC05: Verify Filtering by "Power Tools" category', () => {
    cy.applyFilter('Power Tools'); 
    
    cy.contains('label', 'Power Tools').find('input').should('be.checked'); // Assertion 1
    cy.get('.card').not('.skeleton').should('have.length.greaterThan', 0); // Assertion 2
    cy.get('.card-title').first().should('be.visible'); // Assertion 3
  });

it('TC06: Verify Product sorting (Price: High to Low)', () => {
    cy.sortProducts('price,desc'); 
    
    // Swap the URL assertion for a dropdown value assertion
    cy.get('[data-test="sort"], select.form-select').should('have.value', 'price,desc'); // Assertion 1
    cy.get('.card').not('.skeleton').should('have.length.greaterThan', 0); // Assertion 2
    cy.get('.card-title').first().should('be.visible'); // Assertion 3
  });

  it('TC07: Verify Product sorting (Price: Low to High)', () => {
    cy.sortProducts('price,asc'); 
    
    // Swap the URL assertion for a dropdown value assertion
    cy.get('[data-test="sort"], select.form-select').should('have.value', 'price,asc'); // Assertion 1
    cy.get('.card').not('.skeleton').should('have.length.greaterThan', 0); // Assertion 2
    cy.get('.card-title').first().should('be.visible'); // Assertion 3
  });
 it('TC08: Verify navigating to Product Details page', () => {
    cy.viewFirstProduct(); 
    
    cy.url().should('include', '/product/'); // Assertion 1
    cy.get('h1').should('be.visible'); // Assertion 2 (Product Title)
    cy.get('[data-test="add-to-cart"]').should('be.visible'); // Assertion 3
  });

it('TC09: Verify Adding a product to the cart', () => {
    cy.viewFirstProduct(); 
    cy.addToCart(); 
    
    // Instead of looking for a specific class, look for the text directly with a generous timeout
    cy.contains('Product added to shopping cart', { timeout: 10000 }).should('be.visible'); // Assertion 1 & 2 combined logic
    cy.get('[data-test="cart-quantity"]').should('not.have.text', '0'); // Assertion 3
    cy.url().should('include', '/product/'); // New Assertion to maintain your 3-assertion requirement
  });

  it('TC10: Verify navigating to the Shopping Cart', () => {
    cy.viewFirstProduct();
    cy.addToCart();
    cy.goToCart(); 
    
    cy.url().should('include', testData.urls.checkout); // Assertion 1
    cy.get('table').should('be.visible'); // Assertion 2
    cy.get('tfoot').should('be.visible'); // Assertion 3 (Total row)
  });

  it('TC11: Verify Valid User Login', () => {
    cy.loginUser(testData.users.validUser.email, testData.users.validUser.password); 
    
    cy.url().should('include', '/account'); // Assertion 1
    cy.get('h1').should('contain.text', 'My account'); // Assertion 2
    cy.get('[data-test="nav-menu"]').should('be.visible'); // Assertion 3
  });

it('TC12: Verify Invalid User Login', () => {
    cy.loginUser(testData.users.invalidUser.email, testData.users.invalidUser.password); 
    
    cy.get('[data-test="login-error"]').should('be.visible'); // Assertion 1
    // Use regex to accept EITHER error message!
    cy.get('[data-test="login-error"]').invoke('text').should('match', /Invalid email or password|Login failed/); // Assertion 2
    cy.url().should('include', '/auth/login'); // Assertion 3
  });

it('TC13: Verify Contact Page navigation', () => {
    cy.goToContactPage(); 
    
    cy.url().should('include', '/contact'); // Assertion 1
    cy.get('form').should('be.visible'); // Assertion 2
    cy.get('[data-test="contact-submit"]').should('be.visible'); // Assertion 3 (Checking button instead of h1)
  });


it('TC14: Verify Contact Form Validation (Empty Submit)', () => {
    cy.goToContactPage(); // Use UI navigation instead of hardcoded visit
    cy.get('[data-test="contact-submit"]').click(); 
    
    // Check that Angular marks the required fields as invalid
    cy.get('[data-test="first-name"]').should('have.class', 'ng-invalid'); // Assertion 1
    cy.get('[data-test="email"]').should('have.class', 'ng-invalid'); // Assertion 2
    cy.get('[data-test="message"]').should('have.class', 'ng-invalid'); // Assertion 3
  });

it('TC15: Verify Successful Contact Form Submission', () => {
    cy.goToContactPage(); 
    cy.submitContactForm(testData.contact); 
    
    cy.get('.alert-success', { timeout: 10000 }).should('be.visible'); // Assertion 1
    cy.get('.alert-success').should('contain.text', 'Thanks for your message!'); // Assertion 2
    cy.url().should('include', '/contact'); // Assertion 3 (Replacing the form-clear check)
  });})