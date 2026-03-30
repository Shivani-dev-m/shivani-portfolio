'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './ThemeProvider';
import { useState } from 'react';

export default function Lamp() {
  const { theme, toggleTheme } = useTheme();
  const isOn = theme === 'light';
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    toggleTheme();
    setTimeout(() => setClicked(false), 600);
  };

  return (
    <div className="fixed bottom-8 right-8 z-40 flex flex-col items-center gap-2">

      {/* Tooltip */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-medium text-gray-400 text-center leading-tight"
        >
          {isOn ? 'Turn off\nthe light' : 'Turn on\nthe light'}
        </motion.div>
      </AnimatePresence>

      {/* Lamp container */}
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex flex-col items-center"
        aria-label="Toggle theme"
      >
        {/* Glow effect when on */}
        <AnimatePresence>
          {isOn && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.3, 1] }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute bottom-0 w-24 h-24 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, #fbbf2480, transparent 70%)',
                filter: 'blur(8px)',
              }}
            />
          )}
        </AnimatePresence>

        {/* SVG Lamp */}
        <svg width="60" height="90" viewBox="0 0 60 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cord from top */}
          <line x1="30" y1="0" x2="30" y2="20" stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="3 2" />

          {/* Lamp shade */}
          <motion.path
            d="M15 35 L10 55 L50 55 L45 35 Z"
            animate={{
              fill: isOn ? '#fbbf24' : '#d1d5db',
              filter: isOn ? 'drop-shadow(0 4px 12px #fbbf2460)' : 'none',
            }}
            transition={{ duration: 0.4 }}
          />

          {/* Shade rim top */}
          <motion.rect
            x="14" y="33" width="32" height="4" rx="2"
            animate={{ fill: isOn ? '#f59e0b' : '#9ca3af' }}
            transition={{ duration: 0.4 }}
          />

          {/* Shade rim bottom */}
          <motion.rect
            x="8" y="53" width="44" height="4" rx="2"
            animate={{ fill: isOn ? '#f59e0b' : '#9ca3af' }}
            transition={{ duration: 0.4 }}
          />

          {/* Bulb glow inside shade */}
          <AnimatePresence>
            {isOn && (
              <motion.ellipse
                cx="30" cy="48"
                rx="10" ry="6"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity }}
                fill="#fff9c4"
              />
            )}
          </AnimatePresence>

          {/* Stand */}
          <motion.rect
            x="28" y="57" width="4" height="22" rx="2"
            animate={{ fill: isOn ? '#d97706' : '#9ca3af' }}
            transition={{ duration: 0.4 }}
          />

          {/* Base */}
          <motion.ellipse
            cx="30" cy="80" rx="14" ry="5"
            animate={{ fill: isOn ? '#d97706' : '#6b7280' }}
            transition={{ duration: 0.4 }}
          />

          {/* Click ripple */}
          <AnimatePresence>
            {clicked && (
              <motion.circle
                cx="30" cy="44"
                initial={{ r: 5, opacity: 0.8 }}
                animate={{ r: 25, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                fill={isOn ? '#fbbf24' : '#667eea'}
              />
            )}
          </AnimatePresence>
        </svg>

        {/* Light beam when on */}
        <AnimatePresence>
          {isOn && (
            <motion.div
              initial={{ opacity: 0, scaleY: 0 }}
              animate={{ opacity: 0.15, scaleY: 1 }}
              exit={{ opacity: 0, scaleY: 0 }}
              style={{
                transformOrigin: 'top',
                position: 'absolute',
                bottom: 5,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 80,
                height: 60,
                background: 'linear-gradient(to bottom, #fbbf24, transparent)',
                clipPath: 'polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)',
                pointerEvents: 'none',
              }}
            />
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}