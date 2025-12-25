
import React from 'react';
import { Screen, Grade } from '../types';
import { MOCK_USER } from '../constants';

interface GradesScreenProps {
  setScreen: (screen: Screen) => void;
}

const GradesScreen: React.FC<GradesScreenProps> = ({ setScreen }) => {
  const mockGrades: Grade[] = [
    { id: '1', subject: 'Mathématiques', score: 14, total: 20, title: 'Contrôle 3 (Algèbre)', color: 'blue', icon: 'calculate', date: new Date(), weight: 1 },
    { id: '2', subject: 'Physique-Chimie', score: 18, total: 20, title: 'TP Optique', color: 'purple', icon: 'science', date: new Date(), weight: 1 },
    { id: '3', subject: 'Français', score: 12, total: 20, title: 'Dissertation', color: 'orange', icon: 'auto_stories', date: new Date(), weight: 1 }
  ];

  return (
    <div className="flex flex-col gap-6 px-6 pt-12 relative z-10 pb-28">
      <header className="flex items-center justify-between pb-4">
        <div className="text-left">
          <h2 className="text-3xl font-bold tracking-tight text-white">Notes</h2>
          <p className="text-sm text-gray-400 font-medium mt-1 flex items-center gap-1">
            <span className="material-symbols-outlined text-base">school</span> {MOCK_USER.school}
          </p>
        </div>
        <button className="relative flex items-center justify-center w-11 h-11 rounded-full bg-card-dark border border-white/5 shadow-lg text-gray-300">
          <span className="material-symbols-outlined">analytics</span>
        </button>
      </header>

      <div className="group relative w-full rounded-3xl p-[1px] bg-gradient-to-br from-primary via-purple-500 to-primary shadow-glow">
        <div className="relative flex flex-col items-center justify-center gap-3 rounded-3xl bg-card-dark p-6 overflow-hidden backdrop-blur-xl">
          <div className="relative flex flex-col items-center z-10">
            <div className="flex items-baseline gap-1">
              <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-300 tracking-tighter">
                {MOCK_USER.average.toFixed(1)}
              </span>
              <span className="text-xl text-gray-400 font-bold">/20</span>
            </div>
            <div className="flex items-center gap-2 mt-2 px-3 py-1 rounded-full bg-white/5 border border-white/5">
              <span className="material-symbols-outlined text-green-400 text-sm">trending_up</span>
              <p className="text-gray-300 text-xs font-semibold tracking-wide uppercase">Moyenne Générale</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 text-left">
        {mockGrades.map((item) => (
          <button 
            key={item.id}
            className="group relative rounded-2xl bg-surface-dark border border-white/5 p-4 shadow-3d-card transition-all active:scale-[0.98]"
          >
            <div className="flex items-center gap-4 relative z-10">
              <div className="relative shrink-0 w-16 h-16 rounded-2xl bg-black/40 flex items-center justify-center border border-white/10">
                <span className={`material-symbols-outlined text-4xl text-${item.color}-400`}>{item.icon}</span>
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h3 className="text-base font-bold text-white truncate">{item.subject}</h3>
                  <div className="flex items-center justify-center px-2.5 py-1 rounded-full bg-white/10 border border-white/10">
                    <span className="text-white text-xs font-bold">{item.score}/{item.total}</span>
                  </div>
                </div>
                <p className="text-gray-400 text-xs mt-0.5 truncate font-light">{item.title}</p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <div className={`h-full bg-${item.color}-500`} style={{ width: `${(item.score/item.total)*100}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default GradesScreen;
