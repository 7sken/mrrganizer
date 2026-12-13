# Część 2 – Interfejs użytkownika (30 pkt)

Interfejs w **Next.js** (framework aplikacji, kategoria A) z **Material UI** (framework UI, kategoria B), połączony z API z części 1. Kod tej części jest w folderze [`frontend/`](../frontend).

[← Część 1](czesc-1.md) · [README](../README.md) · [Część 3 →](czesc-3.md)

## Wymagania minimalne

| Wymaganie | Gdzie w projekcie |
|---|---|
| ✅ Co najmniej 3 strony z nawigacją | Routing plikowy Next.js: [`frontend/src/app/`](../frontend/src/app) – `/`, `/koty`, `/spizarnia`, `/planer`, `/zadania`, `/o-aplikacji`; nawigacja: [`Layout.jsx`](../frontend/src/components/Layout.jsx) |
| ✅ Strona dynamiczna z parametrem | **`/koty/[id]`** – [`frontend/src/app/koty/[id]/page.jsx`](../frontend/src/app/koty/%5Bid%5D/page.jsx) + widok [`CatDetailView.jsx`](../frontend/src/views/CatDetailView.jsx) |
| ✅ Komponenty wielokrotnego użytku | [`frontend/src/components/`](../frontend/src/components) – `CatFace` (kocia mordka SVG), `FoodIcon`, `CatEditor`, `FoodDialog`, `ErrorState`, `EmptyState`… |
| ✅ Formularz z walidacją w interfejsie | Karma: `validateFood` w [`FoodDialog.jsx`](../frontend/src/components/FoodDialog.jsx); logowanie: `validateAuth` w [`AuthView.jsx`](../frontend/src/views/AuthView.jsx) – komunikaty przy polach, blokada wysłania |
| ✅ Pobieranie, dodawanie, edycja i usuwanie przez API | Klient API: [`frontend/src/lib/api.js`](../frontend/src/lib/api.js); spiżarnia: [`PantryView.jsx`](../frontend/src/views/PantryView.jsx) |
| ✅ Komunikaty przy ładowaniu i błędach | Pasek ładowania na każdej stronie; `ErrorState` w [`common.jsx`](../frontend/src/components/common.jsx); [`app/error.jsx`](../frontend/src/app/error.jsx), [`app/not-found.jsx`](../frontend/src/app/not-found.jsx) |
| ✅ Wygląd z frameworka UI, responsywny | Material UI: siatka i breakpointy `xs/sm/md`, na telefonie dolne menu (`BottomNavigation`) – [zrzut z telefonu](screenshots/telefon-spizarnia.png) |

## Elementy dodatkowe

| Element | Gdzie w projekcie |
|---|---|
| ✅ Wyszukiwanie i filtrowanie listy | Spiżarnia: zakładki rodzaju + wyszukiwarka – [`PantryView.jsx`](../frontend/src/views/PantryView.jsx) |
| ✅ Potwierdzenie przed usunięciem | Usuwanie kota i karmy (`window.confirm`) |
| ✅ Powiadomienia o powodzeniu | [`frontend/src/lib/notify.jsx`](../frontend/src/lib/notify.jsx) (np. „Dodano do spiżarni”) |
| ✅ Własny motyw | [`frontend/src/theme.js`](../frontend/src/theme.js) – kolory, czcionki Nunito i Modak, zaokrąglenia |

## Co oddaję

- Tag **`czesc-2`**
- W README: [opis stron aplikacji](../README.md#strony-aplikacji) i [3 zrzuty ekranu](../README.md#zrzuty-ekranu), w tym z telefonu

## Zrzuty ekranu

| Pulpit | Strona dynamiczna `/koty/1` | Telefon |
|---|---|---|
| ![Pulpit](screenshots/pulpit.png) | ![Szczegóły kota](screenshots/szczegoly-kota.png) | ![Telefon](screenshots/telefon-spizarnia.png) |
