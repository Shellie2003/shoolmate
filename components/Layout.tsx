
import React from 'react';
import { Screen } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: Screen;
  setScreen: (screen: Screen) => void;
  hideNav?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, currentScreen, setScreen, hideNav }) => {
  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto relative bg-[#0f172a] shadow-2xl overflow-hidden text-left">
      {/* Background Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-blue-600/10 blur-[120px] opacity-70"></div>
        <div className="absolute top-[40%] -right-[10%] w-[60%] h-[60%] rounded-full bg-purple-600/10 blur-[100px] opacity-60"></div>
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
      </div>

      <main className="flex-1 relative z-10 overflow-y-auto hide-scrollbar">
        {children}
      </main>

      {!hideNav && (
        <nav className="sticky bottom-0 left-0 right-0 z-50 glass pb-8 pt-3 px-6 border-t border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
          <ul className="flex justify-between items-end">
            <li className="w-16">
              <button 
                onClick={() => setScreen('HOME')}
                className={`flex flex-col items-center gap-1.5 transition-all w-full ${currentScreen === 'HOME' ? 'text-primary' : 'text-slate-500'}`}
              >
                <div className={`p-2 rounded-xl ${currentScreen === 'HOME' ? 'bg-primary/10' : ''}`}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: `'FILL' ${currentScreen === 'HOME' ? 1 : 0}, 'wght' 400` }}>home</span>
                </div>
                <span className="text-[10px] font-bold">Accueil</span>
              </button>
            </li>
            <li className="w-16">
              <button 
                onClick={() => setScreen('CALENDAR')}
                className={`flex flex-col items-center gap-1.5 transition-all w-full ${currentScreen === 'CALENDAR' ? 'text-primary' : 'text-slate-500'}`}
              >
                <div className={`p-2 rounded-xl ${currentScreen === 'CALENDAR' ? 'bg-primary/10' : ''}`}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: `'FILL' ${currentScreen === 'CALENDAR' ? 1 : 0}, 'wght' 400` }}>calendar_month</span>
                </div>
                <span className="text-[10px] font-bold">Agenda</span>
              </button>
            </li>
            <li className="relative -top-6">
              <button 
                onClick={() => setScreen('ACTIVITY')}
                className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-blue-400 shadow-[0_8px_25px_rgba(59,130,246,0.6)] border-[6px] border-[#0f172a] text-white hover:scale-110 transition-all duration-300 group`}
              >
                <div className="relative">
                  <span className="material-symbols-outlined drop-shadow-md text-3xl">notifications</span>
                  <span className="absolute -top-1 -right-1 size-3 bg-red-500 border-2 border-primary rounded-full animate-pulse"></span>
                </div>
              </button>
            </li>
            <li className="w-16">
              <button 
                onClick={() => setScreen('CHAT')}
                className={`flex flex-col items-center gap-1.5 transition-all w-full ${currentScreen === 'CHAT' ? 'text-primary' : 'text-slate-500'}`}
              >
                <div className={`p-2 rounded-xl ${currentScreen === 'CHAT' ? 'bg-primary/10' : ''}`}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: `'FILL' ${currentScreen === 'CHAT' ? 1 : 0}, 'wght' 400` }}>chat_bubble</span>
                </div>
                <span className="text-[10px] font-bold">Chat</span>
              </button>
            </li>
            <li className="w-16">
              <button 
                onClick={() => setScreen('COURSES')}
                className={`flex flex-col items-center gap-1.5 transition-all w-full ${currentScreen === 'COURSES' ? 'text-primary' : 'text-slate-500'}`}
              >
                <div className={`p-2 rounded-xl ${currentScreen === 'COURSES' ? 'bg-primary/10' : ''}`}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: `'FILL' ${currentScreen === 'COURSES' ? 1 : 0}, 'wght' 400` }}>school</span>
                </div>
                <span className="text-[10px] font-bold">Cours</span>
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default Layout;
