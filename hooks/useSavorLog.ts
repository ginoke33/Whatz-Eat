import { useState, useEffect } from 'react';
import { Recipe, InventoryItem, PlannedMeal, DayOfWeek, Ingredient } from '../types';
import { mockRecipes, mockInventory } from '../services/mockData';

export const useSavorLog = () => {
    const [recipes, setRecipes] = useState<Recipe[]>(mockRecipes);
    const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory);
    const [mealPlan, setMealPlan] = useState<PlannedMeal[]>([]);
    const [shoppingList, setShoppingList] = useState<Ingredient[]>([]);

    const addRecipe = (newRecipeData: Omit<Recipe, 'id' | 'lastEatenDate'>) => {
        const newRecipe: Recipe = {
            ...newRecipeData,
            id: new Date().toISOString(),
            lastEatenDate: null,
        };
        setRecipes(prev => [newRecipe, ...prev]);
    };

    const updateRecipe = (recipeId: string, updatedData: Partial<Omit<Recipe, 'id'>>) => {
        setRecipes(prev => 
            prev.map(recipe => 
                recipe.id === recipeId ? { ...recipe, ...updatedData } : recipe
            )
        );
    };

    const moveRecipeToTop = (recipeId: string) => {
        setRecipes(prev => {
            const recipeToMove = prev.find(r => r.id === recipeId);
            if (!recipeToMove) return prev;

            const otherRecipes = prev.filter(r => r.id !== recipeId);
            return [recipeToMove, ...otherRecipes];
        });
    };
    
    const addInventoryItem = (item: Omit<InventoryItem, 'id'>) => {
        setInventory(prev => {
            const existingItem = prev.find(i => i.name.toLowerCase() === item.name.toLowerCase() && i.unit === item.unit);
            if (existingItem) {
                return prev.map(i => i.id === existingItem.id ? { ...i, quantity: i.quantity + item.quantity } : i);
            }
            return [...prev, { ...item, id: new Date().toISOString() }];
        });
    };

    const removeInventoryItem = (itemId: string) => {
        setInventory(prev => prev.filter(item => item.id !== itemId));
    };

    const planMeal = (recipeId: string, day: DayOfWeek) => {
        const newPlannedMeal: PlannedMeal = {
            id: new Date().toISOString(),
            recipeId,
            day,
            completed: false
        };
        setMealPlan(prev => [...prev, newPlannedMeal]);
    };

    const unplanMeal = (plannedMealId: string) => {
        setMealPlan(prev => prev.filter(m => m.id !== plannedMealId));
    };

    const markMealAsCooked = (plannedMealId: string) => {
        const plannedMeal = mealPlan.find(m => m.id === plannedMealId);
        if (plannedMeal) {
            setMealPlan(prev => prev.map(m => m.id === plannedMealId ? { ...m, completed: true } : m));
            setRecipes(prev => prev.map(r => r.id === plannedMeal.recipeId ? { ...r, lastEatenDate: new Date() } : r));
        }
    };

    const canCookNow = (recipe: Recipe): boolean => {
        return recipe.ingredients.every(req => {
            const itemInStock = inventory.find(inv => inv.name.toLowerCase() === req.name.toLowerCase());
            return itemInStock && itemInStock.quantity >= req.quantity;
        });
    };
    
    useEffect(() => {
        const calculateShoppingList = () => {
            const required: { [key: string]: Ingredient } = {};
            
            mealPlan.filter(m => !m.completed).forEach(meal => {
                const recipe = recipes.find(r => r.id === meal.recipeId);
                if (recipe) {
                    recipe.ingredients.forEach(ing => {
                        const key = `${ing.name.toLowerCase()}-${ing.unit}`;
                        if (required[key]) {
                            required[key].quantity += ing.quantity;
                        } else {
                            required[key] = { ...ing };
                        }
                    });
                }
            });

            const needed: Ingredient[] = [];
            Object.values(required).forEach(req => {
                const available = inventory.find(inv => inv.name.toLowerCase() === req.name.toLowerCase() && inv.unit === req.unit);
                const neededQty = req.quantity - (available?.quantity || 0);

                if (neededQty > 0) {
                    needed.push({ ...req, quantity: neededQty });
                }
            });

            setShoppingList(needed);
        };

        calculateShoppingList();
    }, [mealPlan, inventory, recipes]);

    return {
        recipes,
        inventory,
        mealPlan,
        shoppingList,
        addRecipe,
        updateRecipe,
        moveRecipeToTop,
        addInventoryItem,
        removeInventoryItem,
        planMeal,
        unplanMeal,
        markMealAsCooked,
        canCookNow,
    };
};