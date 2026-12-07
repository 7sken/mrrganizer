import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NotifyProvider } from '../lib/notify.jsx';
import CatDetailView from '../views/CatDetailView.jsx';
import { ErrorState } from '../components/common.jsx';

// Next.js router w testach nie istnieje – podmieniamy go atrapą
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));

const CAT = { id: 3, name: 'Luna', birth_date: null, weight_kg: 3.6, avatar: { pattern: 'jednolity', accessory: 'brak' } };
const FOODS = [
  { id: 1, brand: 'Feringa', flavor: 'Łosoś', type: 'mokra', active: true, ratings: { 3: 3 } },
  { id: 2, brand: "MAC's", flavor: 'Kaczka', type: 'mokra', active: true, ratings: { 3: 1 } },
];

const json = (body, status = 200) => new Response(JSON.stringify(body), { status });

function mockApi(catResponse) {
  vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
    if (url.startsWith('/api/cats/')) return catResponse();
    if (url.startsWith('/api/foods')) return json(FOODS);
    if (url.startsWith('/api/tasks')) return json([{ id: 9, title: 'Szczepienie', category: 'weterynarz', cat_id: 3, done: false, due_date: null }]);
    return json([]);
  });
}

const renderView = (id = '3') =>
  render(
    <NotifyProvider>
      <CatDetailView id={id} />
    </NotifyProvider>
  );

describe('Strona dynamiczna /koty/[id]', () => {
  beforeEach(() => vi.restoreAllMocks());

  it('pobiera kota po id z adresu i pokazuje jego dane, gust i zadania', async () => {
    mockApi(() => json(CAT));
    renderView('3');

    expect(await screen.findByRole('heading', { name: 'Luna' })).toBeInTheDocument();
    expect(globalThis.fetch).toHaveBeenCalledWith('/api/cats/3', expect.anything());
    expect(screen.getByText('Feringa – Łosoś')).toBeInTheDocument(); // 😻 uwielbia
    expect(screen.getByText("MAC's – Kaczka")).toBeInTheDocument(); // 🙀 nie tknął
    expect(screen.getByText('Szczepienie')).toBeInTheDocument();
  });

  it('dla nieistniejącego kota pokazuje komunikat błędu zamiast pustej strony', async () => {
    mockApi(() => json({ error: 'Nie znaleziono kota' }, 404));
    renderView('999');

    expect(await screen.findByText('Nie znaleziono kota')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Spróbuj ponownie' })).toBeInTheDocument();
  });
});

describe('ErrorState', () => {
  it('pokazuje komunikat i pozwala spróbować ponownie', async () => {
    const retry = vi.fn();
    render(<ErrorState message="Serwer nie odpowiada" onRetry={retry} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Serwer nie odpowiada');
    await userEvent.click(screen.getByRole('button', { name: 'Spróbuj ponownie' }));
    expect(retry).toHaveBeenCalledOnce();
  });
});
