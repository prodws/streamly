const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:3000';

function createDriver() {
  const options = new chrome.Options();
  if (process.env.HEADLESS !== 'false') {
    options.addArguments('--headless=new');
  }
  options.addArguments('--window-size=1440,1000');
  return new Builder().forBrowser('chrome').setChromeOptions(options).build();
}

async function open(driver, pathname = '/') {
  await driver.get(new URL(pathname, baseUrl).href);
  await driver.wait(until.elementLocated(By.css('main')), 5000);
}

module.exports = { By, baseUrl, createDriver, open, until };

