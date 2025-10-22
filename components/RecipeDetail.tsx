import React, { useState, useRef } from 'react';
import { Recipe, DayOfWeek } from '../types';
import { ClockIcon, UserGroupIcon, CameraIcon, SparklesIcon } from './Icons';
import { GoogleGenAI, Modality } from "@google/genai";

interface RecipeDetailProps {
  recipe: Recipe;
  onUpdateRecipe: (recipeId: string, updatedData: Partial<Omit<Recipe, 'id'>>) => void;
  onClose: () => void;
  onPlanMeal: (recipeId: string, day: DayOfWeek) => void;
}

const daysOfWeek: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const generateImageWithGemini = async (title: string): Promise<string | null> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const prompt = `A professional, high-quality photograph of ${title}, beautifully plated on a dark, rustic background, realistic food photography.`;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts: [{ text: prompt }] },
            config: { responseModalities: [Modality.IMAGE] },
        });
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes = part.inlineData.data;
                return `data:image/png;base64,${base64ImageBytes}`;
            }
        }
        return null;
    } catch (error) {
        console.error("Error generating image with Gemini:", error);
        return null;
    }
};

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

export const RecipeDetail: React.FC<RecipeDetailProps> = ({ recipe, onUpdateRecipe, onClose, onPlanMeal }) => {
  const [scaledServings, setScaledServings] = useState(2);
  const [newPhotoUrl, setNewPhotoUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Monday');
  const [isPlanned, setIsPlanned] = useState(false);


  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
        setIsLoading(true);
        const file = event.target.files[0];
        const base64 = await fileToBase64(file);
        setNewPhotoUrl(base64);
        setIsLoading(false);
    }
  };

  const handleRegeneratePhoto = async () => {
    setIsLoading(true);
    const generatedUrl = await generateImageWithGemini(recipe.title);
    if(generatedUrl) {
        setNewPhotoUrl(generatedUrl);
    } // TODO: Handle error case with a toast or message
    setIsLoading(false);
  };

  const handleSaveNewPhoto = () => {
    if (newPhotoUrl) {
        onUpdateRecipe(recipe.id, { photoUrl: newPhotoUrl });
        setNewPhotoUrl(null);
    }
  };
  
  const handleAddToPlanner = () => {
    onPlanMeal(recipe.id, selectedDay);
    setIsPlanned(true);
    setTimeout(() => {
        setIsPlanned(false);
    }, 2000);
  };


  const servingMultiplier = scaledServings / recipe.servings;

  return (
    <div className="text-[#F5F5DC] space-y-6">
        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
      <div className="relative group">
        <img className="w-full h-48 md:h-64 object-cover rounded-lg" src={newPhotoUrl || recipe.photoUrl} alt={recipe.title} />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg">
            {isLoading ? (
                <div className="flex flex-col items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#B8860B]"></div>
                    <p className="mt-2 text-sm">Processing...</p>
                </div>
            ) : (
                <>
                    <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 bg-[#1E3A3A]/80 border border-[#B8860B] text-[#F5F5DC] px-4 py-2 rounded-lg mb-2 hover:bg-[#B8860B] hover:text-[#1E3A3A]">
                        <CameraIcon className="w-5 h-5"/> Upload from Phone
                    </button>
                    <button onClick={handleRegeneratePhoto} className="flex items-center gap-2 bg-[#1E3A3A]/80 border border-[#B8860B] text-[#F5F5DC] px-4 py-2 rounded-lg hover:bg-[#B8860B] hover:text-[#1E3A3A]">
                        <SparklesIcon className="w-5 h-5"/> Regenerate with AI
                    </button>
                </>
            )}
        </div>
        {newPhotoUrl && !isLoading && (
            <div className="absolute bottom-2 right-2 flex gap-2">
                 <button onClick={() => setNewPhotoUrl(null)} className="bg-gray-800/80 text-white px-3 py-1 rounded-md text-sm">Cancel</button>
                 <button onClick={handleSaveNewPhoto} className="bg-[#B8860B] text-[#0B3A1A] px-3 py-1 rounded-md text-sm font-bold">Save New Photo</button>
            </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
          {recipe.tags.map(tag => (
            <span key={tag} className="bg-[#1E3A3A] border border-[#B8860B]/50 text-[#B8860B] text-xs font-semibold px-3 py-1 rounded-full">{tag}</span>
          ))}
      </div>
      
      <div className="flex flex-col sm:flex-row items-center gap-4 p-3 bg-[#2A4B4B] rounded-lg border border-[#B8860B]/50">
          <span className="font-semibold text-base whitespace-nowrap">Add to Planner:</span>
          <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value as DayOfWeek)}
              className="w-full sm:w-auto bg-[#1E3A3A] border border-[#B8860B] rounded-md py-2 px-3 focus:outline-none focus:ring-1 focus:ring-[#B8860B]"
          >
              {daysOfWeek.map(day => <option key={day} value={day}>{day}</option>)}
          </select>
          <button
              onClick={handleAddToPlanner}
              className="w-full sm:w-auto bg-[#B8860B] text-[#0B3A1A] px-4 py-2 rounded-md font-bold hover:bg-opacity-80 transition-colors disabled:bg-green-700 disabled:text-white"
              disabled={isPlanned}
          >
              {isPlanned ? 'Added!' : 'Add Meal'}
          </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="flex justify-between items-center border-b border-[#B8860B]/50 pb-2 mb-3">
            <h3 className="text-xl font-serif text-[#B8860B]">Ingredients</h3>
             <div className="flex items-center gap-2">
                <label htmlFor="servings" className="text-sm">Servings:</label>
                <input
                    id="servings"
                    type="number"
                    min="1"
                    value={scaledServings}
                    onChange={(e) => setScaledServings(Number(e.target.value))}
                    className="w-16 bg-[#2A4B4B] border border-[#B8860B] rounded-md p-1 text-center"
                />
             </div>
          </div>
          <ul className="space-y-2">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="flex justify-between">
                <span>{ing.name}</span>
                <span className="font-mono text-[#B8860B]">{ing.quantity * servingMultiplier} {ing.unit}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="text-xl font-serif text-[#B8860B] border-b border-[#B8860B]/50 pb-2 mb-3">Instructions</h3>
          <ol className="space-y-3 list-decimal list-inside">
            {recipe.instructions.map((step, i) => (
              <li key={i} className="pl-2">{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};