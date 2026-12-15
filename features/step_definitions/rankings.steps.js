const assert = require('node:assert/strict');
const { once } = require('node:events');
const { Given, When, Then } = require('@cucumber/cucumber');
const { By, until } = require('selenium-webdriver');
const createApp = require('../../src/app');

const waitTimeoutMs = 3000;

const rankingIds = {
  Popular: 'popular-tab',
  Latest: 'latest-tab',
  'Top Rated': 'top-rated-tab',
  'Most Voted': 'most-voted-tab',
};

Given('the ranking catalog contains movies with different ranking values', function () {
  this.movies = [
    {
      id: 1,
      title: 'Alpha',
      poster_path: null,
      popularity: 10,
      release_date: '2020-01-01',
      vote_average: 8,
      vote_count: 100,
    },
    {
      id: 2,
      title: 'Beta',
      poster_path: null,
      popularity: 30,
      release_date: '2010-01-01',
      vote_average: 6,
      vote_count: 300,
    },
    {
      id: 3,
      title: 'Gamma',
      poster_path: null,
      popularity: 20,
      release_date: '2024-01-01',
      vote_average: 9,
      vote_count: 200,
    },
  ];
});

Given('the ranking catalog contains {int} movies', function (count) {
  this.movies = [];
  for (let number = 1; number <= count; number++) {
    this.movies.push({
      id: number,
      title: `Movie ${number}`,
      poster_path: null,
      popularity: number,
      release_date: `2024-01-${String(Math.min(number, 28)).padStart(2, '0')}`,
      vote_average: number,
      vote_count: number,
    });
  }
});

When('I open the Streamly Rankings page', async function () {
  this.server = createApp(this.movies).listen(0, '127.0.0.1');
  await once(this.server, 'listening');
  const port = this.server.address().port;
  await this.driver.get(`http://127.0.0.1:${port}/rankings.html`);
});

When('I select the {string} ranking', async function (name) {
  const tab = await this.driver.findElement(By.id(rankingIds[name]));
  await tab.click();
  await this.driver.wait(async () => await tab.getAttribute('aria-selected') === 'true', waitTimeoutMs);
});

Then('I see the ranking tabs in this order:', async function (dataTable) {
  const tabs = await this.driver.findElements(By.css('[role="tab"]'));
  const labels = await Promise.all(tabs.map(tab => tab.getText()));
  assert.deepEqual(labels, dataTable.raw().flat());
});

Then('the {string} ranking is selected', async function (name) {
  const tab = await this.driver.findElement(By.id(rankingIds[name]));
  assert.equal(await tab.getAttribute('aria-selected'), 'true');
});

Then('the movies are shown in this order:', async function (dataTable) {
  const expectedTitles = dataTable.raw().flat();
  await this.driver.wait(async () => {
    const titles = await this.driver.findElements(By.css('.movie-title'));
    return titles.length === expectedTitles.length;
  }, waitTimeoutMs);

  const titles = await this.driver.findElements(By.css('.movie-title'));
  const actualTitles = await Promise.all(titles.map(title => title.getText()));
  assert.deepEqual(actualTitles, expectedTitles);
});

Then('I see ranking page {int} of {int}', async function (page, pageCount) {
  const pageNumber = await this.driver.findElement(By.id('page-number'));
  await this.driver.wait(
    until.elementTextIs(pageNumber, `Page ${page} of ${pageCount}`),
    waitTimeoutMs,
  );
});
