'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const codeSnippets = ['<dev/>', 'const', '=>', '{ }', '[]', '&&', '||', 'tsx', 'npm'];

export default function Cursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [snippet, setSnippet] = useState(null);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const move = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      setPos({ x, y });

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${x - 20}px, ${y - 20}px)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${x - 4}px, ${y - 4}px)`;
      }
    };

    const handleMouseDown = () => {
      setClicked(true);
      const s = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
      setSnippet({ text: s, id: Date.now() });
      setTimeout(() => setClicked(false), 300);
      setTimeout(() => setSnippet(null), 800);
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, [role="button"]')) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Hide default cursor */}
      <style>{`
        * { cursor: none !important; }
      `}</style>

      {/* Outer ring */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          width: hovered ? 48 : 40,
          height: hovered ? 48 : 40,
          borderRadius: hovered ? '8px' : '50%',
          border: `2px solid ${hovered ? '#764ba2' : '#667eea'}`,
          transition: 'width 0.2s, height 0.2s, border-radius 0.2s, border-color 0.2s, transform 0.08s linear',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(2px)',
          background: hovered ? 'rgba(102,126,234,0.08)' : 'transparent',
        }}
      >
        {/* Code bracket icon inside cursor when hovered */}
        {hovered && (
          <span style={{ fontSize: 10, color: '#764ba2', fontFamily: 'monospace', fontWeight: 'bold', pointerEvents: 'none' }}>
            {'</>'}
          </span>
        )}
      </div>

      {/* Inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          width: clicked ? 12 : 8,
          height: clicked ? 12 : 8,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          transition: 'width 0.15s, height 0.15s, transform 0.04s linear',
          marginTop: clicked ? -2 : 0,
          marginLeft: clicked ? -2 : 0,
        }}
      />

      {/* Code snippet burst on click */}
      <AnimatePresence>
        {snippet && (
          <motion.div
            key={snippet.id}
            initial={{ opacity: 1, y: 0, x: pos.x + 12, scale: 0.8 }}
            animate={{ opacity: 0, y: pos.y - 40, scale: 1.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="fixed top-0 left-0 pointer-events-none z-[9998] font-mono text-xs font-bold"
            style={{
              color: '#667eea',
              textShadow: '0 0 10px #667eea80',
              transform: `translate(${pos.x + 12}px, ${pos.y - 10}px)`,
            }}
          >
            {snippet.text}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}