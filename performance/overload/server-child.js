const path = require('node:path');

const projectRoot = path.resolve(__dirname, '../..');
const createApp = require(path.join(projectRoot, 'src/app.js'));
const baseCatalog = require(path.join(projectRoot, 'data/movies.json'));

const multiplier = Number(process.env.CATALOG_MULTIPLIER || 1);
if (!Number.isInteger(multiplier) || multiplier < 1) {
  throw new Error('CATALOG_MULTIPLIER must be a positive integer.');
}

function multiplyCatalog(source, times) {
  if (times === 1) return source;
  return Array.from({ length: times }, (_, copy) =>
    source.map(movie => ({
      ...movie,
      id: `${copy}-${movie.id}`,
      title: copy === 0 ? movie.title : `${movie.title} copy ${copy}`,
    })),
  ).flat();
}

const catalog = multiplyCatalog(baseCatalog, multiplier);
let cpuBaseline;
let timeBaseline;
let peakRssBytes;
let peakHeapUsedBytes;

function sampleMemory() {
  const memory = process.memoryUsage();
  peakRssBytes = Math.max(peakRssBytes, memory.rss);
  peakHeapUsedBytes = Math.max(peakHeapUsedBytes, memory.heapUsed);
}

function resetMetrics() {
  cpuBaseline = process.cpuUsage();
  timeBaseline = process.hrtime.bigint();
  const memory = process.memoryUsage();
  peakRssBytes = memory.rss;
  peakHeapUsedBytes = memory.heapUsed;
}

function getMetrics() {
  sampleMemory();
  const cpu = process.cpuUsage(cpuBaseline);
  const elapsedMicroseconds = Number(process.hrtime.bigint() - timeBaseline) / 1000;
  const cpuMicroseconds = cpu.user + cpu.system;

  return {
    cpuPercent: elapsedMicroseconds === 0
      ? 0
      : (cpuMicroseconds / elapsedMicroseconds) * 100,
    cpuUserMs: cpu.user / 1000,
    cpuSystemMs: cpu.system / 1000,
    peakRssMb: peakRssBytes / 1024 / 1024,
    peakHeapUsedMb: peakHeapUsedBytes / 1024 / 1024,
  };
}

resetMetrics();
const samplingTimer = setInterval(sampleMemory, 100);
const server = createApp(catalog).listen(0, '127.0.0.1', () => {
  process.send?.({
    type: 'ready',
    port: server.address().port,
    catalogSize: catalog.length,
  });
});

process.on('message', message => {
  if (message.type === 'resetMetrics') {
    resetMetrics();
    process.send?.({ requestId: message.requestId, data: null });
    return;
  }

  if (message.type === 'getMetrics') {
    process.send?.({ requestId: message.requestId, data: getMetrics() });
    return;
  }

  if (message.type === 'shutdown') {
    clearInterval(samplingTimer);
    server.close(error => process.exit(error ? 1 : 0));
  }
});

