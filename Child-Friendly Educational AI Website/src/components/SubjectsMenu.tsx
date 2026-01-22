import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, Beaker, Clock, Palette, Globe, Calculator, Music, Code } from 'lucide-react';

interface SubjectsMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSubjectSelect: (subject: string) => void;
  selectedSubject: string | null;
}

const subjects = [
  {
    id: 'math',
    name: 'Math',
    icon: Calculator,
    color: 'from-blue-400 to-cyan-400',
    description: 'Numbers, equations & problem solving',
  },
  {
    id: 'science',
    name: 'Science',
    icon: Beaker,
    color: 'from-green-400 to-emerald-400',
    description: 'Experiments, physics & biology',
  },
  {
    id: 'history',
    name: 'History',
    icon: Clock,
    color: 'from-amber-400 to-orange-400',
    description: 'Past events & civilizations',
  },
  {
    id: 'english',
    name: 'English',
    icon: BookOpen,
    color: 'from-purple-400 to-indigo-400',
    description: 'Reading, writing & grammar',
  },
  {
    id: 'art',
    name: 'Art',
    icon: Palette,
    color: 'from-pink-400 to-rose-400',
    description: 'Drawing, painting & creativity',
  },
  {
    id: 'geography',
    name: 'Geography',
    icon: Globe,
    color: 'from-teal-400 to-cyan-400',
    description: 'Maps, countries & cultures',
  },
  {
    id: 'music',
    name: 'Music',
    icon: Music,
    color: 'from-violet-400 to-purple-400',
    description: 'Notes, rhythm & instruments',
  },
  {
    id: 'coding',
    name: 'Coding',
    icon: Code,
    color: 'from-orange-400 to-red-400',
    description: 'Programming & technology',
  },
];

export default function SubjectsMenu({
  isOpen,
  onClose,
  onSubjectSelect,
  selectedSubject,
}: SubjectsMenuProps) {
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

          {/* Menu Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 bottom-0 w-full sm:w-96 bg-white dark:bg-slate-800 shadow-2xl z-50 overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-purple-500 to-pink-500 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">Choose a Subject</h2>
              <button
                onClick={onClose}
                className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Subjects Grid */}
            <div className="p-6 space-y-4">
              {subjects.map((subject, index) => {
                const Icon = subject.icon;
                const isSelected = selectedSubject === subject.name;

                return (
                  <motion.button
                    key={subject.id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSubjectSelect(subject.name)}
                    className={`w-full p-5 rounded-2xl transition-all ${
                      isSelected
                        ? 'ring-4 ring-purple-500 shadow-xl'
                        : 'bg-gray-50 dark:bg-slate-700 hover:shadow-lg'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center shadow-md flex-shrink-0`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      {/* Text */}
                      <div className="flex-1 text-left">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                          {subject.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {subject.description}
                        </p>
                      </div>

                      {/* Selected Indicator */}
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0"
                        >
                          <span className="text-white text-lg">✓</span>
                        </motion.div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="p-6 bg-gray-50 dark:bg-slate-900">
              <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                Select a subject to start your learning adventure! 🚀
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
