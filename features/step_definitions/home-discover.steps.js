const assert = require('node:assert/strict');
const { Given, When, Then } = require('@cucumber/cucumber');
const { By, until } = require('selenium-webdriver');

const waitTimeoutMs = 3000;
const cardSelector = By.css('.movie-card');

Given('the Discover catalog contains {int} movies', function (count) {
  this.movies = [];
  for (let number = 1; number <= count; number++) {
    this.movies.push({ id: number, title: `Movie ${number}`, poster_path: null });
  }
});

Then('I see the Discover heading', async function () {
  const heading = await this.driver.wait(until.elementLocated(By.id('discover-heading')), waitTimeoutMs);
  await this.driver.wait(until.elementIsVisible(heading), waitTimeoutMs);
  assert.equal(await heading.getText(), 'Discover');
});

When('I click {string}', async function (name) {
  const button = await this.driver.findElement(By.id(`${name.toLowerCase()}-page`));
  await this.driver.wait(until.elementIsEnabled(button), waitTimeoutMs);
  await button.click();
});

Then('the {string} button is disabled', async function (name) {
  const button = await this.driver.findElement(By.id(`${name.toLowerCase()}-page`));
  assert.equal(await button.isEnabled(), false);
});

Then('I see {int} movie card(s)', async function (count) {
  await this.driver.wait(async () => {
    const cards = await this.driver.findElements(cardSelector);
    return cards.length == count;
  }, waitTimeoutMs, `Expected ${count} movie cards`);
});

Then('each movie card has a poster or a placeholder', async function () {
  const cards = await this.driver.findElements(cardSelector);
  for (const card of cards) {
    const poster = await card.findElement(By.css('.movie-poster img, .poster-placeholder'));
    assert.ok(await poster.isDisplayed());
  }
});

Then('I see the empty catalog message', async function () {
  const status = await this.driver.wait(until.elementLocated(By.id('catalog-status')), waitTimeoutMs);
  await this.driver.wait(until.elementTextIs(status, 'No movies are available.'), waitTimeoutMs);
});
