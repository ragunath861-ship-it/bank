@core @regression @e2e
Feature: Dashboard Functionality - Core Business Tests
  As a logged-in banking customer
  I want to see my accounts and balance information
  So that I can manage my finances

  Background:
    Given I am logged into my ParaBank account

  @core @critical
  Scenario: [BANK_DASH_001] Dashboard displays correct user welcome message
    Then I should see the dashboard page
    And the welcome message should contain my username

  @core @regression
  Scenario: [BANK_DASH_002] Dashboard displays all user accounts
    Then I should see the accounts table
    And the accounts table should display at least one account
    And each account should show account ID, type, balance, and options

  @core @regression
  Scenario: [BANK_DASH_003] Dashboard shows correct account balances
    When I view my account information on the dashboard
    Then the account balances should be displayed
    And the balances should be positive numbers
    And the balances should be properly formatted as currency

  @core @regression
  Scenario: [BANK_DASH_004] Dashboard navigation links are visible
    Then I should see the transfer funds link
    And I should see the bill pay link
    And I should see the account activity link
    And I should see the request loan link

  @regression
  Scenario: [BANK_DASH_005] User can access transfer funds from dashboard
    When I click on the transfer funds link
    Then I should be redirected to the transfer funds page

  @regression
  Scenario: [BANK_DASH_006] User can access bill pay from dashboard
    When I click on the bill pay link
    Then I should be redirected to the bill pay page

  @core @regression
  Scenario: [BANK_DASH_007] Dashboard displays account options
    Then I should see the account activity link for the first account
    And I should see the open new account link
    And I should see the request loan link
