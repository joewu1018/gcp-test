import React from 'react';
import { FortuneResponse } from '../types';

interface ResultDisplayProps {
  result: FortuneResponse;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 animate-fade-in-up">
      
      {/* Score Card */}
      <div className="relative bg-gradient-to-br from-slate-900 to-indigo-950 border border-amber-500/30 rounded-2xl p-8 text-center shadow-2xl overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-50"></div>
        
        <h2 className="text-4xl font-serif font-bold text-amber-400 mb-2 drop-shadow-md">
          {result.overall_luck}
        </h2>
        <div className="flex justify-center items-end gap-1 mb-6">
          <span className="text-6xl font-bold text-white">{result.score}</span>
          <span className="text-xl text-slate-400 mb-2">/ 100 分</span>
        </div>

        {/* Poem */}
        <div className="bg-slate-800/40 p-6 rounded-xl border border-indigo-500/20 italic text-lg text-slate-200 font-serif leading-relaxed">
           {result.poem.split('\n').map((line, i) => (
             <p key={i} className="mb-1 last:mb-0">{line}</p>
           ))}
        </div>
      </div>

      {/* Lucky Elements */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {result.lucky_elements.map((item, index) => (
          <div key={index} className="bg-slate-900/60 border border-slate-700 rounded-xl p-4 text-center">
            <div className="text-xs text-indigo-400 uppercase tracking-wider mb-1">{item.label}</div>
            <div className="text-lg font-medium text-amber-100">{item.value}</div>
          </div>
        ))}
      </div>

      {/* Analysis Section */}
      <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 md:p-8">
        <h3 className="text-xl font-bold text-indigo-300 mb-4 flex items-center gap-2">
          <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
          命盤解析
        </h3>
        <div className="text-slate-300 leading-relaxed whitespace-pre-wrap text-justify">
          {result.analysis}
        </div>
      </div>

      {/* Advice Section */}
      <div className="bg-gradient-to-r from-emerald-950/50 to-slate-900 border border-emerald-500/20 rounded-2xl p-6 md:p-8">
        <h3 className="text-xl font-bold text-emerald-400 mb-4 flex items-center gap-2">
          <span className="w-1 h-6 bg-emerald-500 rounded-full"></span>
          大師建議
        </h3>
        <div className="text-slate-300 leading-relaxed whitespace-pre-wrap text-justify">
          {result.advice}
        </div>
      </div>

      <div className="flex justify-center pt-8 pb-12">
        <button
          onClick={onReset}
          className="px-8 py-3 rounded-full border border-slate-600 text-slate-400 hover:text-white hover:border-amber-500 hover:bg-slate-800 transition-all flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
          </svg>
          重新算命
        </button>
      </div>

    </div>
  );
};

export default ResultDisplay;
