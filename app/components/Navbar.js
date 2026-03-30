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
  const navRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    // Intersection observer to highlight active section
    const sections = links.map(l => document.getElementById(l.toLowerCase()));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id.charAt(0).toUpperCase() + entry.target.id.slice(1));
          }
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach(s => s && observer.observe(s));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const isDark = theme === 'dark';
  const displayLink = hoveredLink || activeLink;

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
        <ul ref={navRef} className="hidden md:flex items-center gap-1 relative">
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
                {/* Sliding background pill */}
                {(hoveredLink === l || (!hoveredLink && activeLink === l)) && (
                  <motion.span
                    layoutId="navPill"
                    className="absolute inset-0 rounded-lg"
                    style={{ background: 'linear-gradient(135deg, #667eea15, #764ba215)' }}
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.4 }}
                  />
                )}

                {/* Sliding underline */}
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

          {/* Theme toggle */}
          {/* {mounted && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center border border-gray-200 bg-white text-lg shadow-sm"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={isDark ? 'sun' : 'moon'}
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.2 }}
                >
                  {isDark ? '☀️' : '🌙'}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          )} */}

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