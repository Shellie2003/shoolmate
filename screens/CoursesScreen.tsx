
import React, { useState } from 'react';
import { Screen } from '../types';
import { COURSES } from '../constants';

interface CoursesScreenProps {
  setScreen: (screen: Screen) => void;
}

const CoursesScreen: React.FC<CoursesScreenProps> = ({ setScreen }) => {
  const [selectedDay, setSelectedDay] = useState('Lundi');

  const weekDays = [
    { name: 'Lun', full: 'Lundi' },
    { name: 'Mar', full: 'Mardi' },
    { name: 'Mer', full: 'Mercredi' },
    { name: 'Jeu', full: 'Jeudi' },
    { name: 'Ven', full: 'Vendredi' }
  ];

  const filteredCourses = COURSES.filter(course => course.day === selectedDay);

  const hasCoursesOn = (day: string) => {
    return COURSES.some(course => course.day === day);
  };

  return (
    <div className="flex flex-col gap-6 pt-12 relative z-10 pb-28">
      <header className="px-6 flex items-center justify-between">
        <button 
          onClick={() => setScreen('HOME')}
          className="flex items-center justify-center w-10 h-10 rounded-xl bg-surface-dark shadow-icon-3d border border-white/5 text-slate-300 active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h1 className="text-xl font-black tracking-tight text-white uppercase tracking-widest">Emploi du Temps</h1>
        <button className="flex items-center justify-center w-10 h-10 rounded-xl bg-surface-dark shadow-icon-3d border border-white/5 text-primary">
          <span className="material-symbols-outlined">calendar_today</span>
        </button>
      </header>

      {/* Week Calendar Filter */}
      <section className="px-4">
        <div className="flex justify-between items-center bg-card-dark/50 p-2 rounded-[2rem] border border-white/5 shadow-inner">
          {weekDays.map((day) => {
            const active = selectedDay === day.full;
            const hasClass = hasCoursesOn(day.full);
            
            return (
              <button
                key={day.full}
                onClick={() => setSelectedDay(day.full)}
                className={`flex flex-col items-center gap-1.5 py-4 px-3 rounded-2xl transition-all duration-300 relative ${active ? 'bg-primary text-white shadow-glow scale-105 z-10' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <span className={`text-[10px] font-black uppercase tracking-tighter ${active ? 'text-blue-100' : 'text-slate-500'}`}>{day.name}</span>
                <span className="text-sm font-black">{day.full.substring(0, 1)}</span>
                
                {hasClass && (
                  <span className={`absolute bottom-2 size-1 rounded-full ${active ? 'bg-white shadow-[0_0_5px_white]' : 'bg-primary/50'}`}></span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <div className="px-6 flex flex-col gap-4 text-left">
        <div className="flex items-center justify-between px-1 mb-1">
          <h2 className="text-lg font-black text-white">{selectedDay}</h2>
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
            {filteredCourses.length} cours prévu{filteredCourses.length > 1 ? 's' : ''}
          </span>
        </div>

        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <button 
              key={course.id}
              onClick={() => setScreen('COURSE_DETAIL')}
              className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${course.color || 'from-slate-700 to-slate-900'} p-5 shadow-3d-card border border-white/10 group active:scale-[0.98] transition-all`}
            >
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-icon-3d">
                    <span className="material-symbols-outlined text-white text-3xl">{course.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white leading-tight">{course.title}</h3>
                    <p className="text-white/70 text-sm font-bold mt-0.5">{course.teacher}</p>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end gap-1">
                  <div className="px-2 py-0.5 rounded-lg bg-black/20 border border-white/10">
                    <p className="text-white font-black text-[11px] tracking-tight">{course.time}</p>
                  </div>
                  <div className="flex items-center gap-1 text-white/60">
                    <span className="material-symbols-outlined text-[14px]">location_on</span>
                    <span className="text-[10px] font-black uppercase tracking-wider">{course.room}</span>
                  </div>
                </div>
              </div>
            </button>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-16 px-6 bg-card-dark/30 rounded-[2.5rem] border border-dashed border-white/10">
            <div className="size-20 rounded-full bg-slate-800/50 flex items-center justify-center mb-4 border border-white/5">
              <span className="material-symbols-outlined text-4xl text-slate-600">bedtime</span>
            </div>
            <p className="text-slate-400 font-bold text-center">Aucun cours ce jour-là ! Profites-en pour te reposer ou réviser.</p>
          </div>
        )}
      </div>
      
      <div className="mx-6 p-5 rounded-3xl bg-primary/10 border border-primary/20 flex items-center gap-4 shadow-inner">
        <div className="h-10 w-10 shrink-0 rounded-2xl bg-primary/20 flex items-center justify-center text-primary shadow-icon-3d border border-primary/20">
          <span className="material-symbols-outlined">info</span>
        </div>
        <p className="text-[11px] text-blue-300/80 leading-relaxed font-bold uppercase tracking-tight">
          L'emploi du temps affiché est définitif pour le premier semestre 2023.
        </p>
      </div>
    </div>
  );
};

export default CoursesScreen;
