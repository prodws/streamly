import { renderMovieGrid } from './movie-grid.js';

const heading = document.getElementById('rankings-heading');
const tabs = [...document.querySelectorAll('[role="tab"]')];
const grid = document.getElementById('movie-grid');
const status = document.getElementById('ranking-status');
const pagination = document.getElementById('pagination');
const previousButton = document.getElementById('previous-page');
const nextButton = document.getElementById('next-page');
const pageNumber = document.getElementById('page-number');

let currentRanking = 'popular';
let currentPage = 1;
let pageCount = 0;

function selectTab(ranking) {
  for (const tab of tabs) {
    tab.setAttribute('aria-selected', String(tab.dataset.ranking === ranking));
  }
}

async function loadRanking(ranking, page) {
  previousButton.disabled = true;
  nextButton.disabled = true;
  status.textContent = 'Loading movies…';

  try {
    const query = new URLSearchParams({ ranking, page });
    const response = await fetch(`/api/rankings?${query}`);
    if (!response.ok) {
      throw new Error('Could not load rankings.');
    }

    const data = await response.json();
    const viewChanged = currentRanking !== data.ranking || currentPage !== data.page;
    currentRanking = data.ranking;
    currentPage = data.page;
    pageCount = Math.ceil(data.total / data.pageSize);

    selectTab(currentRanking);
    renderMovieGrid(grid, data.items);
    status.textContent = data.items.length === 0 ? 'No movies are available.' : '';
    pagination.hidden = pageCount === 0;
    pageNumber.textContent = pageCount === 0 ? '' : `Page ${currentPage} of ${pageCount}`;

    if (viewChanged) heading.focus();
  } catch {
    status.textContent = 'Could not load rankings. Please try again.';
  } finally {
    previousButton.disabled = currentPage <= 1;
    nextButton.disabled = currentPage >= pageCount;
  }
}

for (const tab of tabs) {
  tab.addEventListener('click', () => loadRanking(tab.dataset.ranking, 1));
}

previousButton.addEventListener('click', () => loadRanking(currentRanking, currentPage - 1));
nextButton.addEventListener('click', () => loadRanking(currentRanking, currentPage + 1));
loadRanking('popular', 1);
