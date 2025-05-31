Feature: Chat Interface
  As a user
  I want to interact with the AI Aquaponics Assistant
  So that I can get help with my aquaponics system

  Background:
    Given I am on the chat page

  Scenario: View chat interface
    Then I should see the chat interface
    And the page title should be "AI Aquaponics Assistant"
    And I should see a description about getting aquaponics help

  Scenario: Send a message
    When I type "How do I start an aquaponics system?" in the chat input
    And I click the send button
    Then I should see my message in the chat
    And I should receive a response from the AI assistant

  Scenario: View system diagrams
    When I click on the diagrams link
    Then I should see the diagrams page
    And I should see the overview diagram
    And I should see the water flow diagram
    And I should see the nutrient cycle diagram
    And I should see the components diagram

  Scenario: Interact with system diagram
    When I click on the overview diagram
    Then I should see a detailed description of the system
    And the AI assistant should be aware of the diagram context 