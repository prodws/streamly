const assert = require('node:assert/strict');
const { once } = require('node:events');
const { Given, When, Then } = require('@cucumber/cucumber');
const { By, until } = require('selenium-webdriver');
const createApp = require('../../src/app');

const waitTimeoutMs = 3000;

Given('the search catalog contains these movies:', function (dataTable) {
  this.movies = dataTable.hashes().map((row, index) => ({
    id: index + 1,
    title: row.title,
    poster_path: null,
    genres: row.genres.split(', ').map(name => ({ name })),
    release_date: `${row.year}-01-01`,
  }));
});

When('I open the Streamly search page', async function () {
  this.server = createApp(this.movies).listen(0, '127.0.0.1');
  await once(this.server, 'listening');
  await this.driver.get(`http://127.0.0.1:${this.server.address().port}/search.html`);
});

When('I enter {string} in the title field', async function (title) {
  await this.driver.findElement(By.id('title-input')).sendKeys(title);
});

When('I choose the genre {string}', async function (genre) {
  const option = By.css(`#genre-select option[value="${genre}"]`);
  await (await this.driver.wait(until.elementLocated(option), waitTimeoutMs)).click();
});

When('I choose the release year {string}', async function (year) {
  const option = By.css(`#year-select option[value="${year}"]`);
  await (await this.driver.wait(until.elementLocated(option), waitTimeoutMs)).click();
});

When('I start the search', async function () {
  await this.driver.findElement(By.id('search-button')).click();
});

Then('the search status is {string}', async function (expected) {
  const status = await this.driver.findElement(By.id('search-status'));
  await this.driver.wait(until.elementTextIs(status, expected), waitTimeoutMs);
});

Then('the search results show these movies:', async function (dataTable) {
  const expected = dataTable.raw().flat();
  const status = await this.driver.findElement(By.id('search-status'));
  await this.driver.wait(until.elementTextMatches(status, /found|match/), waitTimeoutMs);

  const titles = await this.driver.findElements(By.css('.movie-title'));
  assert.deepEqual(await Promise.all(titles.map(title => title.getText())), expected);
});
