Feature: Search and filter movies
  As a movie fan
  I want to search movies by title and filter them by genre and release year
  So that I can quickly find a movie I want to watch

  Background:
    Given the search catalog contains these movies:
      | title               | genres                  | year |
      | The Matrix          | Action, Science Fiction | 1999 |
      | The Matrix Reloaded | Action, Science Fiction | 2003 |
      | Titanic             | Drama, Romance          | 1997 |
      | The Notebook        | Drama, Romance          | 2004 |
      | Toy Story           | Animation, Comedy       | 1995 |
      | Finding Nemo        | Animation, Comedy       | 2003 |

  Scenario: Search movies by title
    When I open the Streamly search page
    And I enter "Matrix" in the title field
    And I start the search
    Then the search status is "2 movies found"
    And the search results show these movies:
      | The Matrix          |
      | The Matrix Reloaded |

  Scenario: Show a message when no movies match
    When I open the Streamly search page
    And I enter "Avatar" in the title field
    And I start the search
    Then the search status is "No movies match your search."
    And I see 0 movie cards

  Scenario: Filter movies by genre
    When I open the Streamly search page
    And I choose the genre "Drama"
    And I start the search
    Then the search results show these movies:
      | Titanic      |
      | The Notebook |

  Scenario: Filter movies by release year
    When I open the Streamly search page
    And I choose the release year "2003"
    And I start the search
    Then the search results show these movies:
      | The Matrix Reloaded |
      | Finding Nemo        |

  Scenario: Apply several filters at the same time
    When I open the Streamly search page
    And I choose the genre "Animation"
    And I choose the release year "2003"
    And I start the search
    Then the search status is "1 movie found"
    And the search results show these movies:
      | Finding Nemo |
