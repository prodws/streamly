const assert = require('node:assert/strict');
const { once } = require('node:events');
const { Given, When, Then } = require('@cucumber/cucumber');
const { By, until } = require('selenium-webdriver');
const createApp = require('../../src/app');

async function openDetailsPage(world, id) {
  world.server = createApp(world.movies).listen(0, '127.0.0.1');
  await once(world.server, 'listening');
  const port = world.server.address().port;
  await world.driver.get(`http://127.0.0.1:${port}/movie.html?id=${id}`);
}

async function getText(world, id) {
  const element = await world.driver.wait(until.elementLocated(By.id(id)), 3000);
  await world.driver.wait(until.elementIsVisible(element), 3000);
  return element.getText();
}

Given('the catalog contains the movie {string}', function (title) {
  this.movies = [{
    id: 1,
    title: title,
    poster_path: '/poster.jpg',
    genres: [{ id: 28, name: 'Action' }, { id: 12, name: 'Adventure' }],
    release_date: '2009-12-10',
    vote_average: 7.2,
    vote_count: 11800,
    overview: 'A marine is sent to the moon Pandora.',
  }];
});

When('I select the movie {string}', async function (title) {
  const link = await this.driver.wait(until.elementLocated(By.partialLinkText(title)), 3000);
  await link.click();
});

When('I open the details page of the movie {string}', async function (title) {
  const movie = this.movies.find(m => m.title == title);
  await openDetailsPage(this, movie.id);
});

When('I open the details page of a movie that does not exist', async function () {
  await openDetailsPage(this, 999);
});

Then('I see the movie title {string}', async function (title) {
  assert.equal(await getText(this, 'movie-title'), title);
});

Then('I see the movie poster', async function () {
  await getText(this, 'movie-title');
  const poster = await this.driver.findElement(By.id('movie-poster'));
  assert.ok((await poster.getAttribute('src')).endsWith('/poster.jpg'));
});

Then('I see the synopsis {string}', async function (text) {
  assert.equal(await getText(this, 'movie-overview'), text);
});

Then('I see the release date {string}', async function (date) {
  assert.equal(await getText(this, 'movie-release-date'), 'Release date: ' + date);
});

Then('I see the genres {string}', async function (genres) {
  assert.equal(await getText(this, 'movie-genres'), 'Genres: ' + genres);
});

Then('I see the rating {string}', async function (rating) {
  assert.equal(await getText(this, 'movie-rating'), 'Rating: ' + rating);
});

Then('I see the trailer placeholder', async function () {
  assert.equal(await getText(this, 'trailer-placeholder'), 'Trailer coming soon');
});

Then('I see the details message {string}', async function (message) {
  const status = await this.driver.findElement(By.id('movie-status'));
  await this.driver.wait(until.elementTextIs(status, message), 3000);
});
