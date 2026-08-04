import { useApp } from '../app/AppContext';
import { getDayOrDefault } from '../services/api';
import { dayTotals } from '../utils/calculations';
import { formatDisplayDate } from '../utils/dates';
import { MealList } from '../components/MealList';
import { ProgressCard } from '../components/ProgressCard';
import { WaterControls } from '../components/WaterControls';

export function TodayPage() {
  const { data, todayKey, openMealSheet, removeMeal, logWater } = useApp();
  const day = getDayOrDefault(data, todayKey);
  const totals = dayTotals(day);

  return (
    <>
      <header>
        <div>
          <h1 className="brand">LeanFuel</h1>
          <div className="date">{formatDisplayDate()}</div>
        </div>
      </header>

      <ProgressCard
        consumedCalories={totals.calories}
        consumedProtein={totals.protein}
        waterLitres={day.waterLitres}
        settings={data.settings}
      />

      <WaterControls onAdd={(delta) => logWater(delta)} />

      <div className="section-title">
        <h2>Today&apos;s meals</h2>
        <button type="button" className="link-btn" onClick={openMealSheet}>
          Add meal
        </button>
      </div>

      <MealList meals={day.meals} onDelete={(id) => removeMeal(id)} />

      <button type="button" className="fab" onClick={openMealSheet}>
        ＋ Add Meal
      </button>
    </>
  );
}
