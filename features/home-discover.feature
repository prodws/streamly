Feature: Home and Discover

  Rule: Discover has movies
    Background:
      Given the Discover catalog contains 21 movies
      When I open the Streamly home page

    Scenario: Open Discover from the home page
      Then I see the Discover heading
      And the "Previous" button is disabled

    Scenario: Show 20 movie cards on the first page
      Then I see 20 movie cards
      And each movie card has a poster or a placeholder

    Scenario: Go to the next page
      And I click "Next"
      Then I see 1 movie card
      And the "Next" button is disabled

    Scenario: Return to the previous page
      And I click "Next"
      And I click "Previous"
      Then I see 20 movie cards
      And the "Previous" button is disabled

  Rule: Discover has no movies
    Scenario: Show an empty catalog
      Given the Discover catalog contains 0 movies
      When I open the Streamly home page
      Then I see the empty catalog message
      And I see 0 movie cards
