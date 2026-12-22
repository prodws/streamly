# Plan testów GUI

Każdy scenariusz implementujemy raz w Selenium i raz w Cypress.

| ID | Obszar | Scenariusz | Główna asercja |
| --- | --- | --- | --- |
| GUI-01 | Start | Otwarcie strony głównej | widoczne `Streamly` i `Discover` |
| GUI-02 | Nawigacja | Przejście Home → Search | aktywny link i nagłówek Search |
| GUI-03 | Nawigacja | Przejście Home → Rankings | aktywny link i zakładka Popular |
| GUI-04 | Discover | Pierwsza strona katalogu | 20 kart, Previous wyłączony |
| GUI-05 | Discover | Następna i poprzednia strona | numer strony i stan przycisków |
| GUI-06 | Search | Wyszukanie `Matrix` | tylko pasujące tytuły i licznik |
| GUI-07 | Search | Brak wyników | komunikat i zero kart |
| GUI-08 | Search | Filtr gatunku i roku | każdy wynik spełnia oba filtry |
| GUI-09 | Rankings | Zmiana Top Rated / Most Voted | aktywna zakładka i kolejność |
| GUI-10 | Details | Otwarcie filmu z karty | tytuł, metadata, plakat i opis |

## Zasady

- selektory semantyczne zamiast pozycji elementu,
- oczekiwanie na stan zamiast stałych opóźnień,
- niezależne testy możliwe do osobnego uruchomienia,
- nazwa testu zaczyna się od ID,
- oba narzędzia sprawdzają ten sam rezultat biznesowy.

