import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('I am on the chat page', () => {
  cy.visit('/chat');
});

Then('I should see the chat interface', () => {
  cy.get('[data-testid="chat-interface"]').should('be.visible');
});

Then('the page title should be {string}', (title: string) => {
  cy.get('h1').should('contain', title);
});

Then('I should see a description about getting aquaponics help', () => {
  cy.get('p.text-gray-300').should('contain', 'Get instant answers to your aquaponics questions');
});

When('I type {string} in the chat input', (message: string) => {
  cy.get('[data-testid="chat-input"]').type(message);
});

When('I click the send button', () => {
  cy.get('[data-testid="send-button"]').click();
});

Then('I should see my message in the chat', () => {
  cy.get('[data-testid="user-message"]').should('be.visible');
});

Then('I should receive a response from the AI assistant', () => {
  cy.get('[data-testid="assistant-message"]').should('be.visible');
});

When('I click on the diagrams link', () => {
  cy.get('a[href="/diagrams"]').click();
});

Then('I should see the diagrams page', () => {
  cy.url().should('include', '/diagrams');
});

Then('I should see the overview diagram', () => {
  cy.get('[data-testid="overview-diagram"]').should('be.visible');
});

Then('I should see the water flow diagram', () => {
  cy.get('[data-testid="water-flow-diagram"]').should('be.visible');
});

Then('I should see the nutrient cycle diagram', () => {
  cy.get('[data-testid="nutrient-cycle-diagram"]').should('be.visible');
});

Then('I should see the components diagram', () => {
  cy.get('[data-testid="components-diagram"]').should('be.visible');
});

When('I click on the overview diagram', () => {
  cy.get('[data-testid="overview-diagram"]').click();
});

Then('I should see a detailed description of the system', () => {
  cy.get('[data-testid="diagram-description"]').should('be.visible');
});

Then('the AI assistant should be aware of the diagram context', () => {
  cy.get('[data-testid="context-badge"]').should('contain', 'diagram');
}); 