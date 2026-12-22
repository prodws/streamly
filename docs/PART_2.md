# Streamly — Part 2: Automated GUI and Performance Testing

## 1. Overview

Part 2 continues the development of Streamly in the same repository. The
application created in Part 1 remains the system under test; this stage adds
automated GUI testing, a comparison of GUI testing tools, overload testing,
and microbenchmarks.

The work has four assessed areas:

1. Prepare 20 automated GUI test scripts.
2. Compare Selenium and Cypress against the required criteria.
3. Test the application with a dataset larger than its documented range.
4. Measure the average execution time of 20 operations that are important to
   the application.

The proposed GUI scope consists of 10 shared scenarios implemented once in
Selenium and once in Cypress. This produces 20 scripts and gives both tools an
equivalent workload. The team should confirm with the lecturer whether the
requirement means 20 scripts in total or 20 distinct scenarios per tool.

## 2. Technology Stack

| Component | Technology |
| --- | --- |
| Application | Node.js, Express, HTML, CSS, JavaScript |
| Existing BDD suite | Cucumber.js and Selenium WebDriver |
| GUI testing | Selenium WebDriver and Cypress |
| Selenium test runner | Node.js test runner |
| Overload testing | Autocannon |
| Microbenchmarks | Node.js Performance API |
| Browser | Google Chrome |
| Reports | JSON, HTML, screenshots, and video |
| Version control | Git and GitHub |

## 3. Deliverables and Assessment

| Deliverable | Expected result | Points |
| --- | --- | ---: |
| GUI automation | 20 executable GUI test scripts | 5 |
| Tool comparison | Selenium and Cypress compared against 8 criteria | 5 |
| Overload testing | Results for data beyond the documented application range | 5 |
| Microbenchmarks | Average execution time for 20 key operations | 5 |
| **Total** | **Complete automated testing package** | **20** |

The comparison must cover:

1. installation and additional configuration,
2. documentation,
3. locating elements on a web page,
4. parallel test execution,
5. waiting for the application or a new element,
6. execution speed,
7. CPU and memory usage,
8. report generation.

The conclusions must apply not only to Streamly but also to future testing
projects and different application types.

## 4. Team Responsibilities

| Member | Area | Main deliverables |
| --- | --- | --- |
| Person 1 | **Selenium GUI suite** | 10 GUI tests, shared helpers, Selenium measurements, and assigned comparison criteria |
| Person 2 | **Cypress GUI suite** | The same 10 GUI tests, Cypress artifacts and measurements, and the combined comparison table |
| Person 3 | **Overload testing** | Large-dataset generator, baseline and overload measurements, tables, charts, and conclusions |
| Person 4 | **Microbenchmarks and report integration** | 20 benchmark cases, statistical summary, final report integration, and requirements review |

### Person 1: Selenium GUI Suite

Branch: `person-1/selenium`

Responsibilities:

1. Implement scenarios `GUI-01` through `GUI-10` with Selenium.
2. Maintain shared Selenium helpers and stable selectors.
3. Record execution time, passed tests, failures, CPU usage, and memory usage.
4. Prepare the report output for the Selenium suite.
5. Document installation, documentation quality, element location, and wait
   handling for the tool comparison.

The work is complete when 10 independently visible tests pass with
`npm run test:selenium`.

### Person 2: Cypress GUI Suite

Branch: `person-2/cypress`

Responsibilities:

1. Implement the same `GUI-01` through `GUI-10` scenarios with Cypress.
2. Configure screenshots, videos, retries, and report output.
3. Record execution time, passed tests, failures, CPU usage, and memory usage.
4. Document parallel execution, speed, resource usage, and report generation.
5. Combine the observations from both GUI tools into the comparison table.

The work is complete when 10 independently visible tests pass with
`npm run test:cypress`.

### Person 3: Overload Testing

Branch: `person-3/overload`

Responsibilities:

1. Generate a movie catalog larger than the original dataset.
2. Measure the baseline and overloaded variants under identical conditions.
3. Test the movie list, search, and ranking endpoints.
4. Record latency, throughput, errors, CPU usage, and memory usage.
5. Prepare result tables, charts, and conclusions.

The work is complete when `npm run perf:overload` creates a reproducible JSON
result and the report states the dataset sizes and machine parameters.

### Person 4: Microbenchmarks and Report Integration

Branch: `person-4/microbenchmarks`

Responsibilities:

1. Select 20 operations that are important to Streamly.
2. Prepare representative inputs, warm-up iterations, and measured iterations.
3. Run the complete experiment at least five times.
4. Calculate average execution time and variability for every operation.
5. Integrate the final report and verify it against the assessment criteria.

The work is complete when `npm run perf:micro` reports exactly 20 results and
writes the raw measurements to `artifacts/`.

## 5. Repository Organization

Part 2 extends the existing Streamly structure instead of creating a separate
application or a dedicated project directory.

```text
benchmarks/               microbenchmarks
cypress/e2e/              Cypress GUI tests
docs/testing/             test plans, methodology, and results
features/                 existing BDD scenarios
performance/overload/     overload tests
tests/gui/selenium/       Selenium GUI tests
```

Generated reports, screenshots, videos, and raw performance results are stored
under `artifacts/` or the appropriate Cypress output directory and are not
committed to Git.

## 6. Collaboration Workflow

Each member creates a branch from the latest `main`:

```bash
git switch main
git pull
git switch -c person-1/selenium
```

Changes are integrated through small pull requests. Every pull request must be
reviewed by at least one other team member. Changes to another member's files
must be coordinated before implementation.

Recommended integration order:

1. Merge the shared configuration and GUI test plan.
2. Develop Selenium and Cypress suites in parallel.
3. Develop overload tests and microbenchmarks in parallel.
4. Measure both GUI tools on the same machine.
5. Integrate the report and run a clean-install verification.

## 7. Definition of Done

Part 2 is complete when:

- a clean `npm ci` succeeds,
- 20 GUI scripts are implemented and pass,
- both GUI tools are measured under equivalent conditions,
- all 8 comparison criteria contain observations and general conclusions,
- the overload test compares the baseline with a larger dataset,
- exactly 20 key operations have average-time measurements,
- results include the date, tool versions, operating system, CPU, and RAM,
- raw results and final tables are reproducible,
- the existing Part 1 test suite still passes,
- all work is integrated into the main GitHub branch.

