import React, { useState } from 'react';
import { useSavorLog } from './hooks/useSavorLog';
import { Recipe } from './types';
import { Dashboard } from './components/Dashboard';
import { Planner } from './components/Planner';
import { Explore } from './components/Explore';
import { Modal } from './components/common/Modal';
import { RecipeDetail } from './components/RecipeDetail';
import { RecipeForm } from './components/RecipeForm';
import { HomeIcon, CalendarIcon, CompassIcon } from './components/Icons';

type View = 'dashboard' | 'planner' | 'explore';

const App: React.FC = () => {
    const savorLog = useSavorLog();
    const [currentView, setCurrentView] = useState<View>('dashboard');
    const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
    const [isRecipeFormOpen, setIsRecipeFormOpen] = useState(false);

    const handleSelectRecipe = (recipe: Recipe) => {
        setSelectedRecipe(recipe);
    };

    const handleDashboardRecipeSelect = (recipe: Recipe) => {
        savorLog.moveRecipeToTop(recipe.id);
        setSelectedRecipe(recipe);
    };

    const handleAddRecipeClick = () => {
        setIsRecipeFormOpen(true);
    };


    const handleSaveNewRecipe = (recipeData: Omit<Recipe, 'id' | 'lastEatenDate'>) => {
        savorLog.addRecipe(recipeData);
        // After adding, switch to dashboard to see the new one at the top
        setCurrentView('dashboard');
    };
    
    const handleUpdateRecipe = (recipeId: string, updatedData: Partial<Omit<Recipe, 'id'>>) => {
        savorLog.updateRecipe(recipeId, updatedData);
        if (selectedRecipe && selectedRecipe.id === recipeId) {
            setSelectedRecipe(prev => prev ? { ...prev, ...updatedData } : null);
        }
    };
    
    const handleAddFromExplore = (recipeData: Omit<Recipe, 'id' | 'lastEatenDate'>) => {
        savorLog.addRecipe(recipeData);
        // A toast notification would be a good improvement here.
    }
    
    const NavButton: React.FC<{ view: View, label: string, icon?: React.ReactNode }> = ({ view, label, icon }) => (
        <button
            onClick={() => setCurrentView(view)}
            className={`flex items-center gap-2 px-3 py-2 rounded-md font-semibold transition-colors text-sm md:text-base ${currentView === view ? 'bg-[#B8860B] text-[#0B3A1A]' : 'text-[#F5F5DC] hover:bg-[#2A4B4B]'}`}
        >
            {icon}
            <span>{label}</span>
        </button>
    );

    const renderContent = () => {
        switch (currentView) {
            case 'dashboard':
                return <Dashboard recipes={savorLog.recipes} onSelectRecipe={handleDashboardRecipeSelect} onAddRecipe={handleAddRecipeClick} />;
            case 'planner':
                return <Planner {...savorLog} />;
            case 'explore':
                return <Explore onAddRecipe={handleAddFromExplore} onViewRecipe={handleSelectRecipe} />;
            default:
                return <Dashboard recipes={savorLog.recipes} onSelectRecipe={handleDashboardRecipeSelect} onAddRecipe={handleAddRecipeClick} />;
        }
    };

    return (
        <div className="bg-[#1E3A3A] min-h-screen text-white p-4 sm:p-6 md:p-8">
            <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h1 className="text-4xl md:text-5xl font-serif text-[#B8860B]">
                    Whatz<span className="text-[#F5F5DC]">Eat</span>
                </h1>
                <nav className="flex flex-wrap justify-center gap-2 bg-[#162E2E] p-2 rounded-xl border border-[#B8860B]/20">
                    <NavButton view="dashboard" label="Dashboard" icon={<HomeIcon className="w-5 h-5"/>} />
                    <NavButton view="planner" label="Planner" icon={<CalendarIcon className="w-5 h-5"/>} />
                    <NavButton view="explore" label="Explore" icon={<CompassIcon className="w-5 h-5"/>} />
                </nav>
            </header>

            <main>
                {renderContent()}
            </main>

            <Modal
                isOpen={!!selectedRecipe}
                onClose={() => setSelectedRecipe(null)}
                title={selectedRecipe?.title ?? ''}
            >
                {selectedRecipe && <RecipeDetail 
                    recipe={selectedRecipe} 
                    onUpdateRecipe={handleUpdateRecipe} 
                    onClose={() => setSelectedRecipe(null)}
                    onPlanMeal={savorLog.planMeal} 
                />}
            </Modal>

            <Modal
                isOpen={isRecipeFormOpen}
                onClose={() => setIsRecipeFormOpen(false)}
                title="Add a New Recipe"
            >
                <RecipeForm onSave={handleSaveNewRecipe} onClose={() => setIsRecipeFormOpen(false)} />
            </Modal>
        </div>
    );
};

export default App;