import React, { useState } from 'react';
import { InventoryItem } from '../types';
import { PlusIcon, TrashIcon } from './Icons';

interface InventoryProps {
  inventory: InventoryItem[];
  addInventoryItem: (item: Omit<InventoryItem, 'id'>) => void;
  removeInventoryItem: (itemId: string) => void;
}

export const Inventory: React.FC<InventoryProps> = ({ inventory, addInventoryItem, removeInventoryItem }) => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !unit || quantity <= 0) return;
    addInventoryItem({ name, quantity, unit });
    setName('');
    setQuantity(1);
    setUnit('');
  };

  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-serif text-[#F5F5DC] mb-8">My Inventory</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <form onSubmit={handleSubmit} className="bg-[#2A4B4B] p-6 rounded-lg border border-[#B8860B]/50 space-y-4">
            <h2 className="font-serif text-2xl text-[#F5F5DC]">Add Item</h2>
            <div>
              <label className="block text-sm font-medium text-[#B8860B]">Item Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full bg-[#1E3A3A] border border-[#B8860B] rounded-md shadow-sm py-2 px-3"/>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-[#B8860B]">Quantity</label>
                    <input type="number" value={quantity} onChange={e => setQuantity(Number(e.target.value))} required className="mt-1 block w-full bg-[#1E3A3A] border border-[#B8860B] rounded-md shadow-sm py-2 px-3"/>
                </div>
                <div>
                    <label className="block text-sm font-medium text-[#B8860B]">Unit</label>
                    <input type="text" value={unit} onChange={e => setUnit(e.target.value)} required placeholder="g, ml, pcs..." className="mt-1 block w-full bg-[#1E3A3A] border border-[#B8860B] rounded-md shadow-sm py-2 px-3"/>
                </div>
            </div>
            <button type="submit" className="w-full flex items-center justify-center bg-[#B8860B] text-[#0B3A1A] px-4 py-2 rounded-md font-bold hover:bg-opacity-80 transition-colors">
              <PlusIcon className="w-5 h-5 mr-2" /> Add to Inventory
            </button>
          </form>
        </div>
        <div className="md:col-span-2">
            <div className="bg-[#2A4B4B] p-4 md:p-6 rounded-lg border border-[#B8860B]/50">
                 <h2 className="font-serif text-2xl text-[#F5F5DC] mb-4">Current Stock</h2>
                 {inventory.length > 0 ? (
                     <div className="max-h-[60vh] overflow-y-auto">
                        {/* Mobile List View */}
                        <div className="space-y-3 md:hidden">
                            {inventory.map(item => (
                                <div key={item.id} className="bg-[#1E3A3A] p-3 rounded-md flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold text-[#F5F5DC]">{item.name}</p>
                                        <p className="text-sm text-[#B8860B]">{item.quantity} {item.unit}</p>
                                    </div>
                                    <button onClick={() => removeInventoryItem(item.id)} className="text-[#A52A2A] hover:text-red-400"><TrashIcon /></button>
                                </div>
                            ))}
                        </div>
                        {/* Desktop Table View */}
                        <table className="w-full text-left hidden md:table">
                            <thead>
                                <tr>
                                    <th className="p-2 text-[#B8860B]">Item</th>
                                    <th className="p-2 text-[#B8860B]">Quantity</th>
                                    <th className="p-2 text-[#B8860B]"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {inventory.map(item => (
                                    <tr key={item.id} className="border-t border-[#B8860B]/20">
                                        <td className="p-2 text-[#F5F5DC] break-words">{item.name}</td>
                                        <td className="p-2 text-[#F5F5DC] whitespace-nowrap">{item.quantity} {item.unit}</td>
                                        <td className="p-2 text-right">
                                            <button onClick={() => removeInventoryItem(item.id)} className="text-[#A52A2A] hover:text-red-400"><TrashIcon /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                     </div>
                 ) : (
                    <p className="text-center py-8 text-[#F5F5DC]/70">Your inventory is empty.</p>
                 )}
            </div>
        </div>
      </div>
    </div>
  );
};