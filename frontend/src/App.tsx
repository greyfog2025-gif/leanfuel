import { AppProvider, useApp } from './app/AppContext';
import { BottomNav } from './components/BottomNav';
import { MealForm } from './components/MealForm';
import { HistoryPage } from './pages/HistoryPage';
import { SettingsPage } from './pages/SettingsPage';
import { TodayPage } from './pages/TodayPage';
import './styles/global.css';

function AppShell() {
  const {
    loading,
    error,
    view,
    setView,
    mealSheetOpen,
    closeMealSheet,
    addMeal,
  } = useApp();

  if (loading) {
    return <div className="loading">Loading LeanFuel…</div>;
  }

  return (
    <div className="app">
      {error && view !== 'settings' && <div className="error-banner">{error}</div>}

      {view === 'today' && <TodayPage />}
      {view === 'history' && <HistoryPage />}
      {view === 'settings' && <SettingsPage />}

      <BottomNav view={view} onChange={setView} />

      <MealForm open={mealSheetOpen} onClose={closeMealSheet} onSave={addMeal} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
