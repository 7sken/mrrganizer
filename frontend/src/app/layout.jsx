// Główny layout aplikacji – KOMPONENT SERWEROWY (brak 'use client').
// Renderuje się na serwerze: ustawia <html>, metadane (tytuł, PWA, ikony) i ładuje czcionki.
// Wszystko, co interaktywne (logowanie, motyw MUI, nawigacja), jest w <Providers> – komponencie klienckim.
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import '@fontsource/modak/400.css';
import Providers from './providers.jsx';

export const metadata = {
  title: {
    default: 'Mrrganizer – kocia spiżarnia i planer',
    template: '%s · Mrrganizer', // np. "Spiżarnia · Mrrganizer"
  },
  description: 'Spiżarnia karm, oceny kotów, plan karmienia i zadania.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
  // PWA na iPhonie: pełny ekran po dodaniu do ekranu początkowego
  appleWebApp: {
    capable: true,
    title: 'Mrrganizer',
    statusBarStyle: 'default',
  },
};

export const viewport = {
  themeColor: '#fff8f1',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
