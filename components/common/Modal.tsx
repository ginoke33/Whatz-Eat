import React from 'react';
import { XIcon } from '../Icons';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div 
        className="bg-[#1E3A3A] border-2 border-[#B8860B] rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-4 md:p-8 relative"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-serif text-[#F5F5DC]">{title}</h2>
          <button onClick={onClose} className="text-[#B8860B] hover:text-[#F5F5DC] transition-colors">
            <XIcon className="w-8 h-8" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};