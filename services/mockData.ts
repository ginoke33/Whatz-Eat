import { Recipe, InventoryItem } from '../types';

export const mockRecipes: Recipe[] = [
  {
    id: '1',
    title: 'Classic Spaghetti Carbonara',
    photoUrl: 'https://source.unsplash.com/800x600/?carbonara,pasta',
    servings: 4,
    prepTime: 15,
    cookTime: 20,
    ingredients: [
      { name: 'Spaghetti', quantity: 400, unit: 'g' },
      { name: 'Guanciale', quantity: 150, unit: 'g' },
      { name: 'Large Eggs', quantity: 4, unit: 'pcs' },
      { name: 'Pecorino Romano Cheese', quantity: 50, unit: 'g' },
      { name: 'Black Pepper', quantity: 1, unit: 'tsp' },
    ],
    instructions: [
      'Boil pasta in salted water.',
      'Meanwhile, fry guanciale until crisp.',
      'In a bowl, whisk eggs and cheese.',
      'Drain pasta, reserving some water. Mix everything together off heat.',
      'Season with black pepper and serve immediately.'
    ],
    tags: ['Italian', 'Weeknight', 'Favorite'],
    lastEatenDate: new Date(new Date().setDate(new Date().getDate() - 5)),
  },
  {
    id: '2',
    title: 'Spicy Thai Green Curry',
    photoUrl: 'https://source.unsplash.com/800x600/?thai+green+curry',
    servings: 4,
    prepTime: 20,
    cookTime: 25,
    ingredients: [
      { name: 'Chicken Breast', quantity: 500, unit: 'g' },
      { name: 'Green Curry Paste', quantity: 2, unit: 'tbsp' },
      { name: 'Coconut Milk', quantity: 400, unit: 'ml' },
      { name: 'Bamboo Shoots', quantity: 200, unit: 'g' },
      { name: 'Thai Basil', quantity: 1, unit: 'cup' },
      { name: 'Fish Sauce', quantity: 1, unit: 'tbsp' },
      { name: 'Sugar', quantity: 1, unit: 'tsp' },
    ],
    instructions: [
        'Sauté curry paste until fragrant.',
        'Add chicken and cook until browned.',
        'Pour in coconut milk and bring to a simmer.',
        'Add bamboo shoots, fish sauce, and sugar. Simmer for 10 minutes.',
        'Stir in Thai basil and serve with rice.'
    ],
    tags: ['Thai', 'Spicy', 'Dinner'],
    lastEatenDate: new Date(new Date().setDate(new Date().getDate() - 100)),
  },
  {
    id: '3',
    title: 'Keto Avocado Brownies',
    photoUrl: 'https://source.unsplash.com/800x600/?avocado+brownies,dessert',
    servings: 12,
    prepTime: 10,
    cookTime: 30,
    ingredients: [
      { name: 'Avocado', quantity: 2, unit: 'pcs' },
      { name: 'Erythritol', quantity: 1, unit: 'cup' },
      { name: 'Cocoa Powder', quantity: 0.5, unit: 'cup' },
      { name: 'Large Eggs', quantity: 3, unit: 'pcs' },
      { name: 'Coconut Flour', quantity: 0.25, unit: 'cup' },
    ],
    instructions: [
        'Preheat oven to 350°F (175°C).',
        'Mash avocado until smooth.',
        'Mix in all other ingredients until well combined.',
        'Pour into a greased baking pan.',
        'Bake for 25-30 minutes.'
    ],
    tags: ['Dessert', 'Keto', 'Healthy'],
    lastEatenDate: new Date(new Date().setDate(new Date().getDate() - 20)),
  },
];

export const mockInventory: InventoryItem[] = [
    { id: 'inv1', name: 'Large Eggs', quantity: 6, unit: 'pcs' },
    { id: 'inv2', name: 'Spaghetti', quantity: 200, unit: 'g' },
    { id: 'inv3', name: 'Black Pepper', quantity: 50, unit: 'g' },
];