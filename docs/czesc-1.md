# Część 1 – Aplikacja i API REST (25 pkt)

Warstwa serwerowa: **API REST w Express** z bazą **SQLite**. Cały kod tej części jest w folderze [`backend/`](../backend).

[← README](../README.md) · [Część 2 →](czesc-2.md)

## Wymagania minimalne

| Wymaganie | Gdzie w projekcie |
|---|---|
| ✅ Projekt w repozytorium Git z plikiem README | [`README.md`](../README.md) |
| ✅ Pełny CRUD na zasobie: lista, jeden element, dodanie, edycja, usunięcie | Karmy: [`backend/src/routes/foods.js`](../backend/src/routes/foods.js) (`GET /api/foods`, `GET /api/foods/:id`, `POST`, `PUT`, `DELETE`) |
| ✅ Poprawne metody HTTP i kody odpowiedzi (200, 201, 204, 400, 404) | Te same pliki w [`backend/src/routes/`](../backend/src/routes); kody opisane w [README → API](../README.md#api) |
| ✅ Walidacja danych – niepoprawne dane odrzucone z czytelnym komunikatem | Schematy Zod: [`backend/src/schemas.js`](../backend/src/schemas.js), middleware: [`backend/src/middleware/validate.js`](../backend/src/middleware/validate.js) → `400` z listą błędów po polsku |
| ✅ Dane zapisywane trwale (po restarcie nie znikają) | SQLite w pliku `data/mrrganizer.db`, schemat: [`backend/src/db.js`](../backend/src/db.js) |

## Elementy dodatkowe

| Element | Gdzie w projekcie |
|---|---|
| ✅ Drugi zasób powiązany z pierwszym | Koty ([`cats.js`](../backend/src/routes/cats.js)) powiązane z karmami przez oceny (`PUT /api/foods/:id/rating`); do tego posiłki ([`meals.js`](../backend/src/routes/meals.js)) i zadania ([`tasks.js`](../backend/src/routes/tasks.js)) |
| ✅ Filtrowanie i wyszukiwanie po stronie API | `GET /api/foods?type=mokra&q=feringa` w [`foods.js`](../backend/src/routes/foods.js); plan karmienia w zakresie dat `GET /api/meals?start=&end=` |
| ➖ Stronicowanie | nie zrobione |

## Co oddaję

- Tag **`czesc-1`**
- W README: [lista endpointów](../README.md#endpointy), [przykład żądania i odpowiedzi](../README.md#przykład-dodanie-karmy), [instrukcja uruchomienia](../README.md#instalacja-i-uruchomienie)

## Jak to sprawdzić

```bash
cd backend
cp .env.example .env      # uzupełnij JWT_SECRET
npm install
npm run seed              # konto demo: demo@mrrganizer.pl / demo1234
npm run dev               # API: http://localhost:4000/api/health
```
