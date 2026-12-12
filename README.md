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

Open [Streamly locally](http://127.0.0.1:3000). Cucumber starts its own server for tests. The first run may need internet access to download ChromeDriver.

## Movie data

The movie catalog is included in the repository as `data/movies.json`. It contains 4,594 movies from the TMDB 5000 Movie Dataset. Poster paths were added from The Movies Dataset by matching TMDB movie IDs. The catalog includes only movies with a saved poster path. Movie metadata and poster images come from The Movie Database (TMDB). [TMDB 5000 Movie Dataset](https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata) · [The Movies Dataset](https://www.kaggle.com/datasets/rounakbanik/the-movies-dataset)
