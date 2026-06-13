class ContactPage {
  get navContact() { return cy.get('[data-test="nav-contact"]'); }
  get firstName() { return cy.get('[data-test="first-name"]'); }
  get lastName() { return cy.get('[data-test="last-name"]'); }
  get email() { return cy.get('[data-test="email"]'); }
  get subject() { return cy.get('[data-test="subject"]'); }
  get message() { return cy.get('[data-test="message"]'); }
  get submitBtn() { return cy.get('[data-test="contact-submit"]'); }
  get successAlert() { return cy.get('.alert-success'); }

  submitForm(data) {
    this.navContact.click();
    this.firstName.type(data.firstName);
    this.lastName.type(data.lastName);
    this.email.type(data.email);
    this.subject.select(data.subject);
    this.message.type(data.message);
    this.submitBtn.click();
  }
}
export default new ContactPage();