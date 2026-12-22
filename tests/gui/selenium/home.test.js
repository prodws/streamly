const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const { By, createDriver, open, until } = require('./test-support');

let driver;

before(async () => {
  driver = await createDriver();
});

after(async () => {
  await driver?.quit();
});

test('GUI-01: otwarcie strony głównej', async () => {
  await open(driver);
  const heading = await driver.findElement(By.css('header h1')).getText();
  const discover = await driver.wait(
    until.elementLocated(By.id('discover-heading')),
    5000,
  ).getText();

  assert.equal(heading, 'Streamly');
  assert.equal(discover, 'Discover');
});

