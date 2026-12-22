const fs = require('node:fs');
const path = require('node:path');
const { performance } = require('node:perf_hooks');

const projectRoot = path.resolve(__dirname, '..');
const casesPath = path.join(__dirname, 'benchmark-cases.js');

if (!fs.existsSync(casesPath)) {
  process.stderr.write(
    'Brak benchmark-cases.js. Należy zdefiniować w nim dokładnie 20 przypadków.\n',
  );
  process.exit(1);
}

const cases = require(casesPath);
if (!Array.isArray(cases) || cases.length !== 20) {
  throw new Error(`Expected exactly 20 benchmark cases, received ${cases.length}.`);
}

function mean(values) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function standardDeviation(values, average) {
  if (values.length < 2) return 0;
  const variance = values.reduce(
    (sum, value) => sum + (value - average) ** 2,
    0,
  ) / (values.length - 1);
  return Math.sqrt(variance);
}

async function runIterations(benchmarkCase, iterations) {
  if (benchmarkCase.async === true) {
    for (let index = 0; index < iterations; index += 1) {
      await benchmarkCase.run();
    }
    return;
  }

  for (let index = 0; index < iterations; index += 1) {
    benchmarkCase.run();
  }
}

async function measure(benchmarkCase) {
  const warmup = benchmarkCase.warmup || 100;
  const iterations = benchmarkCase.iterations || 1000;
  const repetitions = benchmarkCase.repetitions || 5;

  if (!Number.isInteger(repetitions) || repetitions < 5) {
    throw new Error(`${benchmarkCase.id} requires at least 5 repetitions.`);
  }

  await runIterations(benchmarkCase, warmup);

  const samplesMs = [];
  for (let repetition = 0; repetition < repetitions; repetition += 1) {
    const started = performance.now();
    await runIterations(benchmarkCase, iterations);
    const elapsedMs = performance.now() - started;
    samplesMs.push(elapsedMs / iterations);
  }

  const averageMs = mean(samplesMs);

  return {
    id: benchmarkCase.id,
    name: benchmarkCase.name,
    async: benchmarkCase.async === true,
    iterations,
    repetitions,
    samplesMs,
    averageMs,
    standardDeviationMs: standardDeviation(samplesMs, averageMs),
    minMs: Math.min(...samplesMs),
    maxMs: Math.max(...samplesMs),
  };
}

async function main() {
  const results = [];
  for (const benchmarkCase of cases) {
    const result = await measure(benchmarkCase);
    results.push(result);
    process.stdout.write(
      `${result.id} ${result.name}: ${result.averageMs.toFixed(6)} ± ` +
      `${result.standardDeviationMs.toFixed(6)} ms/op\n`,
    );
  }

  const artifactsDir = path.join(projectRoot, 'artifacts/performance');
  fs.mkdirSync(artifactsDir, { recursive: true });
  const outputPath = path.join(artifactsDir, 'microbenchmark-results.json');
  fs.writeFileSync(outputPath, JSON.stringify({
    generatedAt: new Date().toISOString(),
    results,
  }, null, 2));
  process.stdout.write(`Results: ${outputPath}\n`);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

