const { Before, After } = require('@cucumber/cucumber');
const { Builder, Browser } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

Before({ timeout: 60000 }, async function () {
  const options = new chrome.Options().addArguments('--window-size=1280,900');
  if (process.env.HEADED !== '1') options.addArguments('--headless');

  this.driver = await new Builder()
    .forBrowser(Browser.CHROME)
    .setChromeOptions(options)
    .build();
});

After(async function () {
  try {
    if (this.driver) await this.driver.quit();
  } finally {
    if (this.server?.listening) {
      await new Promise((resolve, reject) => {
        this.server.close(error => error ? reject(error) : resolve());
      });
    }
  }
});
