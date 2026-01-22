import { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Book, Music, Gamepad2, Globe, Code, Rocket, Heart, ArrowRight, ArrowLeft, Calculator, Trophy } from 'lucide-react';

interface OnboardingFlowProps {
  user: any;
  onComplete: (data: any) => void;
}

const interests = [
  { id: 'math', name: 'Math', icon: Calculator, color: 'from-blue-400 to-cyan-400' },
  { id: 'science', name: 'Science', icon: Globe, color: 'from-teal-400 to-cyan-400' },
  { id: 'art', name: 'Art & Drawing', icon: Palette, color: 'from-pink-400 to-rose-400' },
  { id: 'sports', name: 'Sports', icon: Trophy, color: 'from-green-400 to-emerald-400' },
  { id: 'reading', name: 'Reading', icon: Book, color: 'from-blue-400 to-indigo-400' },
  { id: 'music', name: 'Music', icon: Music, color: 'from-purple-400 to-indigo-400' },
  { id: 'gaming', name: 'Gaming', icon: Gamepad2, color: 'from-orange-400 to-amber-400' },
  { id: 'space', name: 'Space & Astronomy', icon: Rocket, color: 'from-indigo-400 to-purple-400' },
  { id: 'animals', name: 'Animals & Nature', icon: Heart, color: 'from-green-400 to-lime-400' },
  { id: 'coding', name: 'Coding', icon: Code, color: 'from-red-400 to-orange-400' },
];

const grades = [
  '1st Grade', '2nd Grade', '3rd Grade', '4th Grade', '5th Grade',
  '6th Grade', '7th Grade', '8th Grade', '9th Grade', '10th Grade',
  '11th Grade', '12th Grade'
];

export default function OnboardingFlow({ user, onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [aboutMe, setAboutMe] = useState('');
  const [grade, setGrade] = useState('');
  const [age, setAge] = useState('');

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleComplete = () => {
    onComplete({
      interests: selectedInterests,
      aboutMe,
      grade,
      age,
    });
  };

  const canProceed = () => {
    if (step === 1) return age;
    if (step === 2) return grade;
    if (step === 3) return selectedInterests.length > 0;
    if (step === 4) return aboutMe.trim().length > 0;
    return false;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl"
      >
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">
              Step {step} of 4
            </span>
            <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
              {Math.round((step / 4) * 100)}%
            </span>
          </div>
          <div className="h-3 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(step / 4) * 100}%` }}
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
            />
          </div>
        </div>

        {/* Content Card */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-8 md:p-12"
        >
          {/* Step 1: Age */}
          {step === 1 && (
            <div>
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-3">
                  How old are you? 🎂
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  This helps us personalize your learning experience!
                </p>
              </div>

              <div className="max-w-2xl mx-auto">
                <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                  {Array.from({ length: 13 }, (_, i) => i + 6).map((a) => (
                    <motion.button
                      key={a}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setAge(a.toString())}
                      className={`py-6 rounded-2xl font-bold text-2xl transition-all ${
                        age === a.toString()
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                          : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:shadow-md'
                      }`}
                    >
                      {a}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Grade */}
          {step === 2 && (
            <div>
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-3">
                  What grade are you in? 📚
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  We'll tailor the content to your grade level!
                </p>
              </div>

              <div className="max-w-2xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {grades.map((g) => (
                    <motion.button
                      key={g}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setGrade(g)}
                      className={`py-5 rounded-2xl font-bold text-lg transition-all ${
                        grade === g
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                          : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:shadow-md'
                      }`}
                    >
                      {g}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Interests */}
          {step === 3 && (
            <div>
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-3">
                  What do you love? 🎉
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Select all the things that make you excited!
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {interests.map((interest) => {
                  const Icon = interest.icon;
                  const isSelected = selectedInterests.includes(interest.id);
                  return (
                    <motion.button
                      key={interest.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleInterest(interest.id)}
                      className={`relative p-6 rounded-2xl transition-all ${
                        isSelected
                          ? 'ring-4 ring-purple-500 shadow-lg'
                          : 'bg-gray-100 dark:bg-slate-700 hover:shadow-md'
                      }`}
                    >
                      <div
                        className={`w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${interest.color} flex items-center justify-center shadow-md`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-white">
                        {interest.name}
                      </p>
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-2 right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center"
                        >
                          <span className="text-white text-sm">✓</span>
                        </motion.div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 4: About Me */}
          {step === 4 && (
            <div>
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-3">
                  Tell us about yourself! ✨
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Don't worry, just a few words about what makes you awesome!
                </p>
              </div>

              <div className="max-w-2xl mx-auto">
                <textarea
                  value={aboutMe}
                  onChange={(e) => setAboutMe(e.target.value)}
                  placeholder="I love learning new things and exploring..."
                  rows={6}
                  className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:border-purple-500 focus:outline-none transition-colors text-lg resize-none"
                />
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  {aboutMe.length} characters
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(step - 1)}
                className="flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:shadow-md transition-all"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </motion.button>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (step < 4) {
                  setStep(step + 1);
                } else {
                  handleComplete();
                }
              }}
              disabled={!canProceed()}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 font-bold rounded-xl transition-all ${
                canProceed()
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl'
                  : 'bg-gray-300 dark:bg-slate-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
              }`}
            >
              {step < 4 ? (
                <>
                  Next
                  <ArrowRight className="w-5 h-5" />
                </>
              ) : (
                <>
                  Start Adventure! 🚀
                </>
              )}
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}