import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('I am on the settings page', () => {
  cy.visit('/settings');
});

Then('I should see the location settings section', () => {
  cy.get('[data-testid="location-settings"]').should('be.visible');
});

Then('I should see a form with latitude and longitude inputs', () => {
  cy.get('[data-testid="latitude-input"]').should('be.visible');
  cy.get('[data-testid="longitude-input"]').should('be.visible');
});

Then('I should see a save button', () => {
  cy.get('[data-testid="save-location"]').should('be.visible');
});

When('I enter latitude {string}', (latitude: string) => {
  cy.get('[data-testid="latitude-input"]').clear().type(latitude);
});

When('I enter longitude {string}', (longitude: string) => {
  cy.get('[data-testid="longitude-input"]').clear().type(longitude);
});

When('I click the save button', () => {
  cy.get('[data-testid="save-location"]').click();
});

Then('I should see a success message', () => {
  cy.get('[data-testid="success-message"]').should('be.visible');
});

Then('my location should be saved', () => {
  cy.waitForResponse('saveLocation');
  cy.get('[data-testid="current-location"]').should('contain', '37.7749, -122.4194');
});

Then('I should see an error message', () => {
  cy.get('[data-testid="error-message"]').should('be.visible');
});

Then('the form should not be submitted', () => {
  cy.get('@saveLocation.all').should('have.length', 0);
});

Given('my location is set to {string}', (coordinates: string) => {
  cy.window().then((win) => {
    win.localStorage.setItem('userLocation', coordinates);
  });
});

When('I ask about local weather conditions', () => {
  cy.get('[data-testid="chat-input"]').type('What are the current weather conditions for my location?');
  cy.get('[data-testid="send-button"]').click();
});

Then('I should receive location-specific advice', () => {
  cy.waitForResponse('chatRequest');
  cy.get('[data-testid="assistant-message"]').should('be.visible');
});

Then('the advice should be relevant to my climate zone', () => {
  cy.get('[data-testid="assistant-message"]').should('contain', 'San Francisco');
}); 