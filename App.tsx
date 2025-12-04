import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import GameContainer from './components/GameContainer';
import { GameStats } from './types';

const App: React.FC = () => {
  const [stats, setStats] = useState<GameStats>(() => {
      const saved = localStorage.getItem('gemini-scramble-stats');
      return saved ? JSON.parse(saved) : { score: 0, streak: 0, wordsSolved: 0 };
  });

  useEffect(() => {
      localStorage.setItem('gemini-scramble-stats', JSON.stringify(stats));
  }, [stats]);

  const updateStats = (success: boolean, points: number) => {
      setStats(prev => ({
          score: prev.score + points,
          streak: success ? prev.streak + 1 : 0,
          wordsSolved: success ? prev.wordsSolved + 1 : prev.wordsSolved
      }));
  };

  return (
    <div className="min-h-screen w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black text-slate-200 p-4 sm:p-6 md:p-8">
        {/* Background Ambient Glows */}
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-indigo-500/20 rounded-full blur-[120px]"></div>
            <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[100px]"></div>
        </div>

        <div className="relative z-10">
            <Header stats={stats} />
            
            <main className="flex flex-col items-center">
                <div className="w-full text-center mb-4">
                </div>
                
                <GameContainer stats={stats} updateStats={updateStats} />
                
                <footer className="mt-12 text-white-600 text-sm text-center hover:text-[#C1fe62] transition-colors">
                    <a href="https://buythedip.com" target="_blank" rel="noopener noreferrer">Built By BuytheDip</a>
                    {/* <p>Built by BuytheDip </p> */}
                </footer>
            </main>
        </div>
    </div>
  );
};

export default App;