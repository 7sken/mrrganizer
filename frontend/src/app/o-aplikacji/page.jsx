// /o-aplikacji – czysty KOMPONENT SERWEROWY.
// Nie ma tu 'use client', stanu ani hooków: strona jest renderowana na serwerze (przy `next build`
// nawet z góry, statycznie), do przeglądarki trafia gotowy HTML, a nie kod tego komponentu. Dostępna bez logowania.
// Wersje frameworków czytamy wprost z package.json – też po stronie serwera.
import { Card, CardContent, Typography, Stack, Chip, Box } from '@mui/material';
import pkg from '../../../package.json';

export const metadata = { title: 'O aplikacji' };

const version = (name) => (pkg.dependencies[name] || pkg.devDependencies[name] || '').replace(/^[\^~]/, '');

const FRAMEWORKS = [
  { name: 'Next.js', pkg: 'next', category: 'A – aplikacja', role: 'routing oparty na plikach, layouty, strony, serwer produkcyjny, proxy /api' },
  { name: 'Material UI', pkg: '@mui/material', category: 'B – UI', role: 'komponenty, siatka, motyw, responsywność' },
  { name: 'Vitest', pkg: 'vitest', category: 'C – testy', role: 'testy jednostkowe i komponentów (frontend + backend)' },
];

const FEATURES = [
  '🥫 Spiżarnia karm: stan, daty ważności, ceny, lista zakupów',
  '😻 Oceny kotów dla każdej karmy',
  '🎲 Planer karmienia z losowaniem menu',
  '📝 Zadania: weterynarz, żwirek, odrobaczanie',
  '🐱 Kreator wyglądu kota (interaktywne SVG)',
  '📱 Instalacja na telefonie jako aplikacja (PWA)',
];

export default function AboutPage() {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4">O aplikacji</Typography>
        <Typography color="text.secondary" sx={{ fontWeight: 600 }}>
          Mrrganizer – kocia spiżarnia i planer dla właścicieli kotów, którzy kupują dużo różnych karm.
        </Typography>
      </Box>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 1 }}>Co potrafi</Typography>
          <Stack spacing={0.5}>
            {FEATURES.map((f) => <Typography key={f}>{f}</Typography>)}
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 1.5 }}>Z czego jest zbudowana</Typography>
          <Stack spacing={1.5}>
            {FRAMEWORKS.map((f) => (
              <Box key={f.name}>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                  <Typography sx={{ fontWeight: 800 }}>{f.name}</Typography>
                  <Chip size="small" label={`v${version(f.pkg)}`} />
                  <Chip size="small" variant="outlined" label={f.category} />
                </Box>
                <Typography variant="body2" color="text.secondary">{f.role}</Typography>
              </Box>
            ))}
            <Typography variant="body2" color="text.secondary">
              Backend: Express (Node.js) + SQLite – API REST, do którego Next.js przekazuje zapytania /api.
            </Typography>
          </Stack>
        </CardContent>
      </Card>

      <Typography variant="caption" color="text.secondary">
        Ta strona jest komponentem serwerowym – wyrenderowała się na serwerze, a jej kod nie jest wysyłany do przeglądarki.
      </Typography>
    </Stack>
  );
}
