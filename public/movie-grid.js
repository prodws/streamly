const posterBaseUrl = 'https://image.tmdb.org/t/p/w500';

export function renderMovieGrid(grid, movies) {
  grid.replaceChildren();

  for (const movie of movies) {
    const card = document.createElement('li');
    card.className = 'movie-card';

    const poster = document.createElement('div');
    poster.className = 'movie-poster';

    const placeholder = document.createElement('span');
    placeholder.className = 'poster-placeholder';
    placeholder.textContent = 'No poster available';

    if (movie.poster_path) {
      const image = document.createElement('img');
      image.alt = '';
      image.loading = 'lazy';
      image.addEventListener('error', () => poster.replaceChildren(placeholder));
      image.src = posterBaseUrl + movie.poster_path;
      poster.append(image);
    } else {
      poster.append(placeholder);
    }

    const title = document.createElement('p');
    title.className = 'movie-title';
    title.textContent = movie.title;

    const link = document.createElement('a');
    link.href = `/movie.html?id=${movie.id}`;
    link.append(poster, title);

    card.append(link);
    grid.append(card);
  }
}
