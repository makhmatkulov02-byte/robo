import { useState } from 'react';
import { Menu } from 'lucide-react';
import RobotAssistant from './RobotAssistant';
import ChatInterface from './ChatInterface';
import SubjectsMenu from './SubjectsMenu';
import ProfilePanel from './ProfilePanel';

interface DashboardProps {
  user: any;
  onLogout: () => void;
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
  onUserUpdate: (user: any) => void;
}

export default function Dashboard({
  user,
  onLogout,
  theme,
  onThemeChange,
  onUserUpdate,
}: DashboardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const handleSubjectSelect = (subject: string) => {
    setSelectedSubject(subject);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Top Navigation Bar */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between p-4 lg:p-6">
        {/* Menu Button */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="flex items-center gap-2 px-4 py-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all"
        >
          <Menu className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          <span className="font-semibold text-gray-800 dark:text-white hidden sm:inline">Subjects</span>
        </button>

        {/* Profile Button */}
        <button
          onClick={() => setIsProfileOpen(true)}
          className="flex items-center gap-3 px-4 py-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
            {user.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <span className="font-semibold text-gray-800 dark:text-white hidden sm:block">
            {user.name || 'User'}
          </span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row h-screen">
        {/* Left Side - Robot Assistant */}
        <div className="flex-1 flex items-center justify-center p-4 lg:p-8 pt-24 lg:pt-8">
          <RobotAssistant selectedSubject={selectedSubject} />
        </div>

        {/* Right Side - Chat Interface */}
        <div className="flex-1 flex items-center justify-center p-4 lg:p-8">
          <ChatInterface selectedSubject={selectedSubject} user={user} />
        </div>
      </div>

      {/* Sliding Subjects Menu */}
      <SubjectsMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onSubjectSelect={handleSubjectSelect}
        selectedSubject={selectedSubject}
      />

      {/* Sliding Profile Panel */}
      <ProfilePanel
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        user={user}
        theme={theme}
        onThemeChange={onThemeChange}
        onLogout={onLogout}
        onUserUpdate={onUserUpdate}
      />
    </div>
  );
}