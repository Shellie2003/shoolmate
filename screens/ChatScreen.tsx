
import React, { useState, useEffect, useRef } from 'react';
import { getStudyBuddyResponse } from '../lib/gemini';
import { MESSAGES } from '../constants';

type ChatCategory = 'IA' | 'TEACHERS' | 'GROUPS';

interface MessageLocal {
  id: string;
  text: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  createdAt: string; // ISO String for storage
  isAi?: boolean;
}

const ChatScreen: React.FC = () => {
  const [category, setCategory] = useState<ChatCategory>('IA');
  const [showHistory, setShowHistory] = useState(false);
  
  // State for AI Chat with LocalStorage persistence
  const [aiMessages, setAiMessages] = useState<MessageLocal[]>([]);
  
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load history on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('schoolmate_ai_history');
    if (savedHistory) {
      try {
        setAiMessages(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    } else {
      setAiMessages([
        {
          id: 'welcome',
          text: "Bonjour ! Je suis ton SchoolMate AI. Comment puis-je t'aider avec tes cours aujourd'hui ?",
          senderId: 'ai-study-buddy',
          senderName: 'SchoolMate AI',
          senderAvatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=schoolmate',
          createdAt: new Date().toISOString(),
          isAi: true
        }
      ]);
    }
  }, []);

  // Save history whenever aiMessages change
  useEffect(() => {
    if (aiMessages.length > 0) {
      localStorage.setItem('schoolmate_ai_history', JSON.stringify(aiMessages));
    }
  }, [aiMessages]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages, loading]);

  const clearHistory = () => {
    if (window.confirm("Voulez-vous vraiment effacer tout l'historique de chat ?")) {
      const welcome = {
        id: 'welcome',
        text: "Historique effacé. Je suis prêt pour de nouvelles questions !",
        senderId: 'ai-study-buddy',
        senderName: 'SchoolMate AI',
        senderAvatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=schoolmate',
        createdAt: new Date().toISOString(),
        isAi: true
      };
      setAiMessages([welcome]);
      localStorage.setItem('schoolmate_ai_history', JSON.stringify([welcome]));
      setShowHistory(false);
    }
  };

  const sendAiMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsgText = inputText;
    setInputText('');

    const newUserMsg: MessageLocal = {
      id: Date.now().toString(),
      text: userMsgText,
      senderId: 'user-123',
      senderName: 'Thomas',
      senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Thomas',
      createdAt: new Date().toISOString(),
      isAi: false
    };

    setAiMessages(prev => [...prev, newUserMsg]);
    setLoading(true);

    try {
      const history = aiMessages.slice(-8).map(m => ({
        role: m.isAi ? 'model' : 'user',
        parts: [{ text: m.text }]
      }));
      
      const aiResponse = await getStudyBuddyResponse(userMsgText, history);
      
      const aiMsg: MessageLocal = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        senderId: "ai-study-buddy",
        senderName: "SchoolMate AI",
        senderAvatar: "https://api.dicebear.com/7.x/bottts/svg?seed=schoolmate",
        createdAt: new Date().toISOString(),
        isAi: true
      };
      setAiMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error("Chat Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const renderAiChat = () => (
    <div className="flex flex-col h-full relative">
      {/* History Panel Overlay */}
      {showHistory && (
        <div className="absolute inset-0 z-50 glass flex flex-col animate-in slide-in-from-right duration-300">
           <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-xl font-black text-white">Historique IA</h3>
              <button onClick={() => setShowHistory(false)} className="size-8 rounded-full bg-white/5 flex items-center justify-center">
                 <span className="material-symbols-outlined text-sm">close</span>
              </button>
           </div>
           <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 hide-scrollbar">
              {aiMessages.filter(m => !m.isAi).length === 0 ? (
                <p className="text-slate-500 text-center mt-10">Aucun historique disponible.</p>
              ) : (
                aiMessages.filter(m => !m.isAi).reverse().map((m) => (
                  <button 
                    key={m.id} 
                    className="p-4 rounded-2xl bg-white/5 border border-white/5 text-left hover:bg-white/10 transition-colors group"
                  >
                    <p className="text-[10px] font-black text-primary uppercase mb-1">{new Date(m.createdAt).toLocaleDateString()} {new Date(m.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                    <p className="text-sm text-slate-300 truncate font-medium group-hover:text-white">{m.text}</p>
                  </button>
                ))
              )}
           </div>
           <div className="p-6 border-t border-white/10">
              <button 
                onClick={clearHistory}
                className="w-full py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-black uppercase tracking-widest hover:bg-red-500/20 transition-all"
              >
                Effacer tout l'historique
              </button>
           </div>
        </div>
      )}

      <main className="flex-1 overflow-y-auto px-4 pb-48 pt-4 hide-scrollbar">
        <div className="flex flex-col gap-4">
          {aiMessages.map((msg) => {
            const isMe = msg.senderId === 'user-123';
            return (
              <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                <div className={`flex gap-3 max-w-[85%] ${isMe ? 'flex-row-reverse' : ''}`}>
                  <div className={`size-8 rounded-lg overflow-hidden border border-white/10 shrink-0 ${msg.isAi ? 'bg-blue-600/30' : ''}`}>
                    <img src={msg.senderAvatar} alt={msg.senderName} className="w-full h-full object-cover" />
                  </div>
                  <div className={`rounded-2xl p-3 shadow-3d-card border ${isMe ? 'bg-primary/20 border-primary/30 rounded-tr-none' : 'bg-blue-900/20 border-blue-400/30 rounded-tl-none'}`}>
                    <div className="flex items-center justify-between gap-4 mb-1">
                      {!isMe && <p className="text-[10px] font-bold uppercase tracking-wider text-blue-300">{msg.senderName}</p>}
                      <p className="text-[9px] font-bold text-white/30">{new Date(msg.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                    </div>
                    <p className="text-sm text-white leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
          {loading && (
            <div className="flex gap-3 items-center ml-2">
              <div className="size-8 rounded-lg bg-blue-900/20 flex items-center justify-center">
                 <span className="material-symbols-outlined text-blue-400 animate-spin text-sm">smart_toy</span>
              </div>
              <p className="text-xs text-blue-400 font-medium animate-pulse">L'IA prépare une réponse...</p>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </main>

      <div className="fixed bottom-24 left-0 w-full z-40 px-4">
        <form onSubmit={sendAiMessage} className="glass rounded-3xl p-2 border border-white/10 shadow-2xl flex items-center gap-2 group hover:border-primary/40 transition-all">
          <input 
            className="flex-1 bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 text-sm h-10 font-medium pl-3" 
            placeholder="Pose une question à l'IA..."
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button 
            type="submit"
            disabled={loading || !inputText.trim()}
            className="h-12 w-12 rounded-2xl bg-gradient-to-b from-blue-400 to-blue-600 shadow-3d-button flex items-center justify-center border-t border-white/20 active:scale-95 disabled:opacity-50 transition-all"
          >
            <span className="material-symbols-outlined text-white text-xl">send</span>
          </button>
        </form>
      </div>
    </div>
  );

  const renderTeacherList = () => (
    <div className="px-4 pt-4 flex flex-col gap-4 overflow-y-auto pb-32 hide-scrollbar">
      {MESSAGES.map((chat) => (
        <div 
          key={chat.id}
          className="group relative bg-card-dark border border-white/5 rounded-[2rem] p-4 shadow-3d-card flex items-center gap-4 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <div className="relative shrink-0">
            <div className="size-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-700 p-[1px] shadow-icon-3d">
              <img src={chat.avatar} className="w-full h-full object-cover rounded-2xl border border-white/10" alt={chat.sender} />
            </div>
            {chat.isOnline && (
              <span className="absolute -bottom-1 -right-1 size-4 bg-emerald-500 border-2 border-card-dark rounded-full shadow-lg"></span>
            )}
          </div>
          <div className="flex-1 min-w-0 text-left">
            <div className="flex justify-between items-start mb-0.5">
              <h4 className="text-white font-bold truncate">{chat.sender}</h4>
              <span className="text-[10px] font-black text-slate-500 uppercase">{chat.time}</span>
            </div>
            <p className="text-slate-400 text-sm truncate font-medium">{chat.text}</p>
          </div>
          {chat.unreadCount && (
            <div className="size-6 rounded-full bg-primary flex items-center justify-center text-[10px] font-black text-white shadow-glow">
              {chat.unreadCount}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderGroupList = () => (
    <div className="px-4 pt-4 flex flex-col gap-4 overflow-y-auto pb-32 hide-scrollbar">
      {[
        { id: 'g1', name: 'Terminale S2 - Général', members: 32, last: 'Sarah: Quelqu\'un a fini le DM ?', icon: 'groups', color: 'purple' },
        { id: 'g2', name: 'Club Échecs ♟️', members: 12, last: 'M. Duval: Tournoi samedi prochain !', icon: 'extension', color: 'orange' },
        { id: 'g3', name: 'BDE Lycée', members: 8, last: 'Nico: On valide le thème de la fête ?', icon: 'celebration', color: 'pink' }
      ].map((group) => (
        <div 
          key={group.id}
          className="group relative bg-card-dark border border-white/5 rounded-[2rem] p-4 shadow-3d-card flex items-center gap-4 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <div className={`size-16 rounded-2xl bg-gradient-to-br from-${group.color}-500 to-${group.color}-700 flex items-center justify-center text-white shadow-icon-3d border border-white/10`}>
            <span className="material-symbols-outlined text-3xl">{group.icon}</span>
          </div>
          <div className="flex-1 min-w-0 text-left">
            <div className="flex justify-between items-start mb-0.5">
              <h4 className="text-white font-bold truncate">{group.name}</h4>
              <span className="text-[10px] font-black text-slate-500 uppercase">{group.members} membres</span>
            </div>
            <p className="text-slate-400 text-sm truncate font-medium">{group.last}</p>
          </div>
          <span className="material-symbols-outlined text-slate-600">chevron_right</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col h-screen text-left overflow-hidden">
      <header className="flex-none pt-12 pb-2 px-6 z-20 bg-background/95 backdrop-blur border-b border-white/5">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight">Discussions</h1>
            <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mt-0.5">Scolarité • Connecté</p>
          </div>
          <div className="flex items-center gap-3">
            {category === 'IA' && (
              <button 
                onClick={() => setShowHistory(true)}
                className="size-11 rounded-2xl bg-surface-dark border border-white/5 shadow-icon-3d flex items-center justify-center text-primary"
              >
                <span className="material-symbols-outlined">history</span>
              </button>
            )}
            <button className="size-11 rounded-2xl bg-surface-dark border border-white/5 shadow-icon-3d flex items-center justify-center text-slate-300">
              <span className="material-symbols-outlined">add_comment</span>
            </button>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex gap-2 p-1 bg-surface-dark rounded-2xl border border-white/5 mb-4 shadow-inner">
          {[
            { id: 'IA', label: 'IA Buddy', icon: 'smart_toy' },
            { id: 'TEACHERS', label: 'Profs', icon: 'school' },
            { id: 'GROUPS', label: 'Groupes', icon: 'groups' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setCategory(tab.id as ChatCategory);
                setShowHistory(false);
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${category === tab.id ? 'bg-primary text-white shadow-glow' : 'text-slate-500'}`}
            >
              <span className="material-symbols-outlined text-lg">{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 relative">
        {category === 'IA' && renderAiChat()}
        {category === 'TEACHERS' && renderTeacherList()}
        {category === 'GROUPS' && renderGroupList()}
      </div>
    </div>
  );
};

export default ChatScreen;
