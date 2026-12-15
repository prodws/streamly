Feature: Movie Rankings

  Background:
    Given the ranking catalog contains movies with different ranking values

  Scenario: Open the Rankings page
    When I open the Streamly Rankings page
    Then I see the ranking tabs in this order:
      | Popular    |
      | Latest     |
      | Top Rated  |
      | Most Voted |
    And the "Popular" ranking is selected

  Scenario: Rank movies by popularity
    When I open the Streamly Rankings page
    Then the movies are shown in this order:
      | Beta  |
      | Gamma |
      | Alpha |

  Scenario: Rank movies by release date
    When I open the Streamly Rankings page
    And I select the "Latest" ranking
    Then the movies are shown in this order:
      | Gamma |
      | Alpha |
      | Beta  |

  Scenario: Rank movies by average rating
    When I open the Streamly Rankings page
    And I select the "Top Rated" ranking
    Then the movies are shown in this order:
      | Gamma |
      | Alpha |
      | Beta  |

  Scenario: Rank movies by vote count
    When I open the Streamly Rankings page
    And I select the "Most Voted" ranking
    Then the movies are shown in this order:
      | Beta  |
      | Gamma |
      | Alpha |

  Scenario: Reset pagination after switching rankings
    Given the ranking catalog contains 21 movies
    When I open the Streamly Rankings page
    And I click "Next"
    And I select the "Latest" ranking
    Then the "Latest" ranking is selected
    And I see ranking page 1 of 2
    And I see 20 movie cards

  Scenario: Navigate between ranking pages
    Given the ranking catalog contains 21 movies
    When I open the Streamly Rankings page
    And I click "Next"
    Then I see ranking page 2 of 2
    And I see 1 movie card
    And the "Next" button is disabled
    When I click "Previous"
    Then I see ranking page 1 of 2
    And I see 20 movie cards
    And the "Previous" button is disabled
