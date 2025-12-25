
import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: () => void;
  onRegister: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simuler une connexion réussie
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 800);
  };

  return (
    <div className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-6 py-8">
      <div className="mb-8 flex flex-col items-center text-center [perspective:1000px]">
        <div className="relative mb-6 h-32 w-32 group cursor-default transition-transform duration-700 ease-in-out hover:scale-110">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-secondary blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>
          <div className="relative z-10 h-full w-full transform transition-all duration-500 hover:rotate-6">
            <div className="h-full w-full bg-contain bg-center bg-no-repeat drop-shadow-2xl animate-float" 
                 style={{ 
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDIAUgc3ZNF3_Sw2ZGvtOJiDSoOc3BX8aiwKwCVfJZPW8DrzWcUtLUwYvOPguw_nHOhnDVQIEWvlhlaytQm8sDm7e4yxs3UIKNuxqSpOQYPz201edxKtZfXSqGktwIieMzStP4Zs7HggwGg3GxBttCm2QprBi9wEcPRlpdBIRmaFdXKVVRA5WI_zulxLn7RKcTuyKNfyncRPIGeyGUbNdaDf-v5OEmlx7a93YvCBoN9yY6X23DZIn_lFtk7E_kvq5ljU72msReCjyXk')`,
                    filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))'
                 }}>
            </div>
          </div>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-2 text-white drop-shadow-lg">
          <span className="text-gradient">SchoolMate</span>
        </h1>
        <p className="text-slate-400 text-lg font-light max-w-[280px] leading-relaxed">
          {isRegisterMode ? 'Créez votre compte 3D' : 'Votre espace scolaire en 3 dimensions'}
        </p>
      </div>

      <div className="w-full max-w-[380px] p-1 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 shadow-3d-card backdrop-blur-md">
        <form onSubmit={handleAuth} className="w-full rounded-[1.4rem] bg-[#131c2e]/80 p-6 shadow-inner border border-white/5 space-y-5">
          <div className="group space-y-2 text-left">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 ml-1">E-mail</label>
            <div className="relative flex items-center w-full group/input">
              <div className="absolute inset-0 rounded-xl bg-[#0b1121] shadow-3d-input border border-white/5 transition-all duration-300 group-focus-within/input:border-primary/50"></div>
              <div className="relative z-10 ml-2 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#2b354f] to-[#1a2033] shadow-icon-3d border border-white/5">
                <span className="material-symbols-outlined text-slate-300 text-[20px]">mail</span>
              </div>
              <input 
                className="relative z-10 flex-1 border-none bg-transparent py-3.5 pl-3 pr-4 text-white placeholder-slate-600 focus:ring-0 text-base font-light" 
                placeholder="eleve@ecole.com" 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="group space-y-2 text-left">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 ml-1">Mot de passe</label>
            <div className="relative flex items-center w-full group/input">
              <div className="absolute inset-0 rounded-xl bg-[#0b1121] shadow-3d-input border border-white/5 transition-all duration-300 group-focus-within/input:border-primary/50"></div>
              <div className="relative z-10 ml-2 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#2b354f] to-[#1a2033] shadow-icon-3d border border-white/5">
                <span className="material-symbols-outlined text-slate-300 text-[20px]">lock</span>
              </div>
              <input 
                className="relative z-10 flex-1 border-none bg-transparent py-3.5 pl-3 pr-4 text-white placeholder-slate-600 focus:ring-0 text-base font-light" 
                placeholder="••••••••" 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="group relative w-full overflow-hidden rounded-xl outline-none transition-all duration-200 transform active:scale-[0.97]"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary blur opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
            <div className="relative flex items-center justify-center py-4 rounded-xl bg-gradient-to-b from-blue-500 to-blue-700 shadow-3d-button border-t border-white/20 transition-all hover:brightness-110">
              {loading ? (
                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span className="text-base font-bold text-white tracking-wide drop-shadow-md">
                    {isRegisterMode ? "S'inscrire" : "Se connecter"}
                  </span>
                  <span className="material-symbols-outlined ml-2 text-white/90 text-[20px] transition-transform group-hover:translate-x-1">arrow_forward</span>
                </>
              )}
            </div>
          </button>
        </form>
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-400">
        <span>{isRegisterMode ? "Déjà un compte ?" : "Pas encore de compte ?"}</span>
        <button 
          onClick={() => setIsRegisterMode(!isRegisterMode)} 
          className="font-bold text-white hover:text-primary transition-colors duration-300 relative group"
        >
          {isRegisterMode ? "Se connecter" : "S'inscrire"}
          <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
        </button>
      </div>
    </div>
  );
};

export default LoginScreen;
