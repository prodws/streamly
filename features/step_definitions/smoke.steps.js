const assert = require('node:assert/strict');
const { once } = require('node:events');
const { When, Then } = require('@cucumber/cucumber');
const { By, until } = require('selenium-webdriver');
const createApp = require('../../src/app');

When('I open the Streamly home page', async function () {
  this.server = createApp(this.movies).listen(0, '127.0.0.1');
  await once(this.server, 'listening');
  const port = this.server.address().port;
  await this.driver.get(`http://127.0.0.1:${port}/`);
});

Then('the page heading is {string}', async function (expected) {
  const heading = await this.driver.wait(until.elementLocated(By.css('h1')), 3000);
  assert.equal(await heading.getText(), expected);
});
