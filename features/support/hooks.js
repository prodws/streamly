const { once } = require('node:events');
const { BeforeAll, AfterAll, Before, After } = require('@cucumber/cucumber');
const { Builder, Browser } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const app = require('../../src/app');

let server;
let baseUrl;

BeforeAll(async () => {
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

Before({ timeout: 60000 }, async function () {
  const options = new chrome.Options().addArguments('--window-size=1280,900');
  if (process.env.HEADED !== '1') options.addArguments('--headless');

  this.baseUrl = baseUrl;
  this.driver = await new Builder()
    .forBrowser(Browser.CHROME)
    .setChromeOptions(options)
    .build();
});

After(async function () {
  if (this.driver) await this.driver.quit();
});

AfterAll(async () => {
  if (server?.listening) await new Promise((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  });
});