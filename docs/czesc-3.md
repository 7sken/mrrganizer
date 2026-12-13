# Część 3 – Testy, bezpieczeństwo i uruchomienie (25 pkt)

Testy w **Vitest** (framework testowy, kategoria C), zabezpieczenia i wersja produkcyjna.

[← Część 2](czesc-2.md) · [README](../README.md)

## Wymagania minimalne

| Wymaganie | Gdzie w projekcie |
|---|---|
| ✅ Co najmniej 5 testów, które przechodzą | **72 testy**: 47 w [`backend/tests/`](../backend/tests), 25 w [`frontend/src/test/`](../frontend/src/test) |
| ✅ Dodanie, edycja, usunięcie, błąd walidacji | [`backend/tests/cats-foods.test.js`](../backend/tests/cats-foods.test.js) |
| ✅ Scenariusz negatywny | Złe dane → `400`, brak tokenu → `401`, cudze dane → `404`, SQL injection – [`auth.test.js`](../backend/tests/auth.test.js), [`cats-foods.test.js`](../backend/tests/cats-foods.test.js); błąd formularza – [`AuthView.test.jsx`](../frontend/src/test/AuthView.test.jsx) |
| ✅ `.env` w `.gitignore`, w repo `.env.example` bez wartości poufnych | [`.gitignore`](../.gitignore), [`.env.example`](../.env.example), [`backend/.env.example`](../backend/.env.example) |
| ✅ Brak haseł i kluczy w repo (także w historii) | Sekret JWT tylko w `.env`; bez niego serwer nie startuje – [`backend/src/config.js`](../backend/src/config.js) |
| ✅ Walidacja po stronie serwera | Zod: [`backend/src/schemas.js`](../backend/src/schemas.js) – niezależnie od walidacji w interfejsie |
| ✅ Audyt zależności z komentarzem | `npm audit`: 0 podatności – [README → Audyt](../README.md#audyt-zależności) |
| ✅ Wersja produkcyjna | `next build` + `next start` (frontend), `npm start` (backend); Docker – [`docker-compose.yml`](../docker-compose.yml) |
| ✅ Uzupełnione README | [`README.md`](../README.md) wg rozdziału 12 |

## Elementy dodatkowe

| Element | Gdzie w projekcie |
|---|---|
| ✅ Logowanie, strony tylko po zalogowaniu | JWT + bcrypt: [`backend/src/routes/auth.js`](../backend/src/routes/auth.js); bramka w interfejsie: [`AppShell.jsx`](../frontend/src/components/AppShell.jsx) |
| ✅ Testy po każdym commicie (GitHub Actions) | [`.github/workflows/testy.yml`](../.github/workflows/testy.yml) – testy, build i audyt; [wyniki](https://github.com/7sken/mrrganizer/actions) |
| ✅ Uruchomienie w kontenerze Docker | [`docker-compose.yml`](../docker-compose.yml), Dockerfile w `backend/` i `frontend/` |

## Co oddaję

- Tag **`czesc-3`**
- Kompletne [README](../README.md)

## Jak to sprawdzić

```bash
cd backend  && npm test     # 47 passed
cd frontend && npm test     # 25 passed
cd frontend && npm run build && npm start
```
