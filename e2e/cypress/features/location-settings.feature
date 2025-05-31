Feature: Location Settings
  As a user
  I want to set my location
  So that I can get location-specific aquaponics advice

  Background:
    Given I am on the settings page

  Scenario: View location settings
    Then I should see the location settings section
    And I should see a form with latitude and longitude inputs
    And I should see a save button

  Scenario: Set location coordinates
    When I enter latitude "37.7749"
    And I enter longitude "-122.4194"
    And I click the save button
    Then I should see a success message
    And my location should be saved

  Scenario: Validate location coordinates
    When I enter latitude "91"
    And I enter longitude "181"
    And I click the save button
    Then I should see an error message
    And the form should not be submitted

  Scenario: Get location-specific advice
    Given my location is set to "37.7749, -122.4194"
    When I ask about local weather conditions
    Then I should receive location-specific advice
    And the advice should be relevant to my climate zone 