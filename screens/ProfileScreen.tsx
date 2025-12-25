
import React from 'react';
import { Screen } from '../types';
import { MOCK_USER } from '../constants';

interface ProfileScreenProps {
  setScreen: (screen: Screen) => void;
  onLogout: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ setScreen, onLogout }) => {
  return (
    <div className="flex flex-col pt-12 relative z-10 pb-28">
      <header className="flex items-center justify-between p-4">
        <button 
          onClick={() => setScreen('HOME')}
          className="flex items-center justify-center w-10 h-10 rounded-xl bg-surface-dark shadow-icon-3d border border-white/5 text-slate-300 active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight text-white">Mon Profil</h1>
        <button className="flex items-center justify-center w-10 h-10 rounded-xl bg-surface-dark shadow-icon-3d border border-white/5 text-slate-300">
          <span className="material-symbols-outlined">settings</span>
        </button>
      </header>

      <section className="flex flex-col items-center mt-4 px-6">
        <div className="relative group cursor-pointer">
          <div className="absolute -inset-2 bg-gradient-to-tr from-primary to-purple-500 rounded-full blur opacity-40 animate-pulse"></div>
          <div className="relative p-2 bg-background rounded-full shadow-2xl">
            <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-surface-dark">
              <img 
                alt="Profile" 
                className="w-full h-full object-cover" 
                src={MOCK_USER.avatar} 
              />
            </div>
          </div>
          <div className="absolute bottom-1 right-1">
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-icon-3d border-2 border-background flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              <span>100%</span>
            </div>
          </div>
        </div>
        <div className="mt-6 text-center">
          <h2 className="text-3xl font-extrabold text-white drop-shadow-sm capitalize">{MOCK_USER.name}</h2>
          <p className="text-slate-500 font-medium mt-1">{MOCK_USER.grade} • {MOCK_USER.school}</p>
          <div className="inline-flex items-center gap-1.5 mt-3 px-4 py-1.5 rounded-full bg-surface-dark border border-primary/20 text-primary text-sm font-semibold">
            <span className="material-symbols-outlined text-sm">alternate_email</span>
            <span>thomas@schoolmate.com</span>
          </div>
        </div>
      </section>

      <section className="px-4 mt-8">
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Présence', value: '98%', color: 'from-blue-400 to-blue-600', icon: 'check_circle' },
            { label: 'Moyenne', value: MOCK_USER.average.toFixed(1), color: 'from-purple-400 to-purple-600', icon: 'analytics' },
            { label: 'Badges', value: '5', color: 'from-emerald-400 to-emerald-600', icon: 'military_tech' },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center justify-center p-4 rounded-2xl bg-surface-dark shadow-3d border border-white/5">
              <div className={`w-10 h-10 mb-2 rounded-full bg-gradient-to-br ${stat.color} shadow-icon-3d flex items-center justify-center text-white`}>
                <span className="material-symbols-outlined text-xl">{stat.icon}</span>
              </div>
              <p className="text-xl font-bold text-white">{stat.value}</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5 text-center">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 mt-8 flex flex-col gap-4 text-left">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2 mb-0">Paramètres du compte</h3>
        {[
          { label: 'Modifier le profil', sub: 'Mettre à jour vos informations', icon: 'edit_square', color: 'blue' },
          { label: 'Carte Étudiant', sub: 'QR Code et identifiant unique', icon: 'badge', color: 'purple' },
        ].map((item, i) => (
          <button key={i} className="group flex items-center justify-between p-4 rounded-2xl bg-surface-dark shadow-3d border border-white/5 transition-all">
            <div className="flex items-center gap-4">
              <div className={`relative w-12 h-12 shrink-0 bg-gradient-to-br from-${item.color}-400 to-${item.color}-700 rounded-2xl flex items-center justify-center shadow-icon-3d border-t border-white/30 text-white`}>
                <span className="material-symbols-outlined text-2xl">{item.icon}</span>
              </div>
              <div>
                <p className="text-base font-bold text-white">{item.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{item.sub}</p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </div>
          </button>
        ))}
        <button 
          onClick={onLogout}
          className="mt-2 w-full p-4 rounded-2xl border border-red-500/20 bg-red-500/5 text-red-500 font-bold flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-xl">logout</span>
          Se déconnecter
        </button>
      </section>
    </div>
  );
};

export default ProfileScreen;
