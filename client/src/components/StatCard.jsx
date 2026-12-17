import React from 'react';
import * as Icons from 'lucide-react';

export const StatCard = ({
  icon = 'Activity',
  title,
  value,
  description,
  trend = 'up', // up | down | neutral
  sparklineData = [30, 40, 35, 50, 49, 60, 70, 65, 80],
  className = ''
}) => {
  const IconComponent = Icons[icon] || Icons.Activity;

  // Render SVG Sparkline
  const generateSparkline = (data) => {
    if (!data || data.length < 2) return '';
    const width = 100;
    const height = 30;
    const padding = 2;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;

    const points = data.map((val, index) => {
      const x = (index / (data.length - 1)) * (width - padding * 2) + padding;
      const y = height - ((val - min) / range) * (height - padding * 2) - padding;
      return `${x},${y}`;
    }).join(' ');

    return points;
  };

  const sparkPoints = generateSparkline(sparklineData);

  const trendColors = {
    up: 'text-emerald-600 bg-emerald-50 stroke-emerald-500',
    down: 'text-rose-600 bg-rose-50 stroke-rose-500',
    neutral: 'text-slate-600 bg-slate-50 stroke-slate-400'
  };

  return (
    <div className={`p-5 bg-white border border-slate-100 rounded-2xl shadow-sm hover:scale-[1.01] hover:shadow-md transition-all duration-300 flex items-center justify-between gap-4 ${className}`}>
      <div className="flex flex-col gap-1.5 flex-1 min-w-0">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{title}</span>
        <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{value}</h3>
        {description && (
          <span className="text-xs text-slate-500 flex items-center gap-1">
            {trend === 'up' && <Icons.TrendingUp size={12} className="text-emerald-500" />}
            {trend === 'down' && <Icons.TrendingDown size={12} className="text-rose-500" />}
            {description}
          </span>
        )}
      </div>

      <div className="flex flex-col items-end gap-2">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${trendColors[trend].split(' stroke-')[0]}`}>
          <IconComponent size={20} />
        </div>
        {/* Tiny Sparkline */}
        <div className="w-16 h-8 select-none">
          <svg viewBox="0 0 100 30" className="w-full h-full">
            <polyline
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={trendColors[trend].split(' ').pop()}
              points={sparkPoints}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
