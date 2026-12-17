import React, { useState } from 'react';

// Generates a consistent, calming gradient based on the user's name
const getGradientByName = (name = '') => {
  const gradients = [
    'from-indigo-600 to-violet-600',
    'from-violet-600 to-purple-600',
    'from-blue-600 to-indigo-600',
    'from-emerald-600 to-teal-600',
    'from-teal-600 to-cyan-600',
    'from-rose-500 to-indigo-600',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % gradients.length;
  return gradients[index];
};

const sizeClasses = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm font-bold',
  lg: 'w-12 h-12 text-base font-bold',
  xl: 'w-16 h-16 text-xl font-black',
  '2xl': 'w-20 h-20 text-2xl font-black'
};

export const UserAvatar = ({
  user,
  name: propName,
  avatar: propAvatar,
  size = 'md',
  className = '',
  ring = true
}) => {
  const name = user?.name || propName || 'User';
  const avatar = user?.avatar || propAvatar;
  const [imageError, setImageError] = useState(false);

  const initial = (name.trim().charAt(0) || 'U').toUpperCase();
  const baseSize = sizeClasses[size] || sizeClasses.md;
  const gradient = getGradientByName(name);
  const ringClass = ring ? 'border border-slate-200/80 shadow-sm' : '';

  if (avatar && !imageError) {
    return (
      <img
        src={avatar}
        alt={name}
        onError={() => setImageError(true)}
        className={`${baseSize} rounded-full object-cover shrink-0 select-none ${ringClass} ${className}`}
      />
    );
  }

  return (
    <div
      aria-label={name}
      title={name}
      className={`${baseSize} rounded-full bg-gradient-to-tr ${gradient} text-white flex items-center justify-center shrink-0 tracking-wide font-black select-none ${ringClass} ${className}`}
    >
      <span>{initial}</span>
    </div>
  );
};
