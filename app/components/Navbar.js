'use client';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';

const links = ['About', 'Skills', 'Experience', 'Projects', 'Quiz', 'Contact'];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isDark = theme === 'dark';

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
                ? 'bg-white/90 dark:bg-black/90 backdrop-blur-md shadow-sm'
                : 'bg-transparent'
            }`}>
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                <motion.span
                    whileHover={{ scale: 1.05 }}
                    className="text-xl font-bold tracking-tight cursor-pointer text-gray-600 hover:text-violet-500 transition-colors"
                >
                    SC<span className="text-violet-500">.</span>
                </motion.span>

                <ul className="hidden md:flex gap-8">
                    {links.map(l => (
                        <li key={l}>
                            <a
                                href={`#${l.toLowerCase()}`}
                                className="text-sm text-gray-600 dark:text-gray-400 hover:text-violet-500 dark:hover:text-violet-400 transition-colors font-medium"
                            >
                                {l}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-3">
                    {/* Theme toggle */}
                    {mounted && (
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={toggleTheme}
                            className="w-9 h-9 rounded-full flex items-center justify-center border border-gray-200 bg-white text-lg shadow-sm"
                        >
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={theme}
                                    initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                                    exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {theme === 'dark' ? '☀️' : '🌙'}
                                </motion.span>
                            </AnimatePresence>
                        </motion.button>
                    )}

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
                        className="md:hidden bg-white dark:bg-black border-t border-gray-100 dark:border-gray-800 px-6 py-4 flex flex-col gap-4"
                    >
                        {links.map(l => (
                            <a key={l} href={`#${l.toLowerCase()}`}
                                onClick={() => setMenuOpen(false)}
                                className="text-sm text-gray-700 dark:text-gray-300 hover:text-violet-500 font-medium">
                                {l}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}