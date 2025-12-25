
import React, { useState } from 'react';
import { Screen } from '../types';
import { ACTIVITY_FEED, MOCK_USER } from '../constants';

interface ActivityScreenProps {
  setScreen: (screen: Screen) => void;
}

const ActivityScreen: React.FC<ActivityScreenProps> = ({ setScreen }) => {
  const [filter, setFilter] = useState<'Tout' | 'Non lu' | 'Notes' | 'Devoirs'>('Tout');

  const filteredItems = ACTIVITY_FEED.filter(item => {
    if (filter === 'Tout') return true;
    if (filter === 'Non lu') return !item.isRead;
    if (filter === 'Notes') return item.type === 'note';
    if (filter === 'Devoirs') return item.type === 'devoir';
    return true;
  });

  const unreadCount = ACTIVITY_FEED.filter(i => !i.isRead).length;

  const renderCard = (item: any) => {
    const colorClasses: Record<string, string> = {
      cyan: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30',
      orange: 'from-orange-500/20 to-red-500/20 border-orange-500/30',
      purple: 'from-purple-500/20 to-pink-500/20 border-purple-500/30',
      emerald: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30',
      slate: 'from-slate-700/20 to-slate-800/20 border-slate-600/30'
    };

    const accentColors: Record<string, string> = {
      cyan: 'bg-cyan-500',
      orange: 'bg-orange-500',
      purple: 'bg-purple-500',
      emerald: 'bg-emerald-500',
      slate: 'bg-slate-500'
    };

    return (
      <div key={item.id} className={`relative flex flex-col p-4 rounded-[1.8rem] bg-gradient-to-br ${colorClasses[item.color] || colorClasses.slate} border border-white/5 shadow-3xl overflow-hidden mb-4 group transition-all active:scale-[0.98]`}>
        {/* Left Accent Bar */}
        <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${accentColors[item.color]}`}></div>
        
        <div className="flex items-start gap-4">
          <div className="size-16 rounded-2xl bg-card-dark/80 flex items-center justify-center border border-white/10 shadow-icon-3d">
            <span className={`material-symbols-outlined text-3xl ${item.color === 'cyan' ? 'text-cyan-400' : item.color === 'orange' ? 'text-orange-400' : item.color === 'purple' ? 'text-purple-400' : item.color === 'emerald' ? 'text-emerald-400' : 'text-slate-400'}`}>
              {item.icon}
            </span>
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md ${accentColors[item.color]} text-white`}>
                {item.type}
              </span>
              <span className="text-[11px] font-bold text-slate-500">{item.time}</span>
            </div>

            <h3 className="text-lg font-extrabold text-white mt-2 leading-tight">{item.title}</h3>
            {item.subtitle && <p className="text-sm font-semibold text-slate-400 mt-0.5">{item.subtitle}</p>}
            
            {item.type === 'note' && item.value && (
              <div className="flex items-baseline gap-2 mt-3">
                <span className="text-4xl font-black text-emerald-400">{item.value}</span>
                <span className="text-sm font-bold text-slate-500">/ 20</span>
              </div>
            )}

            {item.content && <p className="text-sm text-slate-300 mt-3 leading-relaxed font-medium">{item.content}</p>}
          </div>
        </div>

        {item.footer || item.type === 'note' ? (
          <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
             <p className="text-xs font-bold text-slate-500">{item.footer || ""}</p>
             <button className="text-xs font-black text-primary flex items-center gap-1 group/btn">
                Détails <span className="material-symbols-outlined text-[14px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
             </button>
          </div>
        ) : null}
      </div>
    );
  };

  const groupedItems = filteredItems.reduce((acc: any, item) => {
    if (!acc[item.dateGroup]) acc[item.dateGroup] = [];
    acc[item.dateGroup].push(item);
    return acc;
  }, {});

  return (
    <div className="flex flex-col min-h-screen pt-12 relative z-10 pb-32">
      <header className="px-6 flex items-center justify-between mb-8">
        <button 
          onClick={() => setScreen('HOME')}
          className="size-11 rounded-2xl bg-surface-dark border border-white/5 shadow-icon-3d flex items-center justify-center text-slate-300"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <div className="text-center">
          <h1 className="text-2xl font-black text-white tracking-tight">Activité</h1>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{MOCK_USER.school}</p>
        </div>
        <button className="size-11 rounded-2xl bg-surface-dark border border-white/5 shadow-icon-3d flex items-center justify-center text-slate-300">
          <span className="material-symbols-outlined">mark_as_unread</span>
        </button>
      </header>

      {/* Filter Tabs */}
      <div className="px-6 flex items-center gap-3 overflow-x-auto hide-scrollbar mb-8">
        {['Tout', 'Non lu', 'Notes', 'Devoirs'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`px-6 py-3 rounded-2xl text-xs font-black tracking-widest uppercase border transition-all whitespace-nowrap ${filter === f ? 'bg-primary border-primary text-white shadow-glow' : 'bg-surface-dark border-white/5 text-slate-500'}`}
          >
            {f}
            {f === 'Non lu' && unreadCount > 0 && (
              <span className="ml-2 bg-red-500 text-white size-5 rounded-full inline-flex items-center justify-center text-[10px]">
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>

      <main className="px-6 flex-1 text-left">
        {Object.entries(groupedItems).map(([group, items]: [any, any]) => (
          <section key={group} className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-xl">
                  {group === "Aujourd'hui" ? "today" : "history"}
                </span>
              </div>
              <h2 className="text-xl font-black text-white">{group}</h2>
            </div>
            {items.map(renderCard)}
          </section>
        ))}
      </main>
    </div>
  );
};

export default ActivityScreen;
