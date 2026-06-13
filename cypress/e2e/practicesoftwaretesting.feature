Feature: Practice Software Testing E2E Scenarios

  Background:
    Given I load the test data fixture
    And I open the base website

  Scenario: TC01 Verify Homepage loads successfully
    Then the homepage should load successfully with 3 verifications

  Scenario: TC02 Verify Search with a valid product name
    When I search for a valid product
    Then I should see matching results

  Scenario: TC03 Verify Search with an invalid product name
    When I search for an invalid product
    Then I should see no results

  Scenario: TC04 Verify Filtering by Hand Tools category
    When I filter by "Hand Tools" category
    Then the "Hand Tools" products should be displayed

  Scenario: TC05 Verify Filtering by Power Tools category
    When I filter by "Power Tools" category
    Then the "Power Tools" products should be displayed

  Scenario: TC06 Verify Product sorting Price High to Low
    When I sort products by "price,desc"
    Then the products should be sorted by "price,desc"

  Scenario: TC07 Verify Product sorting Price Low to High
    When I sort products by "price,asc"
    Then the products should be sorted by "price,asc"

  Scenario: TC08 Verify navigating to Product Details page
    When I click the first product
    Then the product details page should open

  Scenario: TC09 Verify Adding a product to the cart
    When I click the first product
    And I add the product to the cart
    Then the product should be added successfully

  Scenario: TC10 Verify navigating to the Shopping Cart
    When I click the first product
    And I add the product to the cart
    And I go to the cart
    Then the cart page should load successfully

  Scenario: TC11 Verify Valid User Login
    When I login with valid credentials
    Then I should access my account profile

  Scenario: TC12 Verify Invalid User Login
    When I login with invalid credentials
    Then I should see a login error

  Scenario: TC13 Verify Contact Page navigation
    When I navigate to the contact page
    Then the contact page should load successfully

  Scenario: TC14 Verify Contact Form Validation Empty Submit
    When I navigate to the contact page
    And I click submit on an empty contact form
    Then I should see validation errors for required fields

  Scenario: TC15 Verify Successful Contact Form Submission
    When I submit the contact form with valid data
    Then I should see a success message