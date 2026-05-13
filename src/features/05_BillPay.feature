@core @regression @e2e
Feature: Bill Pay - Core Business Tests
  As a banking customer
  I want to pay bills using my bank account
  So that I can manage my expenses conveniently

  Background:
    Given I am logged into my ParaBank account
    And I am on the bill pay page

  @core @critical
  Scenario: [BANK_BP_001] Pay bill with valid payee and payment details
    When I enter valid payee information
    And I enter valid payment details
    And I click the send payment button
    Then I should see a payment success message
    And the success message should contain a confirmation number

  @core @regression
  Scenario: [BANK_BP_002] Bill pay with missing payee name shows error
    When I enter payment details without payee name
    And I click the send payment button
    Then I should see an error message
    And the error message should indicate missing payee name

  @core @regression
  Scenario: [BANK_BP_003] Bill pay with invalid amount shows error
    When I enter valid payee information
    And I enter an invalid amount
    And I click the send payment button
    Then I should see an error message
    And the error message should indicate invalid amount

  @regression
  Scenario: [BANK_BP_004] Bill pay page displays all required fields
    Then I should see the payee name input
    And I should see the payee address input
    And I should see the payee city input
    And I should see the payee state input
    And I should see the payee zip code input
    And I should see the account number input
    And I should see the from account dropdown
    And I should see the payment amount input
    And I should see the send payment button

  @core @regression
  Scenario: [BANK_BP_005] Bill pay with account number mismatch shows error
    When I enter valid payee information
    And I enter mismatched account numbers
    And I click the send payment button
    Then I should see an error message
    And the error message should indicate account number mismatch

  @regression
  Scenario: [BANK_BP_006] Bill pay with zero amount shows error
    When I enter valid payee information
    And I enter zero as the payment amount
    And I click the send payment button
    Then I should see an error message

  @core @regression
  Scenario: [BANK_BP_007] Bill pay with amount exceeding account balance shows error
    When I enter valid payee information
    And I enter a payment amount greater than available balance
    And I click the send payment button
    Then I should see an error message
    And the error message should indicate insufficient funds
