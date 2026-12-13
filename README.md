# 🐱 Mrrganizer – kocia spiżarnia i planer

![Testy](https://github.com/7sken/mrrganizer/actions/workflows/testy.yml/badge.svg)

## Podział na części

Projekt powstawał etapami w jednym repozytorium – każda część rozbudowuje poprzednią. Szczegółowa lista wymagań każdej części z odnośnikami do kodu:

| Część | Zakres | Gdzie w kodzie | Opis i lista wymagań |
|---|---|---|---|
| **1** – Aplikacja i API REST (25 pkt) | API REST w Express, baza SQLite, CRUD, walidacja | [`backend/`](backend) | [docs/czesc-1.md](docs/czesc-1.md) |
| **2** – Interfejs użytkownika (30 pkt) | Next.js + Material UI, strony, strona dynamiczna `/koty/[id]`, formularze | [`frontend/`](frontend) | [docs/czesc-2.md](docs/czesc-2.md) |
| **3** – Testy, bezpieczeństwo, uruchomienie (25 pkt) | 72 testy Vitest, `.env`, audyt, wersja produkcyjna, Docker, GitHub Actions | [`backend/tests/`](backend/tests), [`frontend/src/test/`](frontend/src/test), [`.github/`](.github/workflows) | [docs/czesc-3.md](docs/czesc-3.md) |

## Opis projektu

**Dla kogo:** dla właścicieli kotów, którzy kupują dużo różnych karm i gubią się w tym, co jeszcze jest w szafce, co się kończy i co kot w ogóle lubi.

**Jaki problem rozwiązuje:** zamiast pamiętać, ile puszek zostało, kiedy mija termin i który smak kot zjada, a którego nie tknie – aplikacja trzyma to w jednym miejscu, sama układa listę zakupów i plan karmienia.

**Najważniejsze funkcje:**

- **Spiżarnia karm** (główny zasób CRUD) – marka, smak, rodzaj, gramatura, stan, cena, data ważności; przyciski +/− do szybkiej zmiany stanu
- **Oceny kotów** dla każdej karmy: 🙀 nie tknął / 😼 może być / 😻 uwielbia
- **Koty** z kreatorem wyglądu (interaktywne SVG: oczy śledzą kursor, kot mruczy po kliknięciu) i stroną szczegółów `/koty/[id]`
- **Planer karmienia** na tydzień (rano / wieczór) z przyciskiem **„Losuj menu”** – ulubione karmy częściej, nielubiane nigdy, bez powtórek pod rząd
- **Zadania** (weterynarz, żwirek, odrobaczanie) i automatyczna **lista zakupów** z karm, które się kończą
- Karmy **nieużywane** (już ich nie kupuję) – bez alertów i listy zakupów, ale z zachowanymi ocenami
- **Logowanie** – każdy użytkownik widzi tylko swoje koty i karmy
- **PWA** – instalacja na ekranie telefonu jak zwykła aplikacja

## Wykorzystane frameworki

| Nazwa | Wersja | Kategoria | Rola w projekcie | Wykorzystane elementy |
|---|---|---|---|---|
| **Next.js** | 16.5.1 | A – framework aplikacji | Struktura aplikacji, routing, renderowanie i serwer produkcyjny | App Router (routing oparty na plikach w `src/app`), wspólny `layout.jsx`, **strona dynamiczna** `koty/[id]`, komponenty serwerowe (`layout.jsx`, `page.jsx`, `o-aplikacji`) i klienckie (`'use client'`), `metadata` (tytuły, PWA), `error.jsx` i `not-found.jsx`, `next/link`, `next/navigation` (`useRouter`, `usePathname`), `rewrites` (proxy `/api` → Express), `headers` (nagłówki bezpieczeństwa), `output: 'standalone'` |
| **Material UI** | 9.5.0 | B – framework UI | Wygląd, układ i responsywność interfejsu | Własny motyw (`createTheme`: kolory, typografia, zaokrąglenia), siatka i responsywne `sx` z breakpointami (`xs`/`sm`/`md`), komponenty: `AppBar`, `Tabs`, `BottomNavigation` (menu na telefonie), `Card`, `Dialog`, `TextField`, `ToggleButtonGroup`, `Chip`, `Alert`, `Snackbar`, `LinearProgress`, ikony `@mui/icons-material`; integracja z Next.js przez `@mui/material-nextjs` |
| **Vitest** | 5.1.0 | C – framework testowy | Automatyczne sprawdzanie działania API i interfejsu | Testy API (z Supertest), testy jednostkowe logiki, testy komponentów React (z Testing Library + jsdom), atrapy (`vi.mock`, `vi.spyOn`), sztuczny czas (`vi.useFakeTimers`) |

**Backend (dodatkowy, czwarty element):** **Express 4.22** – API REST, z którego korzysta interfejs. Dane w **SQLite** (wbudowany moduł `node:sqlite`), walidacja **Zod**.

### Dlaczego te frameworki

- **Next.js zamiast Nuxt / SvelteKit** – opiera się na React, który jest najpopularniejszy i był podstawą na zajęciach; routing oparty na plikach od razu daje strony i stronę dynamiczną bez ręcznej konfiguracji, a `next build` + `next start` to gotowa wersja produkcyjna.
- **Material UI zamiast Bootstrap / Tailwind** – gotowe komponenty React (dialogi, zakładki, dolna nawigacja, powiadomienia) z obsługą dostępności i łatwy własny motyw. Bootstrap dawałby prostsze klasy CSS, ale komponenty interaktywne trzeba by spinać samemu; Tailwind wymaga budowania każdego komponentu od zera.
- **Vitest zamiast Jest / Playwright** – jeden framework testuje i backend, i komponenty frontendu, działa szybko i ma składnię zgodną z Jest. Playwright (testy E2E w przeglądarce) byłby bliżej prawdziwego użytkownika, ale wolniejszy i wymaga uruchomionej aplikacji.
- **Express jako backend** – prosty i popularny; API powstało w części 1, a Next.js przekazuje do niego zapytania `/api` (jeden adres dla przeglądarki, brak problemów z CORS).

## Wymagania

- **Node.js 22.13 lub nowszy** (wbudowany moduł `node:sqlite`)
- npm 10+
- opcjonalnie **Docker Desktop** – uruchomienie całości jednym poleceniem

## Instalacja i uruchomienie

### Wariant 1: Docker (wersja produkcyjna, najprościej)

```bash
cp .env.example .env            # Windows: copy .env.example .env
# w pliku .env ustaw JWT_SECRET (długi losowy ciąg)
docker compose up --build
```

Aplikacja: **http://localhost:8080** · konto demo: `demo@mrrganizer.pl` / `demo1234`

### Wariant 2: lokalnie

```bash
# terminal 1 – backend (API REST)
cd backend
cp .env.example .env            # uzupełnij JWT_SECRET
npm install
npm run seed                    # opcjonalnie: dane demo
npm run dev                     # http://localhost:4000

# terminal 2 – frontend (Next.js)
cd frontend
npm install
npm run dev                     # http://localhost:3000
```

**Wersja produkcyjna bez Dockera:**

```bash
cd backend  && npm start                      # API
cd frontend && npm run build && npm start     # next build + next start
```

Sekret JWT można wygenerować poleceniem:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Zmienne środowiskowe

Pliki `.env` są w `.gitignore` – do repozytorium trafiają tylko `.env.example` z nazwami zmiennych, bez wartości poufnych.

**`backend/.env`**

| Zmienna | Opis | Przykład |
|---|---|---|
| `PORT` | Port API | `4000` |
| `JWT_SECRET` | Sekret do podpisywania tokenów logowania – **wymagany**, bez niego serwer nie wystartuje | długi losowy ciąg |
| `JWT_EXPIRES_IN` | Ważność tokenu | `7d` |
| `DB_PATH` | Ścieżka do pliku bazy SQLite | `./data/mrrganizer.db` |
| `CORS_ORIGIN` | Adres frontendu, z którego API przyjmuje zapytania | `http://localhost:3000` |
| `SEED_DEMO` | `true` = przy starcie tworzy konto demo | `false` |

**`frontend/.env`** (opcjonalny)

| Zmienna | Opis | Domyślnie |
|---|---|---|
| `API_URL` | Adres backendu, do którego Next.js przekazuje zapytania `/api/*` | `http://localhost:4000` |

**`.env` w katalogu głównym** (dla `docker compose`): `JWT_SECRET`, `SEED_DEMO`.

## Uruchomienie testów

```bash
cd backend  && npm test     # 47 testów
cd frontend && npm test     # 25 testów
```

Testy uruchamiają się też automatycznie po każdym pushu (**GitHub Actions**, `.github/workflows/testy.yml`) – razem z buildem produkcyjnym i audytem zależności.

**Testowane scenariusze:**

- **CRUD karm i kotów** – dodanie, odczyt listy i pojedynczego elementu, edycja, usunięcie, właściwe kody (201, 200, 204, 404)
- **Scenariusze negatywne** – niepoprawne dane (pusta marka, zły rodzaj karmy, ocena spoza 1–3, za krótkie hasło, zły e-mail) → `400` z komunikatem; nieistniejący element → `404`; brak tokenu → `401`; zepsuty JSON → `400`
- **Bezpieczeństwo** – hasło zapisane jako hash bcrypt, ten sam komunikat dla złego e-maila i hasła, próba SQL injection w wyszukiwarce, użytkownik nie widzi i nie zmienia cudzych danych, nagłówki Helmet
- **Logika aplikacji** – „Losuj menu” (nie przekracza stanu, pomija nielubiane, bez powtórek pod rząd), podanie posiłku zdejmuje puszkę ze stanu, lista zakupów, karmy nieużywane, migracja starej bazy
- **Interfejs** – walidacja formularza logowania (komunikaty, blokada wysłania), komunikat błędu z serwera, **strona dynamiczna `/koty/[id]`** (dane kota i błąd 404), kocia mordka (głaskanie, nastrój), baner instalacji PWA

## API

Bazowy adres: `http://localhost:4000/api` (przez frontend: `/api`). Wszystkie endpointy poza `/auth/*` i `/health` wymagają nagłówka `Authorization: Bearer <token>`.

### Endpointy

| Metoda | Endpoint | Opis | Kody |
|---|---|---|---|
| POST | `/auth/register` | Rejestracja → token | 201, 400, 409 |
| POST | `/auth/login` | Logowanie → token | 200, 400, 401, 429 |
| GET | `/auth/me` | Dane zalogowanego użytkownika | 200, 401 |
| **GET** | **`/foods`** | **Lista karm; filtrowanie `?type=mokra`, wyszukiwanie `?q=feringa`** | 200 |
| **GET** | **`/foods/:id`** | **Jedna karma (z ocenami kotów)** | 200, 404 |
| **POST** | **`/foods`** | **Dodanie karmy** | 201, 400 |
| **PUT** | **`/foods/:id`** | **Edycja karmy** | 200, 400, 404 |
| **DELETE** | **`/foods/:id`** | **Usunięcie karmy** | 204, 404 |
| PATCH | `/foods/:id/quantity` | Zmiana stanu `{ "change": -1 }` | 200, 400, 404 |
| PATCH | `/foods/:id/active` | Używana / nieużywana `{ "active": false }` | 200, 400, 404 |
| PUT | `/foods/:id/rating` | Ocena kota `{ "cat_id": 1, "rating": 3 }` | 200, 400, 404 |
| GET | `/foods/shopping-list` | Lista zakupów (karmy, które się kończą) | 200 |
| GET / POST | `/cats` | Lista kotów / dodanie kota | 200, 201, 400 |
| GET / PUT / DELETE | `/cats/:id` | Kot: szczegóły / edycja / usunięcie | 200, 204, 400, 404 |
| GET | `/meals?start=&end=` | Plan karmienia w zakresie dat | 200 |
| POST | `/meals` | Dodanie / podmiana posiłku | 201, 400, 404 |
| POST | `/meals/generate` | „Losuj menu” `{ "start": "2026-12-07", "days": 7 }` | 201, 400 |
| PATCH | `/meals/:id/serve` | Podane / cofnij (zmienia stan spiżarni) | 200, 404 |
| DELETE | `/meals/:id` | Usunięcie posiłku z planu | 204, 404 |
| GET / POST | `/tasks` | Lista zadań / dodanie zadania | 200, 201, 400 |
| PUT / DELETE | `/tasks/:id` | Edycja / usunięcie zadania | 200, 204, 400, 404 |
| PATCH | `/tasks/:id/toggle` | Zrobione / niezrobione | 200, 404 |
| GET | `/dashboard` | Podsumowanie na pulpit + nastrój kota | 200 |
| GET | `/health` | Czy API działa | 200 |

### Przykład: dodanie karmy

**Żądanie**

```http
POST /api/foods
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json

{
  "brand": "Feringa",
  "flavor": "Królik z dynią",
  "type": "mokra",
  "weight_g": 85,
  "quantity": 6,
  "min_quantity": 2,
  "price": 4.29,
  "expiry_date": "2027-09-30"
}
```

**Odpowiedź `201 Created`**

```json
{
  "id": 8,
  "user_id": 1,
  "brand": "Feringa",
  "flavor": "Królik z dynią",
  "type": "mokra",
  "weight_g": 85,
  "quantity": 6,
  "min_quantity": 2,
  "price": 4.29,
  "expiry_date": "2027-09-30",
  "active": true,
  "ratings": {},
  "avgRating": null
}
```

### Przykład: niepoprawne dane

```http
POST /api/foods
Content-Type: application/json

{ "brand": "", "flavor": "Łosoś", "type": "karma" }
```

**Odpowiedź `400 Bad Request`**

```json
{
  "error": "Niepoprawne dane",
  "details": [
    { "field": "brand", "message": "Podaj markę" },
    { "field": "type", "message": "Rodzaj karmy: mokra, sucha lub przysmak" }
  ]
}
```

### Przykład: nieistniejący element

`GET /api/foods/999` → **`404 Not Found`**

```json
{ "error": "Nie znaleziono karmy" }
```

## Strony aplikacji

| Adres | Strona | Co na niej jest |
|---|---|---|
| `/` | Pulpit | Koty z nastrojem zależnym od stanu spiżarni, dzisiejsze menu (odhaczanie „podane”), alerty (kończy się, mija termin), najbliższe zadania, ulubiona karma |
| `/koty` | Koty | Karty kotów z interaktywnymi awatarami, dodawanie, edycja w kreatorze wyglądu, usuwanie (z potwierdzeniem) |
| `/koty/[id]` | **Szczegóły kota** (strona dynamiczna) | Dane i wygląd kota, jego oceny karm, menu na 7 dni, zadania kota; edycja i usuwanie |
| `/spizarnia` | Spiżarnia | Karmy z filtrowaniem (rodzaj) i wyszukiwaniem, stan +/−, oceny kotów, wyciszanie nieużywanych, formularz dodawania / edycji z walidacją |
| `/planer` | Planer | Tydzień × koty × (rano, wieczór), „Losuj menu”, ręczny wybór karmy, odhaczanie podanych |
| `/zadania` | Zadania i zakupy | Lista zadań z kategoriami i terminami, automatyczna lista zakupów |
| `/o-aplikacji` | O aplikacji | Opis i wersje frameworków – komponent serwerowy, dostępny bez logowania |

Każda strona pokazuje pasek ładowania w trakcie pobierania danych, a przy błędzie (np. serwer nie odpowiada) – komunikat z przyciskiem „Spróbuj ponownie” zamiast pustego ekranu. Po zapisie, usunięciu itp. pojawia się powiadomienie.

**Aplikacja na telefon (PWA):** na iPhonie Safari → Udostępnij → „Do ekranu początkowego”, na Androidzie przycisk „Zainstaluj” w banerze. Pełne PWA (praca offline) wymaga HTTPS – lokalnie działa na `localhost`.

## Bezpieczeństwo

### Audyt zależności

Wynik `npm audit` (grudzień 2026):

```
backend:   found 0 vulnerabilities
frontend:  found 0 vulnerabilities
```

**Komentarz:** brak znanych podatności w zależnościach backendu i frontendu. Audyt uruchamia się automatycznie w GitHub Actions przy każdym pushu (`npm audit --audit-level=high`), więc nowa podatność wysokiego ryzyka zatrzyma pipeline.

### Zastosowane zabezpieczenia

- **Walidacja po stronie serwera** (Zod) dla każdego endpointu – niezależnie od walidacji formularzy w interfejsie, bo frontend da się obejść (np. curlem). Niepoprawne dane → `400` z listą błędów po polsku.
- **Hasła** hashowane bcryptem z solą – nigdy nie są zapisywane ani zwracane jawnie.
- **Logowanie JWT** – token z czasem wygaśnięcia; sekret tylko w zmiennej środowiskowej, bez niego serwer nie startuje.
- **Autoryzacja** – każde zapytanie do bazy filtruje po `user_id`; cudze ID → `404` (nie da się nawet sprawdzić, czy element istnieje).
- **SQL injection** – wyłącznie zapytania parametryzowane (`?`).
- **Brute force** – limit 20 prób logowania na 15 minut na adres IP (express-rate-limit; `trust proxy` tylko dla proxy Next.js).
- **Nagłówki HTTP** – Helmet w API oraz `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` w Next.js; ukryte `X-Powered-By`.
- **Brak danych poufnych w repozytorium** – `.env` w `.gitignore`, w repo tylko `.env.example` bez wartości poufnych; historia commitów nie zawiera haseł ani kluczy.
- **XSS** – React domyślnie escapuje wyświetlane dane.
- **Błędy** – klient nie dostaje stack trace'ów; ten sam komunikat dla złego e-maila i hasła.
- **CORS** ograniczony do adresu frontendu, limit rozmiaru żądania 50 kB.
- **Docker** – kontenery działają jako użytkownik bez uprawnień root, backend nie jest wystawiony na zewnątrz (dostępny tylko przez frontend).

## Zrzuty ekranu

**Pulpit**

![Pulpit](docs/screenshots/pulpit.png)

**Szczegóły kota – strona dynamiczna `/koty/1`**

![Szczegóły kota](docs/screenshots/szczegoly-kota.png)

**Spiżarnia na telefonie**

<img src="docs/screenshots/telefon-spizarnia.png" alt="Spiżarnia na telefonie" width="320">

## Struktura projektu

```
mrrganizer/
├── backend/                      # Express + SQLite (API REST)
│   ├── src/
│   │   ├── app.js                # konfiguracja Express (middleware, routery)
│   │   ├── server.js             # start serwera
│   │   ├── db.js                 # schemat bazy + migracje
│   │   ├── schemas.js            # walidacja Zod
│   │   ├── planner.js            # algorytm „Losuj menu”
│   │   ├── middleware/           # auth (JWT), validate
│   │   └── routes/               # auth, cats, foods, meals, tasks, dashboard
│   └── tests/                    # Vitest + Supertest
├── frontend/                     # Next.js + Material UI
│   └── src/
│       ├── app/                  # routing Next.js (App Router)
│       │   ├── layout.jsx        # główny layout (komponent serwerowy)
│       │   ├── providers.jsx     # motyw MUI, logowanie (komponent kliencki)
│       │   ├── page.jsx          # /
│       │   ├── koty/[id]/        # /koty/[id] – strona dynamiczna
│       │   ├── spizarnia/ planer/ zadania/ o-aplikacji/
│       │   ├── error.jsx         # komunikat przy błędzie strony
│       │   └── not-found.jsx     # 404
│       ├── views/                # widoki stron (komponenty klienckie)
│       ├── components/           # komponenty wielokrotnego użytku (CatFace, FoodIcon, …)
│       ├── lib/                  # klient API, logowanie, powiadomienia, utils
│       └── test/                 # Vitest + Testing Library
├── docs/screenshots/             # zrzuty ekranu do README
├── .github/workflows/testy.yml   # GitHub Actions
└── docker-compose.yml
```
