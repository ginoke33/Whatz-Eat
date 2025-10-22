import React, { useState } from 'react';
import { Recipe, Ingredient } from '../types';
import { PlusIcon, TrashIcon, SparklesIcon } from './Icons';
import { GoogleGenAI, Modality } from "@google/genai";

interface RecipeFormProps {
  onSave: (recipe: Omit<Recipe, 'id' | 'lastEatenDate'>) => void;
  onClose: () => void;
}

const initialIngredient: Ingredient = { name: '', quantity: 0, unit: '' };

export const RecipeForm: React.FC<RecipeFormProps> = ({ onSave, onClose }) => {
  const [title, setTitle] = useState('');
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [isGeneratingPhoto, setIsGeneratingPhoto] = useState(false);
  const [servings, setServings] = useState(4);
  const [prepTime, setPrepTime] = useState(15);
  const [cookTime, setCookTime] = useState(30);
  const [ingredients, setIngredients] = useState<Ingredient[]>([initialIngredient]);
  const [instructions, setInstructions] = useState<string[]>(['']);
  const [tags, setTags] = useState('');
  const [error, setError] = useState('');

  const handleGeneratePhoto = async () => {
    if (!title) {
        setError('Please enter a title first to generate an image.');
        return;
    }
    setError('');
    setIsGeneratingPhoto(true);
    setPhotoUrl(null);
    
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const prompt = `A professional, high-quality photograph of ${title}, beautifully plated on a dark, rustic background, realistic food photography.`;

    try {
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: { parts: [{ text: prompt }] },
          config: { responseModalities: [Modality.IMAGE] },
        });
        
        let foundImage = false;
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64ImageBytes = part.inlineData.data;
            setPhotoUrl(`data:image/png;base64,${base64ImageBytes}`);
            foundImage = true;
            break;
          }
        }
        if (!foundImage) throw new Error("No image data returned from API.");

    } catch (err) {
        console.error("Error generating image:", err);
        setError('Could not generate image. Please try again.');
    } finally {
        setIsGeneratingPhoto(false);
    }
  };


  const handleIngredientChange = <K extends keyof Ingredient, V extends Ingredient[K]>(index: number, field: K, value: V) => {
    const newIngredients = [...ingredients];
    newIngredients[index][field] = value;
    setIngredients(newIngredients);
  };
  
  const addIngredient = () => setIngredients([...ingredients, { ...initialIngredient }]);
  const removeIngredient = (index: number) => setIngredients(ingredients.filter((_, i) => i !== index));

  const handleInstructionChange = (index: number, value: string) => {
    const newInstructions = [...instructions];
    newInstructions[index] = value;
    setInstructions(newInstructions);
  };

  const addInstruction = () => setInstructions([...instructions, '']);
  const removeInstruction = (index: number) => setInstructions(instructions.filter((_, i) => i !== index));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !photoUrl) {
      setError('Title and a generated Photo are mandatory.');
      return;
    }
    setError('');

    const recipeData = {
      title,
      photoUrl,
      servings: Number(servings),
      prepTime: Number(prepTime),
      cookTime: Number(cookTime),
      ingredients: ingredients.filter(ing => ing.name && ing.quantity > 0),
      instructions: instructions.filter(ins => ins.trim()),
      tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag),
    };

    onSave(recipeData);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-[#F5F5DC]">
      {error && <div className="bg-[#A52A2A] text-white p-3 rounded-md text-center">{error}</div>}
      
      <div>
          <label className="block text-sm font-medium text-[#B8860B]">Recipe Title*</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full bg-[#2A4B4B] border border-[#B8860B] rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#B8860B] focus:border-[#B8860B] sm:text-sm" />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#B8860B] mb-2">Photo*</label>
        <div className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-[#B8860B]/50 rounded-lg">
            {photoUrl && !isGeneratingPhoto && <img src={photoUrl} alt="Generated Preview" className="mb-4 h-48 w-auto rounded-md" />}
            {isGeneratingPhoto && (
                <div className="flex flex-col items-center justify-center h-48">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#B8860B]"></div>
                    <p className="mt-2 text-sm">Generating your image...</p>
                </div>
            )}
            <button type="button" onClick={handleGeneratePhoto} disabled={isGeneratingPhoto || !title} className="flex items-center gap-2 bg-[#B8860B] text-[#0B3A1A] px-4 py-2 rounded-md font-bold hover:bg-opacity-80 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed">
                <SparklesIcon className="w-5 h-5"/>
                {photoUrl ? 'Regenerate Photo with AI' : 'Generate Photo with AI'}
            </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-[#B8860B]">Servings</label>
          <input type="number" value={servings} onChange={e => setServings(Number(e.target.value))} className="mt-1 block w-full bg-[#2A4B4B] border border-[#B8860B] rounded-md shadow-sm py-2 px-3" />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#B8860B]">Prep Time (min)</label>
          <input type="number" value={prepTime} onChange={e => setPrepTime(Number(e.target.value))} className="mt-1 block w-full bg-[#2A4B4B] border border-[#B8860B] rounded-md shadow-sm py-2 px-3" />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#B8860B]">Cook Time (min)</label>
          <input type="number" value={cookTime} onChange={e => setCookTime(Number(e.target.value))} className="mt-1 block w-full bg-[#2A4B4B] border border-[#B8860B] rounded-md shadow-sm py-2 px-3" />
        </div>
      </div>

      <div>
          <h3 className="text-lg font-medium text-[#B8860B] mb-2">Ingredients</h3>
          {ingredients.map((ing, i) => (
              <div key={i} className="flex flex-wrap items-center gap-2 mb-2">
                  <input type="text" placeholder="Name" value={ing.name} onChange={e => handleIngredientChange(i, 'name', e.target.value)} className="flex-grow min-w-[120px] bg-[#2A4B4B] border border-[#B8860B] rounded-md p-2"/>
                  <input type="number" placeholder="Qty" value={ing.quantity} onChange={e => handleIngredientChange(i, 'quantity', Number(e.target.value))} className="w-20 bg-[#2A4B4B] border border-[#B8860B] rounded-md p-2"/>
                  <input type="text" placeholder="Unit" value={ing.unit} onChange={e => handleIngredientChange(i, 'unit', e.target.value)} className="w-24 bg-[#2A4B4B] border border-[#B8860B] rounded-md p-2"/>
                  <button type="button" onClick={() => removeIngredient(i)} className="ml-auto text-[#A52A2A] hover:text-red-400"><TrashIcon /></button>
              </div>
          ))}
          <button type="button" onClick={addIngredient} className="mt-2 flex items-center text-[#B8860B] text-sm"><PlusIcon className="w-4 h-4 mr-1"/> Add Ingredient</button>
      </div>

      <div>
          <h3 className="text-lg font-medium text-[#B8860B] mb-2">Instructions</h3>
          {instructions.map((step, i) => (
              <div key={i} className="flex items-center gap-2 mb-2">
                  <span className="text-[#B8860B] font-bold">{i+1}.</span>
                  <input type="text" value={step} onChange={e => handleInstructionChange(i, e.target.value)} className="flex-grow bg-[#2A4B4B] border border-[#B8860B] rounded-md p-2"/>
                  <button type="button" onClick={() => removeInstruction(i)} className="text-[#A52A2A] hover:text-red-400"><TrashIcon /></button>
              </div>
          ))}
          <button type="button" onClick={addInstruction} className="mt-2 flex items-center text-[#B8860B] text-sm"><PlusIcon className="w-4 h-4 mr-1"/> Add Step</button>
      </div>
      
       <div>
          <label className="block text-sm font-medium text-[#B8860B]">Tags (comma separated)</label>
          <input type="text" value={tags} onChange={e => setTags(e.target.value)} className="mt-1 block w-full bg-[#2A4B4B] border border-[#B8860B] rounded-md shadow-sm py-2 px-3" />
        </div>


      <div className="flex justify-end gap-4 pt-4">
        <button type="button" onClick={onClose} className="px-4 py-2 text-[#B8860B] rounded-md border border-[#B8860B] hover:bg-[#B8860B] hover:text-[#0B3A1A] transition-colors">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-[#B8860B] text-[#0B3A1A] rounded-md font-bold hover:bg-opacity-80 transition-colors">Save Recipe</button>
      </div>
    </form>
  );
};