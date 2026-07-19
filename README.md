# Energy Mix Frontend

Frontend aplikacji prezentującej miks energetyczny Wielkiej Brytanii oraz wyznaczającej optymalne okno ładowania samochodu elektrycznego. Konsumuje [energy-mix-backend](https://github.com/qbitekgh/energy-mix-backend).

**Aplikacja działa pod adresem:** https://energy-mix-frontend-rrms.onrender.com

## Stos technologiczny

- React 18 + TypeScript
- Vite (build tool)
- Recharts (wykresy kołowe)
- Axios (klient HTTP)
- Vitest + React Testing Library (testy)

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Aplikacja wystartuje na `http://localhost:5173`.

### Testy

```bash
npm run test
```

### Build produkcyjny

```bash
npm run build
```

Wynik trafia do folderu `dist/`.

## Zmienne środowiskowe

| Zmienna | Opis | Przykład |
|---|---|---|
| `VITE_API_BASE_URL` | Adres backendu (z `/api` na końcu) | `https://energy-mix-backend-teae.onrender.com/api` |

Do lokalnego developmentu wartość jest już ustawiona w commitowanym pliku `.env`. Na Render ustawiona jest niezależnie jako zmienna środowiskowa serwisu.

## Struktura projektu

```
src/
 ├── api/          - klient HTTP komunikujący się z backendem
 ├── components/   - komponenty React (wykresy, formularz)
 ├── types/        - typy TypeScript odzwierciedlające kontrakt backendu
 ├── utils/         - funkcje pomocnicze (formatowanie dat)
 └── App.tsx        - główny komponent spinający całość
```

## Świadome decyzje projektowe

- **Vite + React zamiast Next.js**: treść zadania wskazywała przykład deployu dla Next.js, jednak wymaganie technologiczne to jedynie "framework oparty o TypeScript (React, Angular lub Vue)". Wybrano Vite jako lżejszy, szybszy w konfiguracji sposób nauki Reacta od podstaw — deploy na Render odbywa się jako **Static Site** (statyczny build), a nie jako Web Service z uruchomionym środowiskiem Node.js w produkcji, ponieważ Vite nie wymaga renderowania po stronie serwera.
- **Daty jako `string`, nie `Date`**: podobnie jak w backendzie, surowe daty z API (ISO 8601) są przechowywane jako `string` w typach i parsowane/formatowane dopiero w miejscu wyświetlania (`src/utils/formatting.ts`) — unika to niejednoznaczności związanych z automatyczną konwersją stref czasowych w różnych miejscach kodu.
- **Timeout 60s w kliencie API**: backend na darmowym planie Render "usypia" się po ~15 min bezczynności; pierwsze zapytanie po uśpieniu może potrwać do minuty, zanim instancja się obudzi. Interfejs informuje o tym użytkownika podczas ładowania.
- **Filtrowanie paliw o wartości 0%**: na wykresach kołowych pomijane są paliwa o zerowym udziale (np. `coal` w typowych warunkach dla UK), żeby uniknąć rysowania niewidocznych wycinków.

## Znane ograniczenia

- Oba serwisy (frontend i backend) działają na darmowym planie Render — pierwsze ładowanie po dłuższej przerwie może potrwać do ~60 sekund, w trakcie których interfejs wyświetla stosowny komunikat.
- Formatowanie dat/godzin zależy od lokalnej strefy czasowej przeglądarki użytkownika (`toLocaleDateString`/`toLocaleString`).