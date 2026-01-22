import { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import OnboardingFlow from './components/OnboardingFlow';
import Dashboard from './components/Dashboard';
import { ensureSession, clearSessionId, updateProfile } from './components/api';

export default function App() {
  const [currentView, setCurrentView] = useState<'login' | 'onboarding' | 'dashboard'>('login');
  const [user, setUser] = useState<any>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Create / restore API session (for chat memory)
    ensureSession().catch(() => {
      // If backend is down, UI can still render; chat will show error on send.
    });

    // Check if user is already logged in
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentView('dashboard');
    }

    // Check theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme as 'light' | 'dark');
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const handleLogin = (userData: any) => {
    setUser(userData);
    if (userData?.isNewUser) {
      setCurrentView('onboarding');
    } else {
      localStorage.setItem('user', JSON.stringify(userData));
      setCurrentView('dashboard');
    }
  };

  const handleOnboardingComplete = async (onboardingData: any) => {
    const updatedUser = { ...user, ...onboardingData, isNewUser: false };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));

    // Sync profile to backend so AI replies match grade/interests
    try {
      const sessionId = await ensureSession();
      await updateProfile(sessionId, {
        grade: updatedUser?.grade,
        interests: Array.isArray(updatedUser?.interests) ? updatedUser.interests : undefined,
      });
    } catch {
      // ignore; chat will still work, just less personalized if backend didn't get profile
    }

    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    clearSessionId(); // optional: clear chat memory too
    setUser(null);
    setCurrentView('login');
  };

  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const handleUserUpdate = async (updatedUser: any) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));

    // keep backend profile in sync when user edits it
    try {
      const sessionId = await ensureSession();
      await updateProfile(sessionId, {
        grade: updatedUser?.grade,
        interests: Array.isArray(updatedUser?.interests) ? updatedUser.interests : undefined,
      });
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 transition-colors duration-300">
      {currentView === 'login' && <LoginPage onLogin={handleLogin} />}
      {currentView === 'onboarding' && <OnboardingFlow user={user} onComplete={handleOnboardingComplete} />}
      {currentView === 'dashboard' && (
        <Dashboard
          user={user}
          onLogout={handleLogout}
          theme={theme}
          onThemeChange={handleThemeChange}
          onUserUpdate={handleUserUpdate}
        />
      )}
    </div>
  );
}
