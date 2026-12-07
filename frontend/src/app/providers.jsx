'use client';
// Komponent KLIENCKI z "dostawcami" dla całej aplikacji:
//  - AppRouterCacheProvider – style Material UI (Emotion) poprawnie renderowane przez Next.js,
//  - ThemeProvider – nasz motyw (kolory, czcionki),
//  - AuthProvider – zalogowany użytkownik, NotifyProvider – powiadomienia.
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from '../theme.js';
import { AuthProvider } from '../lib/auth.jsx';
import { NotifyProvider } from '../lib/notify.jsx';
import AppShell from '../components/AppShell.jsx';

export default function Providers({ children }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider>
          <NotifyProvider>
            <AppShell>{children}</AppShell>
          </NotifyProvider>
        </AuthProvider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
