'use client';
// "Bramka" aplikacji: niezalogowany widzi ekran logowania, zalogowany – układ z nawigacją.
// Strony z listy PUBLIC (np. /o-aplikacji) są dostępne bez logowania.
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Box, CircularProgress, Container, Button } from '@mui/material';
import { useAuth } from '../lib/auth.jsx';
import Layout from './Layout.jsx';
import AuthView from '../views/AuthView.jsx';
import InstallPrompt from './InstallPrompt.jsx';
import { ErrorState } from './common.jsx';

const PUBLIC = ['/o-aplikacji'];

export default function AppShell({ children }) {
  const { user, loading, authError, retry } = useAuth();
  const pathname = usePathname();

  // PWA: service worker tylko w wersji produkcyjnej (next build + next start)
  useEffect(() => {
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'grid', placeItems: 'center', height: '100vh' }} aria-label="Ładowanie">
        <CircularProgress />
      </Box>
    );
  }

  if (authError && !user) {
    return (
      <Container maxWidth="sm" sx={{ py: 6 }}>
        <ErrorState message={authError} onRetry={retry} />
      </Container>
    );
  }

  if (!user && PUBLIC.includes(pathname)) {
    return (
      <Container maxWidth="md" sx={{ py: 3 }}>
        <Button component={Link} href="/" sx={{ mb: 2 }}>← Zaloguj się</Button>
        {children}
      </Container>
    );
  }

  if (!user) {
    return (
      <>
        <AuthView />
        <InstallPrompt />
      </>
    );
  }

  return (
    <Layout>
      {children}
      <InstallPrompt />
    </Layout>
  );
}
