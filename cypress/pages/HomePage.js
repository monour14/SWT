class HomePage {
  // Added explicit timeouts to elements that depend on slow backend API calls
  get searchInput() { return cy.get('[data-test="search-query"]'); }
  get searchSubmit() { return cy.get('[data-test="search-submit"]'); }
  get productCards() { return cy.get('.card', { timeout: 10000 }).not('.skeleton'); } 
  get sortDropdown() { return cy.get('[data-test="sort"], select.form-select', { timeout: 10000 }); }
  get searchCaption() { return cy.get('[data-test="search-caption"]'); }

  searchFor(term) {
    this.searchInput.clear().type(`${term}{enter}`);
    this.searchSubmit.click();
  }

  filterByCategory(categoryName) {
    cy.contains('label', categoryName, { timeout: 10000 })
      .find('input[type="checkbox"]')
      .check({ force: true });
  }

  sortBy(option) {
    this.productCards.should('have.length.greaterThan', 0);
    this.sortDropdown.first().select(option, { force: true });
  }

  clickFirstProduct() {
    this.productCards.first().should('be.visible').click();
  }
}
export default new HomePage();