@core @regression @e2e
Feature: Transfer Funds - Core Business Tests
  As a banking customer
  I want to transfer funds between my accounts
  So that I can manage my money effectively

  Background:
    Given I am logged into my ParaBank account
    And I am on the transfer funds page

  @core @critical
  Scenario: [BANK_TRN_001] Transfer funds between own accounts successfully
    When I select a from account
    And I select a to account
    And I enter a valid transfer amount
    And I click the transfer button
    Then I should see a transfer success message
    And the success message should contain a transaction ID

  @core @regression
  Scenario: [BANK_TRN_002] Transfer with invalid amount shows error
    When I select a from account
    And I select a to account
    And I enter an invalid amount
    And I click the transfer button
    Then I should see an error message
    And the error message should indicate invalid amount

  @core @regression
  Scenario: [BANK_TRN_003] Transfer exceeding account balance shows error
    When I select a from account
    And I select a to account
    And I enter an amount greater than the account balance
    And I click the transfer button
    Then I should see an error message
    And the error message should indicate insufficient funds

  @regression
  Scenario: [BANK_TRN_004] Transfer page displays all required fields
    Then I should see the from account dropdown
    And I should see the to account dropdown
    And I should see the transfer amount input
    And I should see the transfer button

  @core @regression
  Scenario: [BANK_TRN_005] Transfer with zero amount shows error
    When I select a from account
    And I select a to account
    And I enter zero as the transfer amount
    And I click the transfer button
    Then I should see an error message

  @regression
  Scenario: [BANK_TRN_006] Transfer with negative amount shows error
    When I select a from account
    And I select a to account
    And I enter a negative amount
    And I click the transfer button
    Then I should see an error message

  @core @regression
  Scenario: [BANK_TRN_007] Transfer page displays account dropdown options
    Then the from account dropdown should be populated with accounts
    And the to account dropdown should be populated with accounts
    And the from account dropdown and to account dropdown should have matching accounts
