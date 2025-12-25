
import React, { useState, useEffect } from 'react';
import { Screen } from './types';
import Layout from './components/Layout';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import GradesScreen from './screens/GradesScreen';
import ChatScreen from './screens/ChatScreen';
import ProfileScreen from './screens/ProfileScreen';
import CoursesScreen from './screens/CoursesScreen';
import ActivityScreen from './screens/ActivityScreen';
import CalendarScreen from './screens/CalendarScreen';
import CourseDetailScreen from './screens/CourseDetailScreen';

const App: React.FC = () => {
  const [currentScreen, setScreen] = useState<Screen>('LOGIN');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simuler un temps de chargement initial
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setScreen('HOME');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setScreen('LOGIN');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#0f172a]">
         <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin shadow-glow"></div>
         <p className="mt-4 text-slate-400 font-medium animate-pulse">Initialisation locale...</p>
      </div>
    );
  }

  const renderScreen = () => {
    if (!isLoggedIn && currentScreen !== 'LOGIN') {
      return <LoginScreen onLogin={handleLogin} onRegister={handleLogin} />;
    }

    switch (currentScreen) {
      case 'LOGIN':
        return <LoginScreen onLogin={handleLogin} onRegister={handleLogin} />;
      case 'HOME':
        return <HomeScreen setScreen={setScreen} />;
      case 'GRADES':
        return <GradesScreen setScreen={setScreen} />;
      case 'COURSES':
        return <CoursesScreen setScreen={setScreen} />;
      case 'COURSE_DETAIL':
        return <CourseDetailScreen setScreen={setScreen} />;
      case 'ACTIVITY':
        return <ActivityScreen setScreen={setScreen} />;
      case 'CHAT':
        return <ChatScreen />;
      case 'PROFILE':
        return <ProfileScreen setScreen={setScreen} onLogout={handleLogout} />;
      case 'CALENDAR':
        return <CalendarScreen setScreen={setScreen} />;
      default:
        return <HomeScreen setScreen={setScreen} />;
    }
  };

  return (
    <Layout currentScreen={currentScreen} setScreen={setScreen} hideNav={currentScreen === 'LOGIN'}>
      {renderScreen()}
    </Layout>
  );
};

export default App;
