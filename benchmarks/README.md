# Microbenchmarki

Plik `benchmark-cases.js` powinien eksportować tablicę dokładnie 20 obiektów:

```js
module.exports = [
  {
    id: 'MB-01',
    name: 'filtrowanie katalogu po tytule',
    warmup: 100,
    iterations: 1000,
    repetitions: 5,
    run: () => searchByTitle(catalog, 'matrix'),
  },
  // MB-02 ... MB-20
];
```

`run` powinno wywoływać kod aplikacji, nie kopię algorytmu w benchmarku.
Domyślnie przypadek jest synchroniczny. Dla operacji asynchronicznej należy
dodać `async: true`; runner będzie wtedy oczekiwał na każde wywołanie.

Każdy przypadek wykonuje co najmniej 5 powtórzeń. Wynik zawiera wszystkie
próbki, average time, odchylenie standardowe, minimum i maksimum. Jeśli
operacja nie jest eksportowana, należy wydzielić ją w `src/` do małej funkcji
bez efektów ubocznych.

