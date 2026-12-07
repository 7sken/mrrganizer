// /koty/[id] – STRONA DYNAMICZNA z parametrem, np. /koty/3
// Komponent serwerowy: odczytuje parametr z adresu (params) i przekazuje go do widoku klienckiego,
// który pobiera dane z API (token logowania jest tylko w przeglądarce).
import CatDetailView from '../../../views/CatDetailView.jsx';

export const metadata = { title: 'Szczegóły kota' };

export default async function Page({ params }) {
  const { id } = await params;
  return <CatDetailView id={id} />;
}
