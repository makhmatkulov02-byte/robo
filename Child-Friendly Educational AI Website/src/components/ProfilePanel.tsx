import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  User,
  Sun,
  Moon,
  Globe as GlobeIcon,
  Lock,
  BarChart3,
  LogOut,
  Camera,
  Edit,
  Crown,
  Check,
  MessageSquare,
  BookOpen,
  TrendingUp,
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProfilePanelProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
  onLogout: () => void;
  onUserUpdate: (user: any) => void;
}

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'uz', name: 'O\'zbek', flag: '🇺🇿' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
];

const subscriptionPlans = [
  {
    id: 'basic',
    name: 'Basic',
    price: '$0',
    period: 'Free Forever',
    color: 'from-gray-400 to-gray-500',
    features: [
      '10 chats per day',
      'Basic subjects',
      'Text chat only',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$9.99',
    period: 'per month',
    color: 'from-purple-500 to-pink-500',
    popular: true,
    features: [
      'Unlimited chats',
      'All subjects',
      'Voice input',
      'Priority support',
      'Progress tracking',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$19.99',
    period: 'per month',
    color: 'from-yellow-400 to-orange-500',
    features: [
      'Everything in Pro',
      '1-on-1 tutoring sessions',
      'Personalized study plans',
      'Downloadable resources',
      'Certificate of completion',
    ],
  },
];

export default function ProfilePanel({
  isOpen,
  onClose,
  user,
  theme,
  onThemeChange,
  onLogout,
  onUserUpdate,
}: ProfilePanelProps) {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editedName, setEditedName] = useState(user.name || '');
  const [selectedLanguage, setSelectedLanguage] = useState(user.language || 'en');

  const handleSaveProfile = () => {
    onUserUpdate({ ...user, name: editedName, language: selectedLanguage });
    setIsEditingProfile(false);
  };

  // Mock statistics
  const stats = {
    totalChats: 127,
    mostStudiedSubjects: [
      { name: 'Math', count: 45 },
      { name: 'Science', count: 32 },
      { name: 'English', count: 28 },
    ],
  };

  // Mock activity data for the last 7 days
  const activityData = [
    { day: 'Mon', minutes: 45 },
    { day: 'Tue', minutes: 60 },
    { day: 'Wed', minutes: 30 },
    { day: 'Thu', minutes: 75 },
    { day: 'Fri', minutes: 55 },
    { day: 'Sat', minutes: 90 },
    { day: 'Sun', minutes: 40 },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Profile Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[450px] bg-white dark:bg-slate-800 shadow-2xl z-50 overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-purple-500 to-pink-500 p-6 z-10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Profile</h2>
                <button
                  onClick={onClose}
                  className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              {/* Profile Picture */}
              <div className="flex flex-col items-center">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-purple-300 to-pink-300 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                    {user.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <button className="absolute bottom-0 right-0 p-2 bg-white dark:bg-slate-700 rounded-full shadow-lg hover:scale-110 transition-transform">
                    <Camera className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  </button>
                </div>
                <h3 className="text-xl font-bold text-white mt-4">{user.name || 'User'}</h3>
                {user.email && (
                  <p className="text-sm text-purple-100 mt-1">{user.email}</p>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Name Section */}
              <div className="bg-gray-50 dark:bg-slate-700 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <User className="w-5 h-5" />
                    <span className="font-semibold">Full Name</span>
                  </div>
                  <button
                    onClick={() => setIsEditingProfile(!isEditingProfile)}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-slate-600 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  </button>
                </div>

                {isEditingProfile ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border-2 border-gray-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white focus:border-purple-500 focus:outline-none"
                    />
                    <button
                      onClick={handleSaveProfile}
                      className="w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
                    >
                      Save Changes
                    </button>
                  </div>
                ) : (
                  <p className="text-xl font-bold text-gray-800 dark:text-white">
                    {user.name || 'User'}
                  </p>
                )}

                {user.email && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{user.email}</p>
                )}
              </div>

              {/* Subscription Plans */}
              <div className="bg-gray-50 dark:bg-slate-700 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4 text-gray-700 dark:text-gray-300">
                  <Crown className="w-5 h-5" />
                  <span className="font-semibold">Subscription Plans</span>
                </div>

                <div className="space-y-3">
                  {subscriptionPlans.map((plan) => (
                    <motion.div
                      key={plan.id}
                      whileHover={{ scale: 1.02 }}
                      className={`relative p-4 rounded-xl border-2 transition-all cursor-pointer ${
                        plan.popular
                          ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
                          : 'border-gray-200 dark:border-slate-600 hover:border-purple-300 dark:hover:border-purple-700'
                      }`}
                    >
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold rounded-full">
                          MOST POPULAR
                        </div>
                      )}

                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-bold text-lg text-gray-800 dark:text-white">
                            {plan.name}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{plan.period}</p>
                        </div>
                        <div className={`text-2xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                          {plan.price}
                        </div>
                      </div>

                      <ul className="space-y-2">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                            <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        className={`w-full mt-4 py-2 rounded-xl font-semibold transition-all ${
                          plan.id === 'basic'
                            ? 'bg-gray-200 dark:bg-slate-600 text-gray-700 dark:text-gray-300'
                            : `bg-gradient-to-r ${plan.color} text-white hover:shadow-lg`
                        }`}
                      >
                        {plan.id === 'basic' ? 'Current Plan' : 'Upgrade'}
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Theme Switcher */}
              <div className="bg-gray-50 dark:bg-slate-700 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4 text-gray-700 dark:text-gray-300">
                  <Sun className="w-5 h-5" />
                  <span className="font-semibold">Theme</span>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => onThemeChange('light')}
                    className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                      theme === 'light'
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                        : 'bg-gray-200 dark:bg-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300'
                    }`}
                  >
                    <Sun className="w-5 h-5" />
                    Day
                  </button>
                  <button
                    onClick={() => onThemeChange('dark')}
                    className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                      theme === 'dark'
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                        : 'bg-gray-200 dark:bg-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300'
                    }`}
                  >
                    <Moon className="w-5 h-5" />
                    Night
                  </button>
                </div>
              </div>

              {/* Language Selector */}
              <div className="bg-gray-50 dark:bg-slate-700 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4 text-gray-700 dark:text-gray-300">
                  <GlobeIcon className="w-5 h-5" />
                  <span className="font-semibold">Language</span>
                </div>

                <div className="space-y-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setSelectedLanguage(lang.code);
                        onUserUpdate({ ...user, language: lang.code });
                      }}
                      className={`w-full py-3 px-4 rounded-xl font-semibold transition-all flex items-center gap-3 ${
                        selectedLanguage === lang.code
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                          : 'bg-gray-200 dark:bg-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-slate-500'
                      }`}
                    >
                      <span className="text-2xl">{lang.flag}</span>
                      <span>{lang.name}</span>
                      {selectedLanguage === lang.code && (
                        <span className="ml-auto">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Change Password */}
              <button className="w-full bg-gray-50 dark:bg-slate-700 rounded-2xl p-5 flex items-center gap-3 hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors">
                <Lock className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                <span className="font-semibold text-gray-700 dark:text-gray-300">
                  Change Password
                </span>
              </button>

              {/* AI Statistics & Analysis */}
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4 text-gray-700 dark:text-gray-300">
                  <BarChart3 className="w-5 h-5" />
                  <span className="font-semibold">AI Statistics & Analysis</span>
                </div>

                {/* Number of Chats */}
                <div className="bg-white dark:bg-slate-800 rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                        {stats.totalChats}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Total Chats</p>
                    </div>
                  </div>
                </div>

                {/* Most Studied Subjects */}
                <div className="bg-white dark:bg-slate-800 rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    <h4 className="font-semibold text-gray-800 dark:text-white">
                      Most Studied Subjects
                    </h4>
                  </div>
                  <div className="space-y-2">
                    {stats.mostStudiedSubjects.map((subject, index) => (
                      <div key={subject.name} className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white ${
                          index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-400'
                        }`}>
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-800 dark:text-white">
                            {subject.name}
                          </p>
                          <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-2 mt-1">
                            <div
                              className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                              style={{ width: `${(subject.count / 50) * 100}%` }}
                            />
                          </div>
                        </div>
                        <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                          {subject.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Daily Activity Graph */}
                <div className="bg-white dark:bg-slate-800 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    <h4 className="font-semibold text-gray-800 dark:text-white">
                      Daily Activity (Last 7 Days)
                    </h4>
                  </div>
                  <ResponsiveContainer width="100%" height={150}>
                    <AreaChart data={activityData}>
                      <defs>
                        <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#ec4899" stopOpacity={0.1} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="day" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                      <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: theme === 'dark' ? '#1e293b' : '#fff',
                          border: 'none',
                          borderRadius: '8px',
                          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="minutes"
                        stroke="#a855f7"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorActivity)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                  <p className="text-xs text-gray-600 dark:text-gray-400 text-center mt-2">
                    Study time in minutes per day
                  </p>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={onLogout}
                className="w-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-2xl p-5 flex items-center justify-center gap-3 font-semibold hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}