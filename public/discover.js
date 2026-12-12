import { renderMovieGrid } from './movie-grid.js';

const heading = document.getElementById('discover-heading');
const grid = document.getElementById('movie-grid');
const status = document.getElementById('catalog-status');
const pagination = document.getElementById('pagination');
const previousButton = document.getElementById('previous-page');
const nextButton = document.getElementById('next-page');
const pageNumber = document.getElementById('page-number');

let currentPage = 1;
let pageCount = 0;

async function loadPage(page) {
  previousButton.disabled = true;
  nextButton.disabled = true;
  status.textContent = 'Loading movies…';

  try {
    const response = await fetch(`/api/movies?page=${page}`);
    if (!response.ok) {
      throw new Error('Could not load movies.');
    }

    const data = await response.json();
    const pageChanged = currentPage !== data.page;
    currentPage = data.page;
    pageCount = Math.ceil(data.total / data.pageSize);

    renderMovieGrid(grid, data.items);
    status.textContent = data.items.length == 0 ? 'No movies are available.' : '';
    pagination.hidden = pageCount == 0;
    pageNumber.textContent = pageCount == 0 ? '' : `Page ${currentPage} of ${pageCount}`;

    if (pageChanged) heading.focus();
  } catch {
    status.textContent = 'Could not load movies. Please try again.';
  } finally {
    previousButton.disabled = currentPage <= 1;
    nextButton.disabled = currentPage >= pageCount;
  }
}

previousButton.addEventListener('click', () => loadPage(currentPage - 1));
nextButton.addEventListener('click', () => loadPage(currentPage + 1));
loadPage(1);
