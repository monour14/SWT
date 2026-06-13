import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage";
import AuthPage from "../../pages/AuthPage";
import ContactPage from "../../pages/ContactPage";

let testData;

Given("I load the test data fixture", () => {
  cy.fixture("testData").then((data) => {
    testData = data;
  });
});

Given("I open the base website", () => {
  cy.openWebsite("https://practicesoftwaretesting.com"); // Custom Command
});

// --- TC01 ---
Then("the homepage should load successfully with 3 verifications", () => {
  cy.url().should("eq", testData.urls.base + "/");
  cy.title().should("include", "Practice Software Testing");
  cy.get(".navbar-brand").should("be.visible");
});

// --- TC02 ---
When("I search for a valid product", () => {
  HomePage.searchFor(testData.search.validItem);
});
Then("I should see matching results", () => {
  HomePage.productCards.should("have.length.greaterThan", 0);
  HomePage.searchCaption.should("be.visible");
  HomePage.searchCaption.should("contain.text", testData.search.validItem);
});

// --- TC03 ---
When("I search for an invalid product", () => {
  HomePage.searchFor(testData.search.invalidItem);
});
Then("I should see no results", () => {
  HomePage.searchCaption.should("be.visible");
  HomePage.searchCaption.should("contain.text", testData.search.invalidItem);
  cy.get(".card").should("not.exist"); 
});

// --- TC04 & TC05 ---
When("I filter by {string} category", (category) => {
  HomePage.filterByCategory(category);
});
Then("the {string} products should be displayed", (category) => {
  cy.contains("label", category).find("input").should("be.checked");
  HomePage.productCards.should("have.length.greaterThan", 0);
  cy.get(".card-title").first().should("be.visible");
});

// --- TC06 & TC07 ---
When("I sort products by {string}", (sortOption) => {
  HomePage.sortBy(sortOption);
});
Then("the products should be sorted by {string}", (sortOption) => {
  HomePage.sortDropdown.should("have.value", sortOption);
  HomePage.productCards.should("have.length.greaterThan", 0);
  cy.get(".card-title").first().should("be.visible");
});

// --- TC08 ---
When("I click the first product", () => {
  HomePage.clickFirstProduct();
});
Then("the product details page should open", () => {
  cy.url().should("include", "/product/");
  cy.get("h1").should("be.visible");
  cy.get('[data-test="add-to-cart"]').should("be.visible");
});

// --- TC09 ---
When("I add the product to the cart", () => {
  cy.addToCart(); // Custom Command
});
Then("the product should be added successfully", () => {
  cy.contains("Product added to shopping cart", { timeout: 10000 }).should("be.visible");
  cy.get('[data-test="cart-quantity"]').should("not.have.text", "0");
  cy.url().should("include", "/product/");
});

// --- TC10 ---
When("I go to the cart", () => {
  cy.goToCart(); // Custom Command
});
Then("the cart page should load successfully", () => {
  cy.url().should("include", testData.urls.checkout);
  cy.get("table").should("be.visible");
  cy.get("tfoot").should("be.visible");
});

// --- TC11 ---
When("I login with valid credentials", () => {
  AuthPage.loginAs(testData.users.validUser.email, testData.users.validUser.password);
});
Then("I should access my account profile", () => {
  cy.url().should("include", "/account");
  AuthPage.accountHeader.should("contain.text", "My account");
  cy.get('[data-test="nav-menu"]').should("be.visible");
});

// --- TC12 ---
When("I login with invalid credentials", () => {
  AuthPage.loginAs(testData.users.invalidUser.email, testData.users.invalidUser.password);
});
Then("I should see a login error", () => {
  AuthPage.loginError.should("be.visible");
  AuthPage.loginError.invoke("text").should("match", /Invalid email or password|Login failed/);
  cy.url().should("include", "/auth/login");
});

// --- TC13 ---
When("I navigate to the contact page", () => {
  ContactPage.navContact.click();
});
Then("the contact page should load successfully", () => {
  cy.url().should("include", "/contact");
  cy.get("form").should("be.visible");
  ContactPage.submitBtn.should("be.visible");
});
// --- TC14 ---
When("I click submit on an empty contact form", () => {
  // Simulate a user touching the strictly required fields to trigger validation
  ContactPage.email.type('a').clear().blur();
  ContactPage.message.type('a').clear().blur();
  
  ContactPage.submitBtn.click();
});

Then("I should see validation errors for required fields", () => {
  // Assertion 1 & 2: Check that the required fields turned invalid
  ContactPage.email.should("have.class", "ng-invalid");
  ContactPage.message.should("have.class", "ng-invalid");
  
  // Assertion 3: Verify the form was blocked and did not submit
  ContactPage.successAlert.should("not.exist"); 
});
// --- TC15 ---
When("I submit the contact form with valid data", () => {
  ContactPage.submitForm(testData.contact);
});
Then("I should see a success message", () => {
  ContactPage.successAlert.should("be.visible");
  ContactPage.successAlert.should("contain.text", "Thanks for your message!");
  cy.url().should("include", "/contact");
});