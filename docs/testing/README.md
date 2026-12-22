# Testowanie Streamly

Ten katalog zawiera wyłącznie plany testów, metodykę pomiarów i szablony
wyników. Zakres etapu, podział pracy oraz zasady współpracy opisuje
[`../PART_2.md`](../PART_2.md).

## Uruchomienie

```bash
npm ci
npm start
```

W drugim terminalu:

```bash
npm run test:gui
```

Domyślny adres aplikacji to `http://127.0.0.1:3000`. Można go zmienić przez
`BASE_URL`.

| Polecenie | Działanie |
| --- | --- |
| `npm test` | istniejące scenariusze BDD/Cucumber |
| `npm run test:selenium` | testy GUI Selenium |
| `npm run test:cypress` | testy GUI Cypress |
| `npm run cypress:open` | interaktywny Cypress |
| `npm run test:gui` | oba zestawy GUI |
| `npm run perf:overload` | katalog bazowy i przeciążony |
| `npm run perf:micro` | 20 microbenchmarków po dodaniu `benchmark-cases.js` |

Wyniki generowane lokalnie trafiają do `artifacts/`.

## Struktura

```text
features/                 scenariusze BDD
tests/gui/selenium/       testy Selenium
cypress/e2e/              testy Cypress
performance/overload/     test przeciążeniowy
benchmarks/               microbenchmarki
docs/testing/             metodyka i raporty
```

Szczegółowe przypadki GUI znajdują się w
[`GUI_TEST_PLAN.md`](GUI_TEST_PLAN.md), kryteria i metodyka porównania w
[`TOOL_COMPARISON.md`](TOOL_COMPARISON.md), a wyniki wydajnościowe w
[`PERFORMANCE_RESULTS.md`](PERFORMANCE_RESULTS.md).

