/// <reference types="cypress" />
/// <reference types="@badeball/cypress-cucumber-preprocessor" />

declare global {
  namespace Cypress {
    interface Chainable {
      login(email: string, password: string): Chainable<void>;
      waitForResponse(alias: string): Chainable<void>;
    }
  }

  namespace Chai {
    interface Assertion {
      containText(text: string): Assertion;
    }
  }
}

export {}; 