// Strona główna "/" – komponent serwerowy, który osadza kliencki widok pulpitu.
import DashboardView from '../views/DashboardView.jsx';

// Tytuł strony głównej = domyślny tytuł z layout.jsx

export default function Page() {
  return <DashboardView />;
}
