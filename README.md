# Streamly

## Local setup

Install Git, Node.js 26 LTS (26.12.1 or later in the 26.x series), and Google Chrome. Then run these commands in a terminal.

```bash
git clone https://github.com/prodws/streamly.git
cd streamly
npm ci
npm test
npm run dev
```

Open `http://127.0.0.1:3000` to view Streamly locally. Cucumber starts its own server for tests. The first run may need internet access to download ChromeDriver.

## Test report

Run the Cucumber suite and regenerate the HTML report from the project root.

```bash
npm test -- --format html:test-report.html
```

## Automated testing and performance

Streamly includes BDD scenarios, GUI suites in Selenium and Cypress, load
tests, and microbenchmarks. See [`docs/PART_2.md`](docs/PART_2.md) for the
project scope and team responsibilities, and
[`docs/testing/README.md`](docs/testing/README.md) for test commands and
methodology.

## Movie data

`data/movies.json` contains 4,594 movies from the [TMDB 5000 Movie Dataset](https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata), with poster paths added from [The Movies Dataset](https://www.kaggle.com/datasets/rounakbanik/the-movies-dataset).
