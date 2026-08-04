import type { DayRecord, MealEntry, Settings } from '../models/types';

export function mealTotals(meals: MealEntry[]) {
  return meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.totalCalories,
      protein: acc.protein + meal.totalProtein,
    }),
    { calories: 0, protein: 0 }
  );
}

export function caloriesRemaining(settings: Settings, consumed: number) {
  return settings.caloriesGoal - consumed;
}

export function isOverCalorieGoal(settings: Settings, consumed: number) {
  return consumed > settings.caloriesGoal;
}

export function progressPercent(consumed: number, goal: number) {
  if (goal <= 0) return 0;
  return Math.min(100, (consumed / goal) * 100);
}

export function applyWaterDelta(current: number, delta: number) {
  return Math.max(0, Math.round((current + delta) * 100) / 100);
}

export function dayTotals(day: DayRecord) {
  return mealTotals(day.meals);
}

export function calculateMealTotals(caloriesPerServing: number, proteinPerServing: number, quantity: number) {
  return {
    totalCalories: caloriesPerServing * quantity,
    totalProtein: proteinPerServing * quantity,
  };
}
