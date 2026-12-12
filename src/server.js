const createApp = require('./app');
const app = createApp();
const port = process.env.PORT ?? 3000;

app.listen(port, '127.0.0.1', () => {
  console.log(`Streamly is running at http://127.0.0.1:${port}`);
});
