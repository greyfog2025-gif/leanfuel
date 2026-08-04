import type { PresetFood } from '../models/types';

export const PRESET_FOODS: PresetFood[] = [
  { id: 'egg', name: 'Boiled Egg', servingLabel: '1 egg', caloriesPerServing: 78, proteinPerServing: 6.3 },
  { id: 'roti', name: 'Roti', servingLabel: '1 medium roti', caloriesPerServing: 100, proteinPerServing: 3.0 },
  { id: 'chicken', name: 'Chicken Breast', servingLabel: '100 g cooked', caloriesPerServing: 165, proteinPerServing: 31.0 },
  { id: 'paneer', name: 'Paneer', servingLabel: '100 g', caloriesPerServing: 265, proteinPerServing: 18.0 },
  { id: 'curd', name: 'Curd', servingLabel: '100 g', caloriesPerServing: 61, proteinPerServing: 3.5 },
  { id: 'banana', name: 'Banana', servingLabel: '1 medium', caloriesPerServing: 105, proteinPerServing: 1.3 },
  { id: 'rice', name: 'Cooked Rice', servingLabel: '100 g cooked', caloriesPerServing: 130, proteinPerServing: 2.7 },
  { id: 'soya', name: 'Soya Chunks', servingLabel: '50 g dry', caloriesPerServing: 173, proteinPerServing: 26.0 },
];

export const CUSTOM_FOOD_ID = 'custom';
