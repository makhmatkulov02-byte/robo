import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface RobotAssistantProps {
  selectedSubject: string | null;
}

export default function RobotAssistant({ selectedSubject }: RobotAssistantProps) {
  return (
    <div className="relative w-full max-w-lg">
      {/* Background glow effect */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full blur-3xl"
      />

      {/* Robot Container */}
      <div className="relative">
        {/* Floating animation */}
        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* Robot Body */}
          <div className="relative">
            {/* Head */}
            <div className="relative mx-auto w-48 h-48">
              {/* Main head shape */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-purple-400 to-pink-500 rounded-[3rem] shadow-2xl">
                {/* Antenna */}
                <motion.div
                  animate={{
                    rotate: [-10, 10, -10],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute -top-8 left-1/2 -translate-x-1/2 w-2 h-8 bg-gradient-to-t from-purple-500 to-purple-300 rounded-full"
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.3, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full shadow-lg"
                  >
                    <Sparkles className="w-3 h-3 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  </motion.div>
                </motion.div>

                {/* Eyes */}
                <div className="absolute top-12 left-1/2 -translate-x-1/2 flex gap-8">
                  <motion.div
                    animate={{
                      scaleY: [1, 0.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      times: [0, 0.5, 0.51],
                    }}
                    className="w-8 h-10 bg-white rounded-full shadow-inner flex items-center justify-center"
                  >
                    <motion.div
                      animate={{
                        x: [-2, 2, -2],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="w-4 h-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full"
                    />
                  </motion.div>
                  <motion.div
                    animate={{
                      scaleY: [1, 0.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      times: [0, 0.5, 0.51],
                    }}
                    className="w-8 h-10 bg-white rounded-full shadow-inner flex items-center justify-center"
                  >
                    <motion.div
                      animate={{
                        x: [-2, 2, -2],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="w-4 h-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full"
                    />
                  </motion.div>
                </div>

                {/* Smile */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-20 h-10 border-b-4 border-white rounded-b-full" />

                {/* Cheek circles */}
                <div className="absolute bottom-16 left-8 w-6 h-6 bg-pink-300 rounded-full opacity-60" />
                <div className="absolute bottom-16 right-8 w-6 h-6 bg-pink-300 rounded-full opacity-60" />
              </div>

              {/* Ears/Side panels */}
              <div className="absolute top-16 -left-6 w-8 h-12 bg-gradient-to-br from-purple-400 to-purple-500 rounded-2xl shadow-lg" />
              <div className="absolute top-16 -right-6 w-8 h-12 bg-gradient-to-br from-purple-400 to-purple-500 rounded-2xl shadow-lg" />
            </div>

            {/* Body */}
            <div className="relative mx-auto w-56 h-40 mt-4">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-purple-400 to-pink-500 rounded-[2rem] shadow-2xl">
                {/* Screen/Panel */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 w-32 h-16 bg-gradient-to-br from-cyan-300 to-blue-400 rounded-2xl shadow-inner overflow-hidden">
                  <motion.div
                    animate={{
                      x: ['-100%', '100%'],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="w-full h-1 bg-white/50 absolute top-1/2"
                  />
                  {selectedSubject && (
                    <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-xs">
                      {selectedSubject}
                    </div>
                  )}
                </div>

                {/* Control buttons */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      animate={{
                        backgroundColor: [
                          'rgb(239, 68, 68)',
                          'rgb(34, 197, 94)',
                          'rgb(59, 130, 246)',
                          'rgb(239, 68, 68)',
                        ],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                      className="w-3 h-3 rounded-full shadow-md"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Arms */}
            <motion.div
              animate={{
                rotate: [-15, 15, -15],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute top-52 left-4 w-12 h-32 bg-gradient-to-b from-purple-400 to-purple-500 rounded-3xl shadow-lg"
              style={{ transformOrigin: 'top center' }}
            >
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-10 bg-gradient-to-br from-pink-400 to-pink-500 rounded-full shadow-md" />
            </motion.div>
            <motion.div
              animate={{
                rotate: [15, -15, 15],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute top-52 right-4 w-12 h-32 bg-gradient-to-b from-purple-400 to-purple-500 rounded-3xl shadow-lg"
              style={{ transformOrigin: 'top center' }}
            >
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-10 bg-gradient-to-br from-pink-400 to-pink-500 rounded-full shadow-md" />
            </motion.div>
          </div>
        </motion.div>

        {/* Welcome message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Hi! I'm Your AI Tutor! 🤖
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Ask me anything, I'm here to help you learn!
          </p>
        </motion.div>
      </div>
    </div>
  );
}
