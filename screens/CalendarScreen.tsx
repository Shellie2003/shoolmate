
import React, { useState } from 'react';
import { Screen, CalendarEvent } from '../types';
import { CALENDAR_EVENTS } from '../constants';

interface CalendarScreenProps {
  setScreen: (screen: Screen) => void;
}

const CalendarScreen: React.FC<CalendarScreenProps> = ({ setScreen }) => {
  const [activeTab, setActiveTab] = useState<'mois' | 'semaine'>('semaine');
  const [selectedDay, setSelectedDay] = useState(14);
  const [events, setEvents] = useState<CalendarEvent[]>(CALENDAR_EVENTS);
  const [isAddingEvent, setIsAddingEvent] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Form State
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('');
  const [newLoc, setNewLoc] = useState('');
  const [newType, setNewType] = useState<'exam' | 'homework' | 'activity' | 'course'>('course');
  const [newColor, setNewColor] = useState<'red' | 'blue' | 'green' | 'purple'>('blue');

  const days = [
    { name: 'LUN', date: 12, hasEvent: true, color: 'slate' },
    { name: 'MAR', date: 13, hasEvent: true, color: 'red' },
    { name: 'MER', date: 14, hasEvent: true, color: 'blue' },
    { name: 'JEU', date: 15, hasEvent: true, color: 'green' },
    { name: 'VEN', date: 16, hasEvent: false, color: 'slate' },
  ];

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newTime) return;

    const event: CalendarEvent = {
      id: Date.now().toString(),
      title: newTitle,
      time: newTime,
      location: newLoc || 'Non spécifié',
      color: newColor,
      icon: newType === 'exam' ? 'calculate' : newType === 'homework' ? 'book' : newType === 'activity' ? 'sports_soccer' : 'school',
      type: newType,
    };

    // Déclencher le feedback visuel de validation
    setShowSuccess(true);
    
    setTimeout(() => {
      setEvents([event, ...events]);
      setShowSuccess(false);
      setIsAddingEvent(false);
      // Reset form
      setNewTitle('');
      setNewTime('');
      setNewLoc('');
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen px-6 pt-12 relative z-10 pb-32">
      {/* Header Section */}
      <header className="flex items-center justify-between mb-2">
        <div className="text-left">
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Octobre</h1>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">2023</h2>
          <div className="flex items-center gap-2 mt-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Année Scolaire 2023-2024</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-surface-dark border border-white/5 shadow-3d-card text-white active:scale-95 transition-all">
          <span className="material-symbols-outlined text-primary text-xl">calendar_today</span>
          <span className="text-xs font-bold uppercase tracking-widest">Aujourd'hui</span>
        </button>
      </header>

      {/* Tabs View Selector */}
      <div className="mt-8 p-1.5 rounded-[1.8rem] bg-[#0b1224] border border-white/5 flex shadow-inner">
        <button 
          onClick={() => setActiveTab('mois')}
          className={`flex-1 py-4 rounded-[1.5rem] text-sm font-bold transition-all duration-300 ${activeTab === 'mois' ? 'bg-primary text-white shadow-glow' : 'text-slate-500'}`}
        >
          Mois
        </button>
        <button 
          onClick={() => setActiveTab('semaine')}
          className={`flex-1 py-4 rounded-[1.5rem] text-sm font-bold transition-all duration-300 ${activeTab === 'semaine' ? 'bg-primary text-white shadow-glow' : 'text-slate-500'}`}
        >
          Semaine
        </button>
      </div>

      {/* Horizontal Day Picker */}
      <div className="mt-8 flex justify-between items-center gap-2 overflow-x-auto hide-scrollbar py-4 px-1">
        {days.map((day) => {
          const isActive = selectedDay === day.date;
          return (
            <button 
              key={day.date}
              onClick={() => setSelectedDay(day.date)}
              className={`flex flex-col items-center gap-3 min-w-[70px] py-6 rounded-[2.2rem] transition-all duration-500 relative ${isActive ? 'bg-primary text-white scale-110 shadow-glow z-10' : 'bg-surface-dark/50 text-slate-500 border border-white/5'}`}
            >
              <span className={`text-[10px] font-black tracking-widest ${isActive ? 'text-blue-100' : 'text-slate-500'}`}>{day.name}</span>
              <span className={`text-2xl font-black ${isActive ? 'text-white' : 'text-slate-300'}`}>{day.date}</span>
              {day.hasEvent && (
                <div className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-white' : day.color === 'red' ? 'bg-red-500' : day.color === 'green' ? 'bg-emerald-500' : 'bg-slate-600'}`}></div>
              )}
            </button>
          );
        })}
      </div>

      {/* Events Title Section */}
      <div className="mt-10 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1 bg-primary rounded-full"></div>
          <h3 className="text-2xl font-bold text-white">Événements</h3>
        </div>
        <div className="px-4 py-1.5 rounded-full bg-surface-dark border border-white/5">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{events.length} au total</span>
        </div>
      </div>

      {/* Event Cards List */}
      <div className="flex flex-col gap-4 text-left">
        {events.map((event) => (
          <div 
            key={event.id}
            className={`group relative overflow-hidden rounded-[2rem] bg-card-dark border border-white/5 p-5 shadow-3d-card transition-all hover:scale-[1.02] active:scale-[0.98]`}
          >
            <div className={`absolute -right-8 -top-8 h-24 w-24 rounded-full blur-[40px] opacity-20 bg-${event.color === 'red' ? 'red' : event.color === 'blue' ? 'blue' : event.color === 'green' ? 'emerald' : 'purple'}-500`}></div>
            
            <div className="relative z-10 flex items-center gap-5">
              <div className={`size-16 rounded-2xl flex items-center justify-center shadow-icon-3d border-t border-white/10 ${event.color === 'red' ? 'bg-gradient-to-br from-red-500 to-red-700' : event.color === 'blue' ? 'bg-gradient-to-br from-blue-500 to-blue-700' : event.color === 'green' ? 'bg-gradient-to-br from-emerald-500 to-emerald-700' : 'bg-gradient-to-br from-purple-500 to-purple-700'}`}>
                <span className="material-symbols-outlined text-white text-3xl">{event.icon}</span>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-lg font-bold text-white truncate">{event.title}</h4>
                  {event.isUrgent && (
                    <span className="px-2 py-1 rounded-lg bg-red-500/20 text-red-500 text-[10px] font-black uppercase tracking-tighter border border-red-500/30 animate-pulse">
                      Urgent
                    </span>
                  )}
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    <span className="text-xs font-medium">{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span className="text-xs font-medium truncate">{event.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={() => setIsAddingEvent(true)}
        className="fixed bottom-32 right-8 h-16 w-16 rounded-full bg-gradient-to-tr from-primary to-blue-400 shadow-[0_8px_30px_rgba(59,130,246,0.6)] flex items-center justify-center text-white border-4 border-background z-50 hover:scale-110 active:scale-90 transition-all duration-300"
      >
        <span className="material-symbols-outlined text-4xl">add</span>
      </button>

      {/* Add Event Modal (BottomSheet Style) */}
      {isAddingEvent && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div 
            className="w-full max-w-md bg-[#131c2e] rounded-t-[3rem] border-t border-white/10 p-8 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] animate-in slide-in-from-bottom duration-500 ease-out"
          >
            {/* Header Modale */}
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black text-white">Nouveau Programme</h3>
              <button 
                onClick={() => setIsAddingEvent(false)}
                className="size-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 active:scale-90 transition-transform"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Formulaire */}
            <form onSubmit={handleAddEvent} className="flex flex-col gap-6 relative">
              
              {/* Overlay de Succès */}
              {showSuccess && (
                <div className="absolute inset-0 z-50 glass rounded-3xl flex flex-col items-center justify-center animate-in zoom-in duration-300 text-center p-6">
                  <div className="size-24 rounded-full bg-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.6)] flex items-center justify-center text-white mb-4 animate-bounce">
                    <span className="material-symbols-outlined text-5xl font-black">check</span>
                  </div>
                  <h4 className="text-xl font-black text-white">C'est noté !</h4>
                  <p className="text-slate-400 font-medium text-sm mt-1">Événement ajouté avec succès.</p>
                </div>
              )}

              {/* Title Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Titre de l'événement</label>
                <div className="relative">
                  <div className="absolute inset-0 rounded-2xl bg-[#0b1121] shadow-3d-input border border-white/5"></div>
                  <input 
                    autoFocus
                    className="relative z-10 w-full bg-transparent border-none py-4 px-5 text-white placeholder-slate-600 focus:ring-0 text-sm font-bold"
                    placeholder="ex: Révision Maths, Match de Foot..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Time & Location */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Horaire</label>
                  <div className="relative flex items-center">
                    <div className="absolute inset-0 rounded-2xl bg-[#0b1121] shadow-3d-input border border-white/5"></div>
                    <span className="relative z-10 material-symbols-outlined text-slate-600 ml-3 text-sm">schedule</span>
                    <input 
                      className="relative z-10 w-full bg-transparent border-none py-3 px-2 text-white placeholder-slate-600 focus:ring-0 text-xs font-bold"
                      placeholder="08:00 - 10:00"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Lieu</label>
                  <div className="relative flex items-center">
                    <div className="absolute inset-0 rounded-2xl bg-[#0b1121] shadow-3d-input border border-white/5"></div>
                    <span className="relative z-10 material-symbols-outlined text-slate-600 ml-3 text-sm">location_on</span>
                    <input 
                      className="relative z-10 w-full bg-transparent border-none py-3 px-2 text-white placeholder-slate-600 focus:ring-0 text-xs font-bold"
                      placeholder="Salle, Ville..."
                      value={newLoc}
                      onChange={(e) => setNewLoc(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Type Selector */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Catégorie</label>
                <div className="flex justify-between gap-2">
                  {[
                    { id: 'course', icon: 'school', label: 'Cours' },
                    { id: 'exam', icon: 'calculate', label: 'Examen' },
                    { id: 'homework', icon: 'book', label: 'Devoir' },
                    { id: 'activity', icon: 'sports_soccer', label: 'Sport' },
                  ].map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setNewType(type.id as any)}
                      className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-2xl border transition-all ${newType === type.id ? 'bg-primary/20 border-primary text-primary shadow-glow' : 'bg-white/5 border-white/5 text-slate-500'}`}
                    >
                      <span className="material-symbols-outlined text-xl">{type.icon}</span>
                      <span className="text-[9px] font-black uppercase">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selector */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Priorité (Couleur)</label>
                <div className="flex gap-4 px-2">
                  {(['red', 'blue', 'green', 'purple'] as const).map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setNewColor(color)}
                      className={`size-8 rounded-full shadow-lg transition-all ${newColor === color ? 'ring-4 ring-white/20 scale-125 shadow-glow' : 'scale-100 opacity-60'} ${color === 'red' ? 'bg-red-500' : color === 'blue' ? 'bg-blue-500' : color === 'green' ? 'bg-emerald-500' : 'bg-purple-500'}`}
                    ></button>
                  ))}
                </div>
              </div>

              {/* Bouton de Validation Final */}
              <button 
                type="submit"
                className="mt-4 w-full relative group active:scale-95 transition-all duration-200"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-400 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
                <div className="relative flex items-center justify-center gap-3 py-5 rounded-2xl bg-gradient-to-tr from-primary to-blue-500 shadow-3d-button text-white border border-white/20 overflow-hidden">
                  <span className="text-base font-black uppercase tracking-[0.2em] drop-shadow-md">Valider l'ajout</span>
                  <div className="size-7 rounded-full bg-white/20 flex items-center justify-center shadow-inner group-hover:rotate-12 transition-transform">
                    <span className="material-symbols-outlined text-[18px] font-black">check</span>
                  </div>
                </div>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarScreen;
