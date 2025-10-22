import React, { useState } from 'react';
import { Recipe } from '../types';
import { RecipeCard } from './RecipeCard';
import { PlusIcon } from './Icons';

interface DashboardProps {
  recipes: Recipe[];
  onSelectRecipe: (recipe: Recipe) => void;
  onAddRecipe: () => void;
}

const AddRecipeCard: React.FC<{ onAdd: () => void }> = ({ onAdd }) => (
    <div
        onClick={onAdd}
        className="bg-[#2A4B4B] rounded-lg border-2 border-dashed border-[#B8860B]/50 flex flex-col items-center justify-center text-center p-4 cursor-pointer hover:bg-[#1E3A3A] hover:border-[#B8860B] transition-all duration-300 min-h-[190px]"
    >
        <PlusIcon className="w-10 h-10 text-[#B8860B] mb-2" />
        <h3 className="text-lg font-serif text-[#F5F5DC]">Add New Recipe</h3>
    </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ recipes, onSelectRecipe, onAddRecipe }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 8;

  const totalPages = Math.max(1, Math.ceil(recipes.length / ITEMS_PER_PAGE));

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedRecipes = recipes.slice(startIndex, endIndex);

  const emptySlots = ITEMS_PER_PAGE - paginatedRecipes.length;

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const goToPreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };


  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {paginatedRecipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} onSelect={onSelectRecipe} />
        ))}
        {Array.from({ length: emptySlots }).map((_, index) => (
          <AddRecipeCard key={`add-slot-${index}`} onAdd={onAddRecipe} />
        ))}
      </div>
      <div className="flex justify-center items-center mt-8 space-x-4">
        <button 
          onClick={goToPreviousPage} 
          disabled={currentPage === 1}
          className="px-4 py-2 bg-[#2A4B4B] text-[#F5F5DC] rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#B8860B] hover:text-[#1E3A3A] transition-colors"
        >
          Previous
        </button>
        <span className="text-lg font-semibold text-[#B8860B]">
          Page {currentPage} of {totalPages}
        </span>
        <button 
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-[#2A4B4B] text-[#F5F5DC] rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#B8860B] hover:text-[#1E3A3A] transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
};