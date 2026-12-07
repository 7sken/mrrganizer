'use client';
// Granica błędów Next.js: jeśli któraś strona się wysypie, zamiast białego ekranu
// użytkownik widzi komunikat i przycisk "Spróbuj ponownie".
import { ErrorState } from '../components/common.jsx';

export default function Error({ error, reset }) {
  return <ErrorState message={`Coś poszło nie tak: ${error?.message || 'nieznany błąd'}`} onRetry={reset} />;
}
