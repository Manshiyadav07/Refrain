import React from 'react';
import { BookOpen, Video, Headphones, FileText, ArrowRight } from 'lucide-react';
import { Button } from './Button';

export const ResourceCard = ({
  resource,
  onOpen
}) => {
  const { id, title, description, category, duration, image } = resource;

  const categoryIcons = {
    Articles: <BookOpen size={14} />,
    Videos: <Video size={14} />,
    Audio: <Headphones size={14} />,
    Guides: <FileText size={14} />
  };

  const categoryColors = {
    Articles: 'bg-blue-50 text-blue-700 border-blue-100',
    Videos: 'bg-rose-50 text-rose-700 border-rose-100',
    Audio: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    Guides: 'bg-indigo-50 text-indigo-700 border-indigo-100'
  };

  return (
    <div className="flex flex-col bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:scale-[1.005] overflow-hidden transition-all duration-300">
      {/* Cover Image */}
      <div className="h-40 w-full overflow-hidden bg-slate-100 relative select-none">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        {/* Category Badge overlay */}
        <span className={`absolute top-3 left-3 px-2 py-0.5 border rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm backdrop-blur-[2px] ${categoryColors[category]}`}>
          {categoryIcons[category]}
          {category}
        </span>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1 gap-2">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider select-none">{duration}</span>
        <h4 className="font-bold text-slate-900 text-sm leading-snug line-clamp-1">
          {title}
        </h4>
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-2 flex-1">
          {description}
        </p>

        {onOpen && (
          <Button
            onClick={() => onOpen(resource)}
            variant="outline"
            size="sm"
            className="w-full flex items-center justify-center gap-1.5 border-slate-200 text-slate-700 hover:border-indigo-500 hover:text-indigo-600 rounded-xl"
          >
            Access Resource
            <ArrowRight size={13} />
          </Button>
        )}
      </div>
    </div>
  );
};
