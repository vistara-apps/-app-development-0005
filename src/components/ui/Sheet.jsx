import React from 'react';

export const Sheet = ({ isOpen, onClose, children, className = '' }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex">
      <div 
        className="fixed inset-0 bg-black/50" 
        onClick={onClose}
      />
      <div className={`relative ml-auto w-80 h-full bg-surface shadow-lg ${className}`}>
        {children}
      </div>
    </div>
  );
};

export const SheetHeader = ({ children, className = '' }) => (
  <div className={`p-md border-b border-gray-200 ${className}`}>
    {children}
  </div>
);

export const SheetContent = ({ children, className = '' }) => (
  <div className={`p-md flex-1 overflow-y-auto ${className}`}>
    {children}
  </div>
);

export const SheetTitle = ({ children, className = '' }) => (
  <h2 className={`heading ${className}`}>
    {children}
  </h2>
);