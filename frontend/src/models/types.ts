export type MealType = 'Breakfast' | 'Lunch' | 'Evening Snack' | 'Dinner';

export interface Settings {
  caloriesGoal: number;
  proteinGoal: number;
  waterGoal: number;
  currentWeight: number;
  targetWeight: number;
}

export interface MealEntry {
  id: string;
  createdAt: string;
  mealType: MealType;
  foodName: string;
  servingLabel: string;
  quantity: number;
  caloriesPerServing: number;
  proteinPerServing: number;
  totalCalories: number;
  totalProtein: number;
}

export interface DayRecord {
  dateKey: string;
  meals: MealEntry[];
  waterLitres: number;
  weight: number | null;
}

export interface PresetFood {
  id: string;
  name: string;
  servingLabel: string;
  caloriesPerServing: number;
  proteinPerServing: number;
}

export interface AppData {
  schemaVersion: number;
  settings: Settings;
  days: Record<string, DayRecord>;
}

export type ViewId = 'today' | 'history' | 'settings';
