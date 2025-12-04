import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 w-full h-full bg-slate-950 overflow-hidden -z-10">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950"></div>
      
      {/* Animated Stars (Simulated with simple divs to avoid heavy canvas) */}
      <div className="absolute top-0 left-0 right-0 bottom-0 opacity-30 animate-pulse">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full shadow-[0_0_10px_white]"></div>
        <div className="absolute top-1/3 left-2/3 w-1.5 h-1.5 bg-amber-200 rounded-full shadow-[0_0_15px_amber]"></div>
        <div className="absolute top-3/4 left-1/3 w-1 h-1 bg-white rounded-full"></div>
        <div className="absolute top-1/5 right-1/5 w-1 h-1 bg-white rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-indigo-300 rounded-full blur-[1px]"></div>
      </div>

      {/* Decorative Circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-indigo-800/20 rounded-full pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-indigo-700/10 rounded-full pointer-events-none rotate-45"></div>
    </div>
  );
};

export default Background;
