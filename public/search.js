import { renderMovieGrid } from './movie-grid.js';

const form = document.getElementById('search-form');
const titleInput = document.getElementById('title-input');
const genreSelect = document.getElementById('genre-select');
const yearSelect = document.getElementById('year-select');
const grid = document.getElementById('movie-grid');
const status = document.getElementById('search-status');
const pagination = document.getElementById('pagination');
const previousButton = document.getElementById('previous-page');
const nextButton = document.getElementById('next-page');
const pageNumber = document.getElementById('page-number');

let currentPage = 1;

async function loadOptions() {
  const { genres, years } = await fetch('/api/search/options').then(response => response.json());
  genres.forEach(genre => genreSelect.add(new Option(genre, genre)));
  years.forEach(year => yearSelect.add(new Option(year, year)));
}

async function search(page) {
  const query = new URLSearchParams({
    title: titleInput.value,
    genre: genreSelect.value,
    year: yearSelect.value,
    page,
  });
  const data = await fetch(`/api/search?${query}`).then(response => response.json());
  const pageCount = Math.ceil(data.total / data.pageSize);
  currentPage = data.page;

  renderMovieGrid(grid, data.items);
  status.textContent = data.total === 0 ? 'No movies match your search.'
    : `${data.total} ${data.total === 1 ? 'movie' : 'movies'} found`;
  pagination.hidden = pageCount <= 1;
  pageNumber.textContent = `Page ${currentPage} of ${pageCount}`;
  previousButton.disabled = currentPage <= 1;
  nextButton.disabled = currentPage >= pageCount;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  search(1);
});
previousButton.addEventListener('click', () => search(currentPage - 1));
nextButton.addEventListener('click', () => search(currentPage + 1));
loadOptions();
