'use client';
// Szczegóły jednego kota – strona dynamiczna /koty/[id]
// Pokazuje: wygląd i dane kota, jego oceny karm, plan karmienia na 7 dni i przypisane zadania.
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Box, Card, CardContent, Typography, Button, Chip, Stack, LinearProgress, List, ListItem,
  ListItemIcon, ListItemText,
} from '@mui/material';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import CatFace from '../components/CatFace.jsx';
import CatEditor from '../components/CatEditor.jsx';
import FoodIcon from '../components/FoodIcon.jsx';
import { SectionCard, ErrorState } from '../components/common.jsx';
import { useData } from '../lib/useData.js';
import { api } from '../lib/api.js';
import { useNotify, useSafeAction } from '../lib/notify.jsx';
import {
  catAge, todayIso, addDays, formatDay, relativeDays, RATINGS, TASK_CATEGORIES, PATTERNS, ACCESSORIES,
} from '../lib/utils.js';

export default function CatDetailView({ id }) {
  const router = useRouter();
  const notify = useNotify();
  const safe = useSafeAction();
  const today = todayIso();
  const weekEnd = addDays(today, 6);

  const { data: cat, loading, error, reload } = useData(`/cats/${id}`);
  const { data: foods } = useData('/foods', []);
  const { data: meals } = useData(`/meals?start=${today}&end=${weekEnd}`, []);
  const { data: tasks } = useData('/tasks', []);
  const [editing, setEditing] = useState(false);

  if (loading) return <LinearProgress />;
  if (error) {
    return (
      <Stack spacing={2}>
        <Button component={Link} href="/koty" startIcon={<ArrowBackRoundedIcon />} sx={{ alignSelf: 'flex-start' }}>
          Wszystkie koty
        </Button>
        <ErrorState message={error} onRetry={reload} />
      </Stack>
    );
  }

  const catId = cat.id;
  // karmy pogrupowane wg oceny tego kota: 😻 → 😼 → 🙀 → bez oceny
  const rated = [3, 2, 1].map((r) => ({
    rating: RATINGS.find((x) => x.value === r),
    foods: foods.filter((f) => f.ratings?.[catId] === r),
  }));
  const unrated = foods.filter((f) => f.active && f.ratings?.[catId] == null);
  const catMeals = meals.filter((m) => m.cat_id === catId);
  const catTasks = tasks.filter((t) => t.cat_id === catId && !t.done);

  const save = async (body) => {
    await api.put(`/cats/${catId}`, body);
    notify('Zapisano zmiany');
    setEditing(false);
    reload();
  };

  const remove = safe(async () => {
    if (!window.confirm(`Na pewno usunąć ${cat.name}? Plan karmienia i oceny tego kota też znikną.`)) return;
    await api.del(`/cats/${catId}`);
    notify('Usunięto kota', 'info');
    router.push('/koty');
  });

  return (
    <Stack spacing={3}>
      <Button component={Link} href="/koty" startIcon={<ArrowBackRoundedIcon />} sx={{ alignSelf: 'flex-start' }}>
        Wszystkie koty
      </Button>

      <Card sx={{ background: 'linear-gradient(135deg, #ffe7d9 0%, #f3e9ff 100%)' }}>
        <CardContent sx={{ display: 'flex', gap: 3, alignItems: 'center', flexDirection: { xs: 'column', sm: 'row' } }}>
          <CatFace avatar={cat.avatar} size={190} name={cat.name} />
          <Box sx={{ flexGrow: 1, textAlign: { xs: 'center', sm: 'left' } }}>
            <Typography variant="h4">{cat.name}</Typography>
            <Stack direction="row" spacing={1} sx={{ my: 1.5, flexWrap: 'wrap', rowGap: 1, justifyContent: { xs: 'center', sm: 'flex-start' } }}>
              {cat.birth_date && <Chip label={`🎂 ${catAge(cat.birth_date)}`} />}
              {cat.weight_kg && <Chip label={`⚖️ ${cat.weight_kg} kg`} />}
              <Chip variant="outlined" label={PATTERNS.find((p) => p.value === cat.avatar.pattern)?.label} />
              {cat.avatar.accessory !== 'brak' && (
                <Chip variant="outlined" label={ACCESSORIES.find((a) => a.value === cat.avatar.accessory)?.label} />
              )}
            </Stack>
            <Stack direction="row" spacing={1} sx={{ justifyContent: { xs: 'center', sm: 'flex-start' } }}>
              <Button variant="contained" startIcon={<EditRoundedIcon />} onClick={() => setEditing(true)}>Edytuj</Button>
              <Button color="error" startIcon={<DeleteOutlineRoundedIcon />} onClick={remove}>Usuń</Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, alignItems: 'start' }}>
        <SectionCard title="Gust kulinarny" emoji="🍽️"
          action={<Button size="small" component={Link} href="/spizarnia">Oceń w spiżarni</Button>}>
          {rated.every((g) => g.foods.length === 0) ? (
            <Typography color="text.secondary">{cat.name} nie ocenił(a) jeszcze żadnej karmy.</Typography>
          ) : (
            <Stack spacing={1.5}>
              {rated.filter((g) => g.foods.length).map((g) => (
                <Box key={g.rating.value}>
                  <Typography sx={{ fontWeight: 800, mb: 0.5 }}>{g.rating.emoji} {g.rating.label}</Typography>
                  <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
                    {g.foods.map((f) => (
                      <Chip key={f.id} icon={<FoodIcon type={f.type} brand={f.brand} size={20} />} label={`${f.brand} – ${f.flavor}`} />
                    ))}
                  </Stack>
                </Box>
              ))}
            </Stack>
          )}
          {unrated.length > 0 && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
              Jeszcze bez oceny: {unrated.map((f) => `${f.brand} ${f.flavor}`).join(', ')}
            </Typography>
          )}
        </SectionCard>

        <SectionCard title="Menu na 7 dni" emoji="📅"
          action={<Button size="small" component={Link} href="/planer">Planer</Button>}>
          {catMeals.length === 0 ? (
            <Typography color="text.secondary">Brak planu. W Planerze kliknij „Losuj menu”.</Typography>
          ) : (
            <List dense disablePadding>
              {catMeals.map((m) => (
                <ListItem key={m.id} disableGutters>
                  <ListItemIcon sx={{ minWidth: 40 }}><FoodIcon type={m.type} brand={m.brand} size={28} /></ListItemIcon>
                  <ListItemText
                    primary={`${formatDay(m.date)} · ${m.slot === 'rano' ? '☀️ rano' : '🌙 wieczór'}`}
                    secondary={`${m.brand} – ${m.flavor}`}
                    sx={{ opacity: m.served ? 0.55 : 1, textDecoration: m.served ? 'line-through' : 'none' }}
                    slotProps={{ primary: { sx: { fontWeight: 700 } } }}
                  />
                </ListItem>
              ))}
            </List>
          )}
        </SectionCard>

        <SectionCard title="Zadania" emoji="📌"
          action={<Button size="small" component={Link} href="/zadania">Wszystkie</Button>}>
          {catTasks.length === 0 ? (
            <Typography color="text.secondary">Brak zadań dla {cat.name}. 😺</Typography>
          ) : (
            <Stack spacing={1}>
              {catTasks.map((t) => (
                <Box key={t.id} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <span>{TASK_CATEGORIES[t.category]?.emoji}</span>
                  <Typography sx={{ flexGrow: 1, fontWeight: 600 }}>{t.title}</Typography>
                  {t.due_date && (
                    <Chip size="small" label={relativeDays(t.due_date, today)}
                      color={t.due_date < today ? 'error' : t.due_date === today ? 'warning' : 'default'} />
                  )}
                </Box>
              ))}
            </Stack>
          )}
        </SectionCard>
      </Box>

      <CatEditor open={editing} cat={cat} onClose={() => setEditing(false)} onSave={save} />
    </Stack>
  );
}
