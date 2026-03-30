'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const words = ['<Hello />', 'Booting...', 'Loading Magic...', 'Almost There...'];

export default function Loader({ onComplete }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Progress bar
    const progressInterval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return p + 2;
      });
    }, 30);

    // Word cycling
    const wordInterval = setInterval(() => {
      setWordIndex(i => (i + 1) % words.length);
    }, 600);

    // Finish after ~1.8s
    const timeout = setTimeout(() => {
      clearInterval(wordInterval);
      setDone(true);
      setTimeout(onComplete, 800);
    }, 1800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(wordInterval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          key="loader"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-white"
        >
          {/* Background blobs */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute w-96 h-96 rounded-full pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              filter: 'blur(80px)',
              top: '20%',
              left: '30%',
            }}
          />

          {/* Logo */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', bounce: 0.5, duration: 0.8 }}
            className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-2xl mb-8"
            style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
          >
            SC
          </motion.div>

          {/* Cycling words */}
          <div className="h-8 mb-8 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={wordIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="text-lg font-mono font-bold text-transparent bg-clip-text text-center"
                style={{ backgroundImage: 'linear-gradient(135deg, #667eea, #764ba2)' }}
              >
                {words[wordIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Progress bar */}
          <div className="w-48 h-1 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${progress}%`,
                backgroundImage: 'linear-gradient(135deg, #667eea, #764ba2)',
              }}
              transition={{ duration: 0.1 }}
            />
          </div>

          {/* Progress number */}
          <motion.p
            className="text-xs text-gray-300 font-mono mt-3"
          >
            {progress}%
          </motion.p>

        </motion.div>
      ) : (
        // Curtain exit
        <motion.div
          key="curtain"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          style={{ transformOrigin: 'top' }}
          className="fixed inset-0 z-[99999] bg-white"
        />
      )}
    </AnimatePresence>
  );
}