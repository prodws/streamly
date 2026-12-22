const autocannon = require('autocannon');
const { fork } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '../..');
const serverPath = path.join(__dirname, 'server-child.js');

const multiplier = Number(process.env.CATALOG_MULTIPLIER || 20);
const connections = Number(process.env.LOAD_CONNECTIONS || 25);
const duration = Number(process.env.LOAD_DURATION_SECONDS || 10);

if (!Number.isInteger(multiplier) || multiplier < 2) {
  throw new Error('CATALOG_MULTIPLIER must be an integer greater than 1.');
}

function startServer(catalogMultiplier) {
  return new Promise((resolve, reject) => {
    const child = fork(serverPath, [], {
      env: { ...process.env, CATALOG_MULTIPLIER: String(catalogMultiplier) },
      stdio: ['ignore', 'inherit', 'inherit', 'ipc'],
    });

    const onMessage = message => {
      if (message.type !== 'ready') return;
      child.off('error', reject);
      child.off('message', onMessage);
      resolve({ child, port: message.port, catalogSize: message.catalogSize });
    };

    child.once('error', reject);
    child.on('message', onMessage);
    child.once('exit', code => {
      reject(new Error(`Performance server exited before startup with code ${code}.`));
    });
  });
}

function request(child, type) {
  return new Promise((resolve, reject) => {
    const requestId = `${Date.now()}-${Math.random()}`;
    const timeout = setTimeout(() => {
      child.off('message', onMessage);
      reject(new Error(`Timed out waiting for ${type}.`));
    }, 5000);

    const onMessage = message => {
      if (message.requestId !== requestId) return;
      clearTimeout(timeout);
      child.off('message', onMessage);
      resolve(message.data);
    };

    child.on('message', onMessage);
    child.send({ type, requestId });
  });
}

async function stopServer(child) {
  if (child.exitCode != null) return;
  const exited = new Promise(resolve => child.once('exit', resolve));
  child.send({ type: 'shutdown' });
  await exited;
}

function runLoad(url) {
  return new Promise((resolve, reject) => {
    autocannon({ url, connections, duration }, (error, result) => {
      if (error) reject(error);
      else resolve(result);
    });
  });
}

function compact(result) {
  return {
    requests: result.requests,
    latency: result.latency,
    throughput: result.throughput,
    errors: result.errors,
    timeouts: result.timeouts,
    non2xx: result.non2xx,
  };
}

async function measure(label, catalogMultiplier) {
  const { child, port, catalogSize } = await startServer(catalogMultiplier);
  const origin = `http://127.0.0.1:${port}`;
  const routes = {
    movies: '/api/movies?page=1',
    search: '/api/search?title=matrix&page=1',
    rankings: '/api/rankings?ranking=popular&page=1',
  };
  const results = {};

  try {
    for (const [name, route] of Object.entries(routes)) {
      process.stdout.write(`${label}: ${name}\n`);
      await request(child, 'resetMetrics');
      const load = compact(await runLoad(origin + route));
      const resources = await request(child, 'getMetrics');
      results[name] = { ...load, resources };
    }
  } finally {
    await stopServer(child);
  }

  return { label, catalogSize, results };
}

async function main() {
  const output = {
    generatedAt: new Date().toISOString(),
    parameters: { multiplier, connections, duration },
    baseline: await measure('baseline', 1),
    overloaded: await measure('overloaded', multiplier),
  };

  const artifactsDir = path.join(projectRoot, 'artifacts/performance');
  fs.mkdirSync(artifactsDir, { recursive: true });
  const outputPath = path.join(artifactsDir, 'overload-results.json');
  fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));
  process.stdout.write(`Results: ${outputPath}\n`);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

