import type { MealEntry } from '../models/types';

interface MealListProps {
  meals: MealEntry[];
  onDelete: (mealId: string) => void;
}

export function MealList({ meals, onDelete }: MealListProps) {
  if (!meals.length) {
    return (
      <section className="card">
        <div className="empty">No meals added yet.</div>
      </section>
    );
  }

  return (
    <section className="card">
      {meals.map((meal) => (
        <div className="meal" key={meal.id}>
          <div>
            <div className="meal-name">{meal.foodName}</div>
            <div className="meal-sub">
              {meal.mealType} · {meal.quantity} × {meal.servingLabel}
            </div>
          </div>
          <div className="meal-kcal">
            {Math.round(meal.totalCalories)} kcal
            <div className="meal-sub">{meal.totalProtein.toFixed(1)}g protein</div>
            <button type="button" className="delete" onClick={() => onDelete(meal.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
