const assert = require('node:assert/strict');
const { When, Then } = require('@cucumber/cucumber');
const { By, until } = require('selenium-webdriver');

When('I open the Streamly home page', async function () {
  await this.driver.get(this.baseUrl);
});

Then('the page heading is {string}', async function (expected) {
  const heading = await this.driver.wait(until.elementLocated(By.css('h1')), 3000);
  assert.equal(await heading.getText(), expected);
});