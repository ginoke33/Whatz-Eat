
export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface Recipe {
  id: string;
  title: string;
  photoUrl: string;
  servings: number;
  prepTime: number; // in minutes
  cookTime: number; // in minutes
  ingredients: Ingredient[];
  instructions: string[];
  tags: string[];
  lastEatenDate: Date | null;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
}

export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface PlannedMeal {
  id: string;
  recipeId: string;
  day: DayOfWeek;
  completed: boolean;
}
