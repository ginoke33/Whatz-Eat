import React, { useState } from 'react';
import { Recipe } from '../types';
import { RecipeCard } from './RecipeCard';
import { PlusIcon } from './Icons';

interface AllRecipesProps {
  recipes: Recipe[];
  onSelectRecipe: (recipe: Recipe) => void;
  onAddRecipe: () => void;
  canCookNow: (recipe: Recipe) => boolean;
}

export const AllRecipes: React.FC<AllRecipesProps> = ({ recipes, onSelectRecipe, onAddRecipe, canCookNow }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'canCook'>('all');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = [...new Set(recipes.flatMap(r => r.tags))];

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          recipe.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCookFilter = filter === 'canCook' ? canCookNow(recipe) : true;
    const matchesTagFilter = selectedTag ? recipe.tags.includes(selectedTag) : true;
    
    return matchesSearch && matchesCookFilter && matchesTagFilter;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl md:text-4xl font-serif text-[#F5F5DC]">My Recipes</h1>
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search recipes or tags..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full md:w-64 bg-[#2A4B4B] border border-[#B8860B] rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#B8860B] focus:border-[#B8860B] sm:text-sm"
          />
          <button onClick={onAddRecipe} className="flex items-center bg-[#B8860B] text-[#0B3A1A] px-4 py-2 rounded-md font-bold hover:bg-opacity-80 transition-colors whitespace-nowrap">
            <PlusIcon className="w-5 h-5 mr-2" /> Add Recipe
          </button>
        </div>
      </div>
      
      <div className="flex flex-wrap items-center gap-4 mb-6 pb-6 border-b-2 border-[#B8860B]/50">
          <div className="flex items-center gap-2 bg-[#2A4B4B] p-1 rounded-lg border border-[#B8860B]">
              <button onClick={() => setFilter('all')} className={`px-3 py-1 text-sm rounded-md ${filter === 'all' ? 'bg-[#B8860B] text-[#0B3A1A]' : 'text-[#F5F5DC]'}`}>All Recipes</button>
              <button onClick={() => setFilter('canCook')} className={`px-3 py-1 text-sm rounded-md ${filter === 'canCook' ? 'bg-[#B8860B] text-[#0B3A1A]' : 'text-[#F5F5DC]'}`}>Can Cook Now</button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={() => setSelectedTag(null)} className={`text-xs font-semibold px-2 py-1 rounded-full transition-colors ${!selectedTag ? 'bg-[#B8860B] text-[#0B3A1A]' : 'bg-[#1E3A3A] text-[#B8860B] hover:bg-[#B8860B] hover:text-[#0B3A1A]'}`}>All Tags</button>
            {allTags.map(tag => (
                <button key={tag} onClick={() => setSelectedTag(tag)} className={`text-xs font-semibold px-2 py-1 rounded-full transition-colors ${selectedTag === tag ? 'bg-[#B8860B] text-[#0B3A1A]' : 'bg-[#1E3A3A] text-[#B8860B] hover:bg-[#B8860B] hover:text-[#0B3A1A]'}`}>
                    {tag}
                </button>
            ))}
          </div>
      </div>
      
      {filteredRecipes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} onSelect={onSelectRecipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h3 className="text-xl font-semibold text-[#F5F5DC]">No Recipes Found</h3>
          <p className="text-[#F5F5DC]/70 mt-2">Try adjusting your filters or add a new recipe!</p>
        </div>
      )}
    </div>
  );
};