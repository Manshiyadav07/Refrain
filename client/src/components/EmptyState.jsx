import React from 'react';
import { Button } from './Button';
import * as Icons from 'lucide-react';

export const EmptyState = ({
  icon = 'Inbox',
  title = 'No entries found',
  description = 'There are no items to display at the moment.',
  actionText,
  onActionClick,
  className = ''
}) => {
  const IconComponent = Icons[icon] || Icons.Inbox;

  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 border border-dashed border-slate-200 rounded-2xl bg-white/50 ${className}`}>
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-50 text-indigo-500 mb-4">
        <IconComponent size={22} />
      </div>
      <h3 className="font-semibold text-slate-800 text-sm mb-1">{title}</h3>
      <p className="text-xs text-slate-500 max-w-sm mb-5 leading-relaxed">{description}</p>
      {actionText && onActionClick && (
        <Button onClick={onActionClick} variant="secondary" size="sm">
          {actionText}
        </Button>
      )}
    </div>
  );
};
