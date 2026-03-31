'use client';
import { useState, useEffect } from 'react';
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
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
            }`}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">

                {/* Logo */}
                <motion.a
                    href="#about"
                    whileHover={{ scale: 1.05 }}
                    className="text-xl font-bold tracking-tight text-gray-600 hover:text-violet-500 transition-colors flex-shrink-0"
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
                                className={`relative px-4 py-2 text-sm font-medium transition-colors block rounded-lg ${activeLink === l && !hoveredLink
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
                <div className="flex items-center gap-2 sm:gap-3">

                    {/* Sky scene toggle */}
                    {mounted && (
                        <motion.button
                            onClick={toggleTheme}
                            whileTap={{ scale: 0.95 }}
                            className="relative overflow-hidden rounded-full flex-shrink-0"
                            style={{
                                width: 56,
                                height: 28,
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
                                            { cx: 8, cy: 7, r: 1 },
                                            { cx: 20, cy: 13, r: 0.8 },
                                            { cx: 32, cy: 5, r: 1.2 },
                                            { cx: 44, cy: 11, r: 0.7 },
                                            { cx: 14, cy: 19, r: 0.9 },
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
                                                style={{ width: star.r * 2, height: star.r * 2, left: star.cx, top: star.cy }}
                                            />
                                        ))}
                                    </>
                                )}
                            </AnimatePresence>

                            {/* Cloud in light mode */}
                            <AnimatePresence>
                                {!isDark && (
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 0.8, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        transition={{ duration: 0.4 }}
                                        className="absolute"
                                        style={{ left: 3, top: 7 }}
                                    >
                                        <div className="relative">
                                            <div className="absolute bg-white rounded-full" style={{ width: 12, height: 7, top: 2, left: 0 }} />
                                            <div className="absolute bg-white rounded-full" style={{ width: 9, height: 6, top: 0, left: 3 }} />
                                            <div className="absolute bg-white rounded-full" style={{ width: 7, height: 5, top: 3, left: 7 }} />
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Sun / Moon orb */}
                            <motion.div
                                animate={{ x: isDark ? 32 : 2 }}
                                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                                className="absolute top-1"
                                style={{ width: 20, height: 20 }}
                            >
                                <AnimatePresence mode="wait">
                                    {!isDark ? (
                                        <motion.div
                                            key="sun"
                                            initial={{ rotate: -90, scale: 0 }}
                                            animate={{ rotate: 0, scale: 1 }}
                                            exit={{ rotate: 90, scale: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="w-full h-full rounded-full flex items-center justify-center"
                                            style={{
                                                background: 'radial-gradient(circle, #fef08a, #fbbf24)',
                                                boxShadow: '0 0 8px rgba(251,191,36,0.8)',
                                            }}
                                        >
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
                                        <motion.div
                                            key="moon"
                                            initial={{ rotate: 90, scale: 0 }}
                                            animate={{ rotate: 0, scale: 1 }}
                                            exit={{ rotate: -90, scale: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="w-full h-full rounded-full"
                                            style={{
                                                background: 'radial-gradient(circle at 35% 35%, #e2e8f0, #94a3b8)',
                                                boxShadow: '0 0 8px rgba(148,163,184,0.5)',
                                            }}
                                        >
                                            <div className="absolute rounded-full bg-slate-400 opacity-40" style={{ width: 5, height: 5, top: 3, left: 3 }} />
                                            <div className="absolute rounded-full bg-slate-400 opacity-30" style={{ width: 3, height: 3, top: 11, left: 9 }} />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </motion.button>
                    )}

                    {/* Mobile menu button */}
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        className="md:hidden p-1.5 rounded-lg text-gray-600 hover:text-violet-500 hover:bg-violet-50 transition-colors flex-shrink-0"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={menuOpen ? 'close' : 'open'}
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                {menuOpen ? <X size={22} /> : <Menu size={22} />}
                            </motion.div>
                        </AnimatePresence>
                    </motion.button>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-100 px-4 py-3 flex flex-col gap-1 shadow-lg"
                    >
                        {links.map((l, i) => (
                            <motion.a
                                key={l}
                                href={`#${l.toLowerCase()}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    setMenuOpen(false);
                                    setTimeout(() => {
                                        const section = document.getElementById(l.toLowerCase());
                                        if (section) {
                                            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                        }
                                    }, 300);
                                }}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className={`text-sm font-medium px-4 py-3 rounded-xl transition-colors flex items-center justify-between ${activeLink === l
                                        ? 'text-violet-600 bg-violet-50'
                                        : 'text-gray-600 hover:text-violet-500 hover:bg-gray-50'
                                    }`}
                            >
                                {l}
                                {activeLink === l && (
                                    <motion.span
                                        layoutId="mobileActive"
                                        className="w-1.5 h-1.5 rounded-full bg-violet-500"
                                    />
                                )}
                            </motion.a>
                        ))}

                        {/* Mobile social links */}
                        <div className="flex gap-3 px-4 pt-3 mt-1 border-t border-gray-100">
                            <a href="https://github.com/ShivaniRIL" target="_blank" rel="noreferrer"
                                className="text-xs text-gray-400 hover:text-violet-500 transition-colors font-medium">
                                GitHub ↗
                            </a>
                            <a href="https://linkedin.com/in/shivani1630" target="_blank" rel="noreferrer"
                                className="text-xs text-gray-400 hover:text-violet-500 transition-colors font-medium">
                                LinkedIn ↗
                            </a>
                            <a href="mailto:shivanichourasiya53@gmail.com"
                                className="text-xs text-gray-400 hover:text-violet-500 transition-colors font-medium">
                                Email ↗
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}