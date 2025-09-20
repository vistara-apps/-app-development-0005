import React from 'react';

export const Avatar = ({ 
  src, 
  alt, 
  name,
  variant = 'default',
  className = '' 
}) => {
  const sizes = {
    default: 'w-10 h-10',
    groupSm: 'w-8 h-8'
  };
  
  const getInitials = (name) => {
    return name
      ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
      : '?';
  };
  
  return (
    <div className={`${sizes[variant]} rounded-full bg-primary text-white flex items-center justify-center font-medium ${className}`}>
      {src ? (
        <img src={src} alt={alt || name} className="w-full h-full rounded-full object-cover" />
      ) : (
        <span className="text-sm">{getInitials(name)}</span>
      )}
    </div>
  );
};