
import React from 'react';
import { Screen } from '../types';
import { MOCK_USER, COURSES } from '../constants';

interface HomeScreenProps {
  setScreen: (screen: Screen) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ setScreen }) => {
  const currentCourse = COURSES[0];

  return (
    <div className="flex flex-col gap-8 px-6 pt-12 relative z-10 pb-20">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-left">
          <div className="relative group cursor-pointer" onClick={() => setScreen('PROFILE')}>
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-blue-400 to-purple-600 opacity-60 blur-md group-hover:opacity-100 transition duration-300"></div>
            <div className="relative h-12 w-12 rounded-full border-2 border-white/20 overflow-hidden bg-slate-800 shadow-inner">
              <img 
                alt="Student profile" 
                className="h-full w-full object-cover" 
                src={MOCK_USER.avatar} 
              />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-slate-500 font-medium">Bon retour,</span>
            <h2 className="text-2xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
              {MOCK_USER.name} 👋
            </h2>
          </div>
        </div>
        <button 
          onClick={() => setScreen('ACTIVITY')}
          className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-dark shadow-3d border border-white/20 text-slate-300 hover:scale-105 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2.5 right-3 h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-surface-dark shadow-sm animate-pulse"></span>
        </button>
      </header>

      <section className="group">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-100">Prochain cours</h3>
          <div className="px-3 py-1 rounded-full bg-blue-900/40 border border-blue-800">
            <span className="text-xs font-bold text-blue-300 animate-pulse">À venir</span>
          </div>
        </div>
        
        {currentCourse ? (
          <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${currentCourse.color || 'from-blue-600 to-indigo-700'} p-6 shadow-3d text-white transition-transform duration-300 hover:scale-[1.02]`}>
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50 pointer-events-none"></div>
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-3xl"></div>
            <div className="relative z-10 flex justify-between items-start">
              <div className="flex flex-col gap-2 text-left">
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]"></span>
                  <span className="text-blue-100 text-sm font-medium tracking-wide">{currentCourse.time}</span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight drop-shadow-sm">{currentCourse.title}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <div className="p-1 rounded bg-white/10 backdrop-blur-md">
                    <span className="material-symbols-outlined text-blue-200 text-sm block">location_on</span>
                  </div>
                  <p className="text-blue-50 text-sm font-medium">{currentCourse.room} • {currentCourse.teacher}</p>
                </div>
              </div>
              <div className="h-16 w-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md border border-white/20 group-hover:rotate-6 transition-transform">
                <span className="material-symbols-outlined text-white text-4xl">{currentCourse.icon}</span>
              </div>
            </div>
            <div className="mt-8 flex items-center justify-between">
              <div className="flex -space-x-3 pl-1">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-9 w-9 rounded-full border-2 border-indigo-500 shadow-lg bg-slate-900 overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/40/40`} alt="Avatar" />
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setScreen('COURSES')}
                className="flex items-center gap-2 rounded-xl bg-white/20 pl-4 pr-3 py-2 text-xs font-bold text-white shadow-lg border border-white/10 hover:bg-white/30 transition-all"
              >
                <span>Détails</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward_ios</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="p-10 rounded-3xl bg-card-dark border border-dashed border-white/10 text-center">
            <p className="text-slate-500 font-medium">Aucun cours prévu aujourd'hui</p>
          </div>
        )}
      </section>

      <section>
        <h3 className="text-lg font-bold mb-4 text-left px-1 text-slate-100">Accès Rapide</h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            { id: 'GRADES', label: 'Notes', icon: 'analytics', color: 'from-emerald-400 to-emerald-600' },
            { id: 'COURSES', label: 'Devoirs', icon: 'menu_book', color: 'from-orange-400 to-orange-600' },
            { id: 'CALENDAR', label: 'Agenda', icon: 'calendar_month', color: 'from-blue-400 to-blue-600' },
            { id: 'ACTIVITY', label: 'Activités', icon: 'notifications', color: 'from-red-400 to-red-600' }
          ].map(item => (
            <button 
              key={item.id} 
              onClick={() => setScreen(item.id as Screen)}
              className="flex flex-col items-center gap-3 group"
            >
              <div className={`relative flex h-16 w-16 items-center justify-center rounded-[1.2rem] bg-gradient-to-br ${item.color} shadow-icon-3d transition-all group-hover:-translate-y-2 group-active:scale-95 border-t border-white/20`}>
                <span className="material-symbols-outlined text-white text-[30px]">{item.icon}</span>
              </div>
              <span className="text-xs font-semibold text-slate-400 group-hover:text-white transition-colors">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4 px-1">
          <h3 className="text-lg font-bold text-slate-100">Cette semaine</h3>
          <button onClick={() => setScreen('CALENDAR')} className="text-sm font-semibold text-primary">Tout voir</button>
        </div>
        <div className="flex justify-between items-center rounded-3xl bg-card-dark p-5 shadow-3d border border-white/10">
          {[12, 13, 14, 15, 16].map((day, idx) => {
            const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
            const active = day === 14;
            return (
              <div 
                key={day} 
                onClick={() => setScreen('CALENDAR')}
                className={`flex flex-col items-center gap-1 transition-all ${active ? 'bg-gradient-to-b from-primary to-blue-600 text-white p-3 px-4 rounded-2xl shadow-glow transform scale-110' : 'group cursor-pointer hover:scale-105'}`}
              >
                <span className={`text-xs font-medium ${active ? 'opacity-90' : 'text-slate-400'}`}>{days[idx]}</span>
                <span className={`text-sm font-bold ${active ? 'text-xl' : 'text-slate-300'}`}>{day}</span>
                <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-white shadow-white' : 'bg-slate-600'}`}></span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default HomeScreen;
