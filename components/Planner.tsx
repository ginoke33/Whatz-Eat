import React, { useState } from 'react';
import { Recipe, DayOfWeek, PlannedMeal, Ingredient } from '../types';
import { PlusIcon, TrashIcon, CheckCircleIcon } from './Icons';

interface PlannerProps {
    recipes: Recipe[];
    mealPlan: PlannedMeal[];
    shoppingList: Ingredient[];
    planMeal: (recipeId: string, day: DayOfWeek) => void;
    unplanMeal: (plannedMealId: string) => void;
    markMealAsCooked: (plannedMealId: string) => void;
}

const daysOfWeek: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const Planner: React.FC<PlannerProps> = ({ recipes, mealPlan, shoppingList, planMeal, unplanMeal, markMealAsCooked }) => {
    const [addingToDay, setAddingToDay] = useState<DayOfWeek | null>(null);

    const handleAddMeal = (recipeId: string) => {
        if (addingToDay) {
            planMeal(recipeId, addingToDay);
            setAddingToDay(null);
        }
    };

    const DayCard: React.FC<{day: DayOfWeek}> = ({ day }) => {
        const mealsForDay = mealPlan.filter(m => m.day === day);
        return (
            <div className="bg-[#2A4B4B] p-4 rounded-lg border border-[#B8860B]/50 h-full flex flex-col">
                <h3 className="font-serif text-lg md:text-xl text-center text-[#F5F5DC] mb-4">{day}</h3>
                <div className="space-y-2 flex-grow">
                    {mealsForDay.map(meal => {
                        const recipe = recipes.find(r => r.id === meal.recipeId);
                        if (!recipe) return null;
                        return (
                            <div key={meal.id} className={`p-2 rounded-md text-sm ${meal.completed ? 'bg-green-900/50 text-[#F5F5DC]/70' : 'bg-[#1E3A3A]'}`}>
                                <p className="font-semibold truncate">{recipe.title}</p>
                                <div className="flex justify-end items-center gap-2 mt-1">
                                    {!meal.completed && (
                                        <button onClick={() => markMealAsCooked(meal.id)} className="text-green-400 hover:text-green-300" title="Mark as Cooked"><CheckCircleIcon className="w-4 h-4"/></button>
                                    )}
                                    <button onClick={() => unplanMeal(meal.id)} className="text-[#A52A2A] hover:text-red-400" title="Remove from plan"><TrashIcon className="w-4 h-4"/></button>
                                </div>
                            </div>
                        )
                    })}
                </div>
                <button onClick={() => setAddingToDay(day)} className="mt-4 w-full flex items-center justify-center text-xs text-[#B8860B] border-2 border-dashed border-[#B8860B]/50 rounded-md py-2 hover:bg-[#B8860B] hover:text-[#0B3A1A] transition-colors">
                    <PlusIcon className="w-4 h-4 mr-1"/> Add Meal
                </button>
            </div>
        )
    }

    return (
        <div>
             <h1 className="text-3xl md:text-4xl font-serif text-[#F5F5DC] mb-8">Weekly Planner & Shopping List</h1>
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8">
                 <div className="lg:col-span-8">
                     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {daysOfWeek.map(day => <DayCard key={day} day={day} />)}
                     </div>
                 </div>
                 <div className="lg:col-span-4">
                     <div className="bg-[#2A4B4B] p-6 rounded-lg border border-[#B8860B]/50 sticky top-24">
                         <h2 className="font-serif text-2xl text-[#F5F5DC] mb-4">Shopping List</h2>
                         {shoppingList.length > 0 ? (
                             <ul className="space-y-2 max-h-96 overflow-y-auto">
                                 {shoppingList.map((item, i) => (
                                     <li key={i} className="flex justify-between items-center bg-[#1E3A3A] p-2 rounded">
                                         <span className="text-[#F5F5DC]">{item.name}</span>
                                         <span className="font-bold text-[#B8860B]">{item.quantity} {item.unit}</span>
                                     </li>
                                 ))}
                             </ul>
                         ) : (
                             <p className="text-[#F5F5DC]/70">Your shopping list is empty. Add meals to your planner to generate a list.</p>
                         )}
                     </div>
                 </div>
             </div>

             {addingToDay && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50" onClick={() => setAddingToDay(null)}>
                     <div className="bg-[#1E3A3A] border-2 border-[#B8860B] rounded-lg p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
                        <h3 className="font-serif text-xl mb-4">Add meal to {addingToDay}</h3>
                        <div className="max-h-96 overflow-y-auto">
                           {recipes.map(recipe => (
                               <div key={recipe.id} onClick={() => handleAddMeal(recipe.id)} className="flex items-center gap-4 p-2 rounded-md hover:bg-[#2A4B4B] cursor-pointer">
                                   <img src={recipe.photoUrl} alt={recipe.title} className="w-12 h-12 rounded object-cover" />
                                   <p>{recipe.title}</p>
                               </div>
                           ))}
                        </div>
                     </div>
                 </div>
             )}
        </div>
    );
};