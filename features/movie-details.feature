Feature: Movie Details

  Background:
    Given the catalog contains the movie "Avatar"

  Scenario: Open movie details from the home page
    When I open the Streamly home page
    And I select the movie "Avatar"
    Then I see the movie title "Avatar"

  Scenario: Show the poster and synopsis
    When I open the details page of the movie "Avatar"
    Then I see the movie poster
    And I see the synopsis "A marine is sent to the moon Pandora."

  Scenario: Show the release date and genres
    When I open the details page of the movie "Avatar"
    Then I see the release date "2009-12-10"
    And I see the genres "Action, Adventure"

  Scenario: Show the rating
    When I open the details page of the movie "Avatar"
    Then I see the rating "7.2/10"

  Scenario: Show the trailer placeholder
    When I open the details page of the movie "Avatar"
    Then I see the trailer placeholder

  Scenario: Show a message for a movie that does not exist
    When I open the details page of a movie that does not exist
    Then I see the details message "Movie not found."
