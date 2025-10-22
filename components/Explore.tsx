import React, { useState } from 'react';
import { Recipe } from '../types';
import { SparklesIcon } from './Icons';
import { GoogleGenAI, Type } from "@google/genai";
import { RecipeCard } from './RecipeCard';

interface ExploreProps {
  onAddRecipe: (recipeData: Omit<Recipe, 'id' | 'lastEatenDate'>) => void;
  onViewRecipe: (recipe: Recipe) => void;
}

interface GeneratedRecipe extends Omit<Recipe, 'id' | 'lastEatenDate'> {
    // Generated recipes won't have these fields initially
}

export const Explore: React.FC<ExploreProps> = ({ onAddRecipe, onViewRecipe }) => {
  const [prompt, setPrompt] = useState('');
  const [generatedRecipes, setGeneratedRecipes] = useState<GeneratedRecipe[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateRecipes = async () => {
    if (!prompt) return;

    setIsLoading(true);
    setError(null);
    setGeneratedRecipes([]);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

    const fullPrompt = `Based on the following user request, generate 3 unique and creative recipe ideas. For each recipe, provide a title, a suitable photo URL from Unsplash (e.g., https://source.unsplash.com/800x600/?{food}), servings, prep time in minutes, cook time in minutes, a list of ingredients with name, quantity, and unit, a list of instructions, and 3 relevant tags. User request: "${prompt}"`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: fullPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recipes: {
                type: Type.ARRAY,
                description: "A list of 3 generated recipes.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING, description: "The name of the recipe." },
                    photoUrl: { type: Type.STRING, description: "A URL for a photo of the dish." },
                    servings: { type: Type.NUMBER, description: "Number of servings." },
                    prepTime: { type: Type.NUMBER, description: "Preparation time in minutes." },
                    cookTime: { type: Type.NUMBER, description: "Cooking time in minutes." },
                    ingredients: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          name: { type: Type.STRING },
                          quantity: { type: Type.NUMBER },
                          unit: { type: Type.STRING },
                        },
                        required: ["name", "quantity", "unit"],
                      }
                    },
                    instructions: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    tags: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                  },
                  required: ["title", "photoUrl", "servings", "prepTime", "cookTime", "ingredients", "instructions", "tags"],
                }
              }
            },
            required: ["recipes"],
          },
        },
      });

      const jsonStr = response.text.trim();
      const result = JSON.parse(jsonStr);

      if (result.recipes && Array.isArray(result.recipes)) {
        setGeneratedRecipes(result.recipes);
      } else {
        throw new Error("Invalid response format from API.");
      }

    } catch (err) {
      console.error("Error generating recipes:", err);
      setError("Sorry, I couldn't generate recipes. The culinary cosmos is cloudy right now. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleAddAndClear = (recipeData: GeneratedRecipe) => {
      onAddRecipe(recipeData);
      setGeneratedRecipes(prev => prev.filter(r => r.title !== recipeData.title));
  }

  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-serif text-[#F5F5DC] mb-4">Explore New Recipes</h1>
      <p className="text-[#F5F5DC]/80 mb-8">
        Feeling uninspired? Tell the AI what you're in the mood for, ingredients you have, or a dietary preference, and get new recipe ideas instantly.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., 'a quick vegan lunch' or 'something with chicken and rice'"
          className="flex-grow bg-[#2A4B4B] border border-[#B8860B] rounded-md shadow-sm py-3 px-4 focus:outline-none focus:ring-[#B8860B] focus:border-[#B8860B] sm:text-sm"
          onKeyDown={(e) => e.key === 'Enter' && handleGenerateRecipes()}
        />
        <button
          onClick={handleGenerateRecipes}
          disabled={isLoading || !prompt}
          className="flex items-center justify-center bg-[#B8860B] text-[#0B3A1A] px-6 py-3 rounded-md font-bold hover:bg-opacity-80 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          <SparklesIcon className="w-5 h-5 mr-2" />
          {isLoading ? 'Generating...' : 'Generate Ideas'}
        </button>
      </div>

      {isLoading && (
         <div className="flex flex-col items-center justify-center text-center p-16">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#B8860B]"></div>
            <p className="mt-4 text-lg text-[#F5F5DC]">Cooking up some ideas for you...</p>
        </div>
      )}
      
      {error && <div className="bg-[#A52A2A] text-white p-4 rounded-md text-center my-8">{error}</div>}

      {generatedRecipes.length > 0 && !isLoading && (
        <div>
            <h2 className="text-2xl font-serif text-[#F5F5DC] mb-6">Your AI-Generated Suggestions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {generatedRecipes.map((recipe, index) => {
                // The API can sometimes return incomplete data, so we create a temporary full Recipe object for the card
                const fullRecipeForCard: Recipe = {
                    ...recipe,
                    id: `gen-${index}`,
                    lastEatenDate: null,
                };
                return (
                    <div key={index} className="flex flex-col">
                        <RecipeCard recipe={fullRecipeForCard} onSelect={() => onViewRecipe(fullRecipeForCard)} />
                        <button onClick={() => handleAddAndClear(recipe)} className="mt-2 bg-[#1E3A3A] text-[#B8860B] w-full py-2 rounded-b-lg font-semibold hover:bg-[#B8860B] hover:text-[#0B3A1A] transition-colors">
                            Add to My Recipes
                        </button>
                    </div>
                );
            })}
            </div>
        </div>
      )}
    </div>
  );
};
