'use client';
// Strona 404 – adres, którego nie ma w aplikacji
import Link from 'next/link';
import { Button } from '@mui/material';
import { EmptyState } from '../components/common.jsx';

export default function NotFound() {
  return (
    <>
      <EmptyState text="404 – tu nie ma żadnej miski. Ta strona nie istnieje." mood="sad" />
      <Button component={Link} href="/" sx={{ mt: 2 }}>← Wróć na pulpit</Button>
    </>
  );
}
