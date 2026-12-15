async function loadMovie() {
  const id = new URLSearchParams(location.search).get('id');
  const status = document.getElementById('movie-status');

  const response = await fetch(`/api/movies/${id}`);
  if (!response.ok) {
    status.textContent = 'Movie not found.';
    return;
  }

  const movie = await response.json();

  if (movie.poster_path) {
    document.getElementById('movie-poster').src = 'https://image.tmdb.org/t/p/w500' + movie.poster_path;
  }
  document.getElementById('movie-title').textContent = movie.title;
  document.getElementById('movie-release-date').textContent = 'Release date: ' + movie.release_date;
  document.getElementById('movie-genres').textContent = 'Genres: ' + movie.genres.map(g => g.name).join(', ');
  document.getElementById('movie-rating').textContent = 'Rating: ' + movie.vote_average + '/10';
  document.getElementById('movie-overview').textContent = movie.overview;

  status.textContent = '';
  document.getElementById('movie-details').hidden = false;
}

loadMovie();
