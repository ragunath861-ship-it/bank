@ui @regression @e2e
Feature: User Registration - UI Suite Tests
  As a new banking customer
  I want to register for a ParaBank account
  So that I can create my own username and password

  Background:
    Given I am on the ParaBank registration page

  @ui @regression
  Scenario: [BANK_REG_001] Register new user with valid data
    When I fill in all required registration fields with valid data
    And I click the register button
    Then I should see a registration success message
    And the success message should contain "Your account was created successfully"

  @ui @regression
  Scenario: [BANK_REG_002] Registration with missing required fields
    When I fill in only the first name
    And I click the register button
    Then I should see an error message
    And the error message should indicate missing required fields

  @ui @regression
  Scenario: [BANK_REG_003] Registration with invalid email format
    When I fill in registration fields with an invalid email
    And I click the register button
    Then I should see an error message
    And the error message should contain "invalid email"

  @ui @regression
  Scenario: [BANK_REG_004] Registration page displays all required fields
    Then I should see the first name input field
    And I should see the last name input field
    And I should see the address input field
    And I should see the city input field
    And I should see the state input field
    And I should see the zip code input field
    And I should see the phone number input field
    And I should see the ssn input field
    And I should see the username input field
    And I should see the password input field

  @ui @regression
  Scenario: [BANK_REG_005] Password confirmation mismatch shows error
    When I fill in registration fields with mismatched passwords
    And I click the register button
    Then I should see an error message
    And the error message should contain "password"

  @ui @regression
  Scenario: [BANK_REG_006] Duplicate username shows error
    When I fill in registration fields with an already existing username
    And I click the register button
    Then I should see an error message
    And the error message should contain "already exists"
