@smoke @regression @e2e
Feature: Login Functionality - Smoke Tests
  As a banking customer
  I want to login to ParaBank with my credentials
  So that I can access my account

  Background:
    Given I am on the ParaBank login page

  @smoke @critical
  Scenario: [BANK_LOGIN_001] Valid user login successfully
    When I enter valid username and password
    And I click the login button
    Then I should see the dashboard page
    And the welcome message should contain my username

  @smoke @regression
  Scenario: [BANK_LOGIN_002] Invalid username shows error
    When I enter an invalid username and valid password
    And I click the login button
    Then I should see an error message
    And the error message should contain "username"

  @smoke @regression
  Scenario: [BANK_LOGIN_003] Invalid password shows error
    When I enter a valid username and invalid password
    And I click the login button
    Then I should see an error message
    And the error message should contain "password"

  @smoke @regression
  Scenario: [BANK_LOGIN_004] Empty credentials shows error
    When I click the login button without entering credentials
    Then I should see an error message

  @regression
  Scenario: [BANK_LOGIN_005] Logout successfully
    When I enter valid username and password
    And I click the login button
    And I should see the dashboard page
    When I click the logout button
    Then I should be redirected to the login page

  @smoke @regression
  Scenario: [BANK_LOGIN_006] Login page elements are visible
    Then I should see the username input field
    And I should see the password input field
    And I should see the login button
    And I should see the forgot login link
    And I should see the register link
