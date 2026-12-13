# Streamly — Part 1: Web Application Development Using BDD

**Deadline: 16.12.2026**

## 1. Overview

Streamly is a web application inspired by streaming platforms, designed to help users discover and explore movies.

The application includes four main features:

1. **Movie Catalog & Discover:** Browse movies in the order they appear in the dataset.
2. **Search & Filtering:** Search by movie title, genre, and release year.
3. **Movie Details:** View a movie's poster, synopsis, release date, genres, and rating.
4. **Rankings:** Explore movies by popularity, release date, average rating, and number of votes on a dedicated page.

The goal of Part 1 is to design, develop, and test the application using **Behavior-Driven Development (BDD)**. Expected behavior will be defined through Gherkin scenarios, implemented, and verified using automated tests.

## 2. Technology Stack

| Component          | Technology                      |
| ------------------ | ------------------------------- |
| Frontend           | HTML, CSS, JavaScript           |
| Backend            | Node.js, Express                |
| Data               | TMDB 5000 Movies dataset (JSON) |
| BDD                | Cucumber.js                     |
| Browser automation | Selenium WebDriver              |
| Browser            | Google Chrome                   |
| Version control    | Git and GitHub                  |

## 3. Features and Responsibilities

Each team member is responsible for one feature. The following scenarios represent the minimum suggested scope. Each member must implement at least five scenarios and may add more.

| Member    | Feature                  | Suggested scenarios                                                                                                                                                      |
| --------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Person 1  | **Home Page & Discover** | Display the Home page; display movies with posters and titles in dataset order; navigate to the next page; navigate to the previous page; handle an empty movie catalog. |
| Person 2  | **Search & Filtering**   | Search by title; display a message when no movies match; filter by genre; filter by release year; apply multiple filters simultaneously.                                 |
| Person 3  | **Movie Details**        | Open movie details; display the poster and synopsis; display release date and genres; display rating; display a trailer/video placeholder.                               |
| Person 4  | **Rankings Page**        | Display the Popular, Latest, Top Rated, and Most Voted tabs. Test each ranking and switching between tabs.                                                               |
| **Total** | **4 features**           | **20 suggested scenarios**                                                                                                                                               |

### Member Responsibilities

Each member must:

1. Write at least five Gherkin scenarios in English.
2. Implement the assigned functionality and corresponding Cucumber step definitions.
3. Automate and run the scenarios using Cucumber and Selenium WebDriver.
4. Ensure all assigned tests pass.

**Member-Specific Responsibilities:**

- **Person 1:** Implement the Home page, shared movie grid, and basic pagination.
- **Person 2:** Implement the Search page and filtering using the shared movie grid.
- **Person 3:** Implement the Movie Details page.
- **Person 4** implements the separate Rankings page and its four tabs using the shared movie grid.

### Navigation

- The main navigation is `Home | Sear ch | Rankings`.
- Home shows Discover in dataset order.
- The Rankings page has four tabs in this order, `Popular | Latest | Top Rated | Most Voted`.

### Shared Movie Display

- Grid: 5 columns × 4 rows.
- 20 movies per page.
- Each movie card displays a poster and title.
- The same reusable movie grid is used on Home, Search, and Rankings.
- Basic pagination with Previous and Next buttons.
- No infinite scrolling.

### UI Design Reference

The wireframes show the proposed layouts for Home, Search, and Rankings.

![Home page wireframe](design-reference/home-design-reference.png)

![Search page wireframe](design-reference/search-design-reference.png)

![Rankings page wireframe](design-reference/rankings-design-reference.png)

### Dataset

Use the **TMDB 5000 Movies dataset in JSON format**. The following fields support the application features:

| Dataset field  | Purpose                                      |
| -------------- | -------------------------------------------- |
| `id`           | TMDB movie ID used to look up movie details  |
| `title`        | Movie titles and search                      |
| `poster_path`  | Movie posters                                |
| `genres`       | Genre filtering and movie details            |
| `release_date` | Release year filtering and Latest collection |
| `vote_average` | Ratings and Top Rated collection             |
| `vote_count`   | Most Voted collection                        |
| `popularity`   | Popular collection                           |
| `overview`     | Movie synopsis                               |

#### Movie display order

- **Discover:** Show movies in the order they appear in `data/movies.json`, with 20 movies per page.
- **Popular:** Sort by `popularity`, highest first.
- **Latest:** Sort by `release_date`, newest first.
- **Top Rated:** Sort by `vote_average`, highest first.
- **Most Voted:** Sort by `vote_count`, highest first.

### Simplification Guidelines

To keep implementation manageable:

- Use basic HTML and CSS without complex animations.
- Read movie data directly from the JSON dataset.
- Use simple JavaScript functions for filtering and sorting.
- Reuse the shared movie grid instead of creating separate versions.
- Use basic Previous and Next pagination.
- Keep error handling and page layouts simple.

## 4. Initial Project Setup

Person 1 is responsible for preparing the initial project structure and shared development environment.

Tasks:

- Initializing the Node.js project.
- Installing and configuring dependencies.
- Setting up Express.
- Configuring Cucumber.js and Selenium WebDriver.
- Configuring Google Chrome for browser automation.
- Creating the initial folder structure.
- Adding the movie dataset.
- Establishing shared API and development conventions.
- Configuring the Git repository and connecting it to GitHub.
- Preparing the project for collaborative development.

## 5. Definition of Done

Part 1 is complete when:

- All four features are implemented.
- Each member has implemented at least five Gherkin scenarios.
- All scenarios are automated and pass.
- The application runs correctly.
- Code is integrated into the main GitHub branch.
- Project documentation is complete.
