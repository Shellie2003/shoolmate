
import React from 'react';
import { Screen } from '../types';

interface CourseDetailScreenProps {
  setScreen: (screen: Screen) => void;
}

const CourseDetailScreen: React.FC<CourseDetailScreenProps> = ({ setScreen }) => {
  const supports = [
    { id: 1, title: 'Chapitre 1 - Théorie', type: 'PDF', info: '2.4 MB', icon: 'description', color: 'bg-red-500', actionIcon: 'download' },
    { id: 2, title: 'Conférence enregistrée', type: 'Vidéo', info: '45 min', icon: 'play_circle', color: 'bg-blue-500', actionIcon: 'play_arrow' },
    { id: 3, title: 'Podcast de révision', type: 'Audio', info: '15 min', icon: 'headset', color: 'bg-purple-500', actionIcon: 'play_arrow' },
    { id: 4, title: 'Quiz de mi-parcours', type: 'Quiz', info: '10 Questions', icon: 'quiz', color: 'bg-orange-500', actionIcon: 'arrow_forward' },
  ];

  return (
    <div className="flex flex-col min-h-screen pt-12 relative z-10 pb-32 overflow-y-auto hide-scrollbar">
      {/* Header */}
      <header className="px-6 flex items-center justify-between mb-6">
        <button 
          onClick={() => setScreen('COURSES')}
          className="size-11 rounded-2xl bg-surface-dark border border-white/5 shadow-icon-3d flex items-center justify-center text-slate-300 active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h1 className="text-xl font-black text-white tracking-tight">Détails du cours</h1>
        <button className="size-11 rounded-2xl bg-surface-dark border border-white/5 shadow-icon-3d flex items-center justify-center text-slate-300">
          <span className="material-symbols-outlined">more_horiz</span>
        </button>
      </header>

      {/* Hero Card */}
      <section className="px-4">
        <div className="relative rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 p-8 shadow-3d-card text-center overflow-hidden border border-white/20">
          {/* Decorative background blobs */}
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute -left-12 -bottom-12 h-40 w-40 rounded-full bg-indigo-400/20 blur-3xl"></div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Professor Avatar */}
            <div className="relative mb-6">
              <div className="size-24 rounded-full border-4 border-white/20 p-1 bg-white/10 backdrop-blur-sm">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" 
                  className="size-full rounded-full object-cover" 
                  alt="Professeur"
                />
              </div>
              <div className="absolute bottom-1 right-1 size-7 rounded-full bg-green-500 border-4 border-[#3b82f6] flex items-center justify-center shadow-lg">
                <span className="material-symbols-outlined text-white text-[16px] font-bold">check</span>
              </div>
            </div>

            <h2 className="text-3xl font-black text-white tracking-tight leading-tight">Algèbre Linéaire</h2>
            <p className="text-blue-100 font-medium mt-1">Prof. Sarah Connor</p>

            {/* Stats Badges */}
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
                <span className="material-symbols-outlined text-[18px] text-white">school</span>
                <span className="text-xs font-bold text-white uppercase tracking-wider">Module 4</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
                <span className="material-symbols-outlined text-[18px] text-white">schedule</span>
                <span className="text-xs font-bold text-white uppercase tracking-wider">45 min</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
                <span className="material-symbols-outlined text-[18px] text-white">star</span>
                <span className="text-xs font-bold text-white uppercase tracking-wider">4.9</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="px-6 mt-10">
        <h3 className="text-xl font-black text-white mb-4">À propos de ce cours</h3>
        <div className="p-6 rounded-3xl bg-card-dark border border-white/5 shadow-3d-card">
          <p className="text-slate-400 text-sm font-medium leading-relaxed">
            Introduction aux espaces vectoriels et aux matrices. Ce cours couvre les fondamentaux nécessaires pour l'examen final, avec une emphase sur la visualisation 3D des concepts géométriques.
          </p>
        </div>
      </section>

      {/* Course Supports */}
      <section className="px-6 mt-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-black text-white">Supports de cours</h3>
            <span className="size-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-black text-primary border border-primary/20">4</span>
          </div>
          <button className="text-sm font-bold text-primary">Tout voir</button>
        </div>

        <div className="flex flex-col gap-4">
          {supports.map((item) => (
            <div 
              key={item.id}
              className="group flex items-center justify-between p-4 rounded-[2rem] bg-card-dark border border-white/5 shadow-3d-card transition-all active:scale-[0.98]"
            >
              <div className="flex items-center gap-4">
                <div className={`size-14 rounded-2xl ${item.color} flex items-center justify-center shadow-icon-3d border-t border-white/20`}>
                  <span className="material-symbols-outlined text-white text-3xl">{item.icon}</span>
                </div>
                <div className="text-left">
                  <h4 className="text-base font-bold text-white leading-tight">{item.title}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${item.color}/20 text-white/70`}>
                      {item.type}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{item.info}</span>
                  </div>
                </div>
              </div>
              <button className="size-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-xl">{item.actionIcon}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Floating Action Button */}
      <div className="fixed bottom-28 left-0 right-0 px-6 z-50">
        <button className="w-full py-5 rounded-[2rem] bg-gradient-to-tr from-primary to-blue-400 shadow-[0_8px_30px_rgba(59,130,246,0.6)] flex items-center justify-center gap-3 text-white border border-white/20 active:scale-95 transition-all duration-300">
          <span className="text-base font-black uppercase tracking-widest drop-shadow-md">Commencer le module</span>
          <span className="material-symbols-outlined text-2xl animate-bounce">rocket_launch</span>
        </button>
      </div>
    </div>
  );
};

export default CourseDetailScreen;
