import React, { useState } from 'react';
import Background from './components/Background';
import FortuneForm from './components/FortuneForm';
import ResultDisplay from './components/ResultDisplay';
import { UserProfile, FortuneResponse } from './types';
import { generateFortune } from './services/geminiService';
import { LOADING_MESSAGES } from './constants';

const App: React.FC = () => {
  const [step, setStep] = useState<'form' | 'loading' | 'result'>('form');
  const [fortuneResult, setFortuneResult] = useState<FortuneResponse | null>(null);
  const [loadingText, setLoadingText] = useState(LOADING_MESSAGES[0]);

  const handleFormSubmit = async (profile: UserProfile) => {
    setStep('loading');
    
    // Cycle through loading messages to make waiting less boring
    const msgInterval = setInterval(() => {
      setLoadingText(prev => {
        const idx = LOADING_MESSAGES.indexOf(prev);
        return LOADING_MESSAGES[(idx + 1) % LOADING_MESSAGES.length];
      });
    }, 1500);

    try {
      const result = await generateFortune(profile);
      setFortuneResult(result);
      setStep('result');
    } catch (error) {
      console.error("Error fetching fortune:", error);
      alert("天機過於深奧，請稍後再試 (API Error)");
      setStep('form');
    } finally {
      clearInterval(msgInterval);
    }
  };

  const resetApp = () => {
    setFortuneResult(null);
    setStep('form');
  };

  return (
    <div className="relative min-h-screen text-slate-100 font-sans selection:bg-amber-500/30">
      <Background />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        
        {/* Header */}
        <header className="text-center mb-10">
          <div className="inline-block p-4 rounded-full bg-slate-900/50 backdrop-blur-sm border border-indigo-500/30 mb-4 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
            <span className="text-5xl">☯️</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold bg-gradient-to-r from-amber-100 via-yellow-200 to-amber-100 bg-clip-text text-transparent drop-shadow-lg mb-2">
            靈機神算
          </h1>
          <p className="text-indigo-200/80 tracking-widest text-sm md:text-base font-serif">
            DIVINE FORTUNE TELLING
          </p>
        </header>

        {/* Content Area */}
        <div className="transition-all duration-500 ease-in-out">
          {step === 'form' && (
            <div className="animate-fade-in">
               <FortuneForm onSubmit={handleFormSubmit} isLoading={false} />
            </div>
          )}

          {step === 'loading' && (
            <div className="flex flex-col items-center justify-center min-h-[400px] animate-fade-in">
              <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 border-4 border-slate-700 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-t-amber-500 rounded-full animate-spin"></div>
                <div className="absolute inset-4 bg-slate-800 rounded-full shadow-inner flex items-center justify-center">
                   <span className="text-2xl animate-pulse">🔮</span>
                </div>
              </div>
              <h3 className="text-2xl font-serif text-amber-100 animate-pulse">{loadingText}</h3>
              <p className="text-slate-400 mt-2 text-sm">AI 正在連結宇宙能量...</p>
            </div>
          )}

          {step === 'result' && fortuneResult && (
            <ResultDisplay result={fortuneResult} onReset={resetApp} />
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} 靈機神算 | Powered by Google Gemini AI</p>
          <p className="mt-1">僅供娛樂參考，命運掌握在自己手中</p>
        </footer>

      </main>
    </div>
  );
};

export default App;
