'use client';
import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './ThemeProvider';

const links = ['About', 'Skills', 'Experience', 'Projects', 'Quiz', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [activeLink, setActiveLink] = useState('About');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    const sections = links.map(l => document.getElementById(l.toLowerCase()));
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting)
          setActiveLink(entry.target.id.charAt(0).toUpperCase() + entry.target.id.slice(1));
      }),
      { threshold: 0.3 }
    );
    sections.forEach(s => s && observer.observe(s));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const isDark = theme === 'dark';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <motion.a
          href="#about"
          whileHover={{ scale: 1.05 }}
          className="text-xl font-bold tracking-tight text-gray-600 hover:text-violet-500 transition-colors"
        >
          SC<span className="text-violet-500">.</span>
        </motion.a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1 relative">
          {links.map(l => (
            <li key={l} className="relative">
              <a
                href={`#${l.toLowerCase()}`}
                onMouseEnter={() => setHoveredLink(l)}
                onMouseLeave={() => setHoveredLink(null)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors block rounded-lg ${
                  activeLink === l && !hoveredLink
                    ? 'text-violet-600'
                    : hoveredLink === l
                    ? 'text-violet-500'
                    : 'text-gray-500'
                }`}
              >
                {(hoveredLink === l || (!hoveredLink && activeLink === l)) && (
                  <motion.span
                    layoutId="navPill"
                    className="absolute inset-0 rounded-lg"
                    style={{ background: 'linear-gradient(135deg, #667eea15, #764ba215)' }}
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.4 }}
                  />
                )}
                {(hoveredLink === l || (!hoveredLink && activeLink === l)) && (
                  <motion.span
                    layoutId="navUnderline"
                    className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full"
                    style={{ backgroundImage: 'linear-gradient(135deg, #667eea, #764ba2)' }}
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">{l}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-3">

          {/* Sky scene toggle */}
          {mounted && (
            <motion.button
              onClick={toggleTheme}
              whileTap={{ scale: 0.95 }}
              className="relative overflow-hidden rounded-full"
              style={{
                width: 64,
                height: 30,
                background: isDark
                  ? 'linear-gradient(135deg, #0f172a, #1e1b4b)'
                  : 'linear-gradient(135deg, #38bdf8, #7dd3fc)',
                boxShadow: isDark
                  ? 'inset 0 1px 3px rgba(0,0,0,0.5), 0 0 12px rgba(99,102,241,0.3)'
                  : 'inset 0 1px 3px rgba(0,0,0,0.1), 0 0 12px rgba(56,189,248,0.4)',
              }}
              aria-label="Toggle theme"
            >
              {/* Stars in dark mode */}
              <AnimatePresence>
                {isDark && (
                  <>
                    {[
                      { cx: 10, cy: 8, r: 1 },
                      { cx: 22, cy: 14, r: 0.8 },
                      { cx: 36, cy: 6, r: 1.2 },
                      { cx: 48, cy: 12, r: 0.7 },
                      { cx: 16, cy: 20, r: 0.9 },
                    ].map((star, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: [0.4, 1, 0.4], scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{
                          opacity: { duration: 1.5 + i * 0.3, repeat: Infinity },
                          scale: { duration: 0.3, delay: i * 0.08 },
                        }}
                        className="absolute rounded-full bg-white"
                        style={{
                          width: star.r * 2,
                          height: star.r * 2,
                          left: star.cx,
                          top: star.cy,
                        }}
                      />
                    ))}
                  </>
                )}
              </AnimatePresence>

              {/* Clouds in light mode */}
              <AnimatePresence>
                {!isDark && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 0.8, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.4 }}
                    className="absolute"
                    style={{ left: 4, top: 8 }}
                  >
                    <div className="relative">
                      <div className="absolute bg-white rounded-full" style={{ width: 14, height: 8, top: 2, left: 0 }} />
                      <div className="absolute bg-white rounded-full" style={{ width: 10, height: 7, top: 0, left: 4 }} />
                      <div className="absolute bg-white rounded-full" style={{ width: 8, height: 6, top: 3, left: 8 }} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sun / Moon sliding orb */}
              <motion.div
                animate={{
                  x: isDark ? 36 : 2,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className="absolute top-1"
                style={{ width: 22, height: 22 }}
              >
                {/* Sun */}
                <AnimatePresence mode="wait">
                  {!isDark ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, scale: 0 }}
                      animate={{ rotate: 0, scale: 1 }}
                      exit={{ rotate: 90, scale: 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full rounded-full relative flex items-center justify-center"
                      style={{
                        background: 'radial-gradient(circle, #fef08a, #fbbf24)',
                        boxShadow: '0 0 8px rgba(251,191,36,0.8)',
                      }}
                    >
                      {/* Sun rays */}
                      {[0, 45, 90, 135].map(deg => (
                        <motion.div
                          key={deg}
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: deg / 180 }}
                          className="absolute bg-yellow-300 rounded-full"
                          style={{
                            width: 2, height: 4,
                            top: '50%', left: '50%',
                            transformOrigin: '50% 150%',
                            transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-150%)`,
                          }}
                        />
                      ))}
                    </motion.div>
                  ) : (
                    // Moon
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, scale: 0 }}
                      animate={{ rotate: 0, scale: 1 }}
                      exit={{ rotate: -90, scale: 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full rounded-full relative"
                      style={{
                        background: 'radial-gradient(circle at 35% 35%, #e2e8f0, #94a3b8)',
                        boxShadow: '0 0 8px rgba(148,163,184,0.5)',
                      }}
                    >
                      {/* Moon craters */}
                      <div className="absolute rounded-full bg-slate-400 opacity-40" style={{ width: 5, height: 5, top: 4, left: 4 }} />
                      <div className="absolute rounded-full bg-slate-400 opacity-30" style={{ width: 3, height: 3, top: 12, left: 10 }} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

            </motion.button>
          )}

          {/* Mobile menu button */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-1"
          >
            {links.map(l => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
                  activeLink === l
                    ? 'text-violet-600 bg-violet-50'
                    : 'text-gray-600 hover:text-violet-500 hover:bg-gray-50'
                }`}
              >
                {l}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}