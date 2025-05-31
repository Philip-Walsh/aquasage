import '@badeball/cypress-cucumber-preprocessor';
import { Before, After } from '@badeball/cypress-cucumber-preprocessor';

// Custom commands for common operations
Cypress.Commands.add('login', (email: string, password: string) => {
  cy.visit('/login');
  cy.get('[data-testid="email-input"]').type(email);
  cy.get('[data-testid="password-input"]').type(password);
  cy.get('[data-testid="login-button"]').click();
});

Cypress.Commands.add('waitForResponse', (alias: string) => {
  cy.wait(`@${alias}`);
});

// Custom assertions
chai.Assertion.addMethod('containText', function(this: Chai.AssertionStatic, text: string) {
  const obj = this._obj;
  const contains = obj.text().includes(text);
  this.assert(
    contains,
    `expected #{this} to contain text "${text}"`,
    `expected #{this} not to contain text "${text}"`,
    text,
    obj.text()
  );
});

// Global before hook
Before(() => {
  // Intercept API calls
  cy.intercept('POST', '/api/chat').as('chatRequest');
  cy.intercept('GET', '/api/diagrams/*').as('diagramRequest');
});

// Global after hook
After(() => {
  // Clean up any test data
  cy.clearLocalStorage();
  cy.clearCookies();
}); 