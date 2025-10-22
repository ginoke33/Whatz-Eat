
import React from 'react';
import { Recipe } from '../types';
import { ClockIcon } from './Icons';

interface RecipeCardProps {
  recipe: Recipe;
  onSelect: (recipe: Recipe) => void;
}

const RecipeCardPlaceholder: React.FC = () => (
    <div className="w-full h-36 bg-[#1E3A3A] flex items-center justify-center border-b-2 border-[#B8860B]">
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#B8860B] opacity-50">
            <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2"/>
            <path d="M12 15L12 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M15 12L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M7 16C7.33333 15.3333 8.2 14 10 14C11.8 14 12.6667 15.3333 13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
    </div>
);


export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onSelect }) => {
  return (
    <div 
      className="bg-[#2A4B4B] rounded-lg overflow-hidden shadow-lg border-2 border-transparent hover:border-[#B8860B] transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
      onClick={() => onSelect(recipe)}
    >
      {recipe.photoUrl ? (
        <img className="w-full h-36 object-cover" src={recipe.photoUrl} alt={recipe.title} />
      ) : (
        <RecipeCardPlaceholder />
      )}
      <div className="p-3">
        <h3 className="text-lg font-serif text-[#F5F5DC] mb-2 truncate">{recipe.title}</h3>
        <div className="flex items-center text-[#B8860B] text-sm space-x-3 mb-2">
          <div className="flex items-center">
            <ClockIcon className="w-4 h-4 mr-1" />
            <span>{recipe.prepTime + recipe.cookTime} min</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1">
          {recipe.tags.slice(0, 2).map(tag => (
            <span key={tag} className="bg-[#1E3A3A] text-[#B8860B] text-xs font-semibold px-2 py-1 rounded-full">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
};