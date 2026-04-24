"use client";
import { useState, useEffect } from "react";
import {
  Bars3Icon,
  XMarkIcon,
  UserIcon,
  BoltIcon,
  BriefcaseIcon,
  FolderIcon,
  QuestionMarkCircleIcon,
  EnvelopeIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const links = [
  { label: "About", icon: UserIcon },
  { label: "Skills", icon: BoltIcon },
  { label: "Experience", icon: BriefcaseIcon },
  { label: "Projects", icon: FolderIcon },
  { label: "Quiz", icon: QuestionMarkCircleIcon },
  { label: "Contact", icon: EnvelopeIcon },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeLink, setActiveLink] = useState("About");
  const [hoveredLink, setHoveredLink] = useState(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setMounted(true);

    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.id;
            setActiveLink(id.charAt(0).toUpperCase() + id.slice(1));
          }
        }),
      { threshold: 0.35 },
    );

    links.forEach(({ label }) => {
      const el = document.getElementById(label.toLowerCase());
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const isDark = theme === "dark";

  const navBg = scrolled
    ? isDark
      ? "bg-[#0d0d0f]/95 backdrop-blur-xl shadow-sm shadow-black/30"
      : "bg-white/95 backdrop-blur-xl shadow-sm shadow-black/10"
    : isDark
      ? "bg-[#0d0d0f]/70 backdrop-blur-md"
      : "bg-white/70 backdrop-blur-md";

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent ${navBg}`}
      style={
        scrolled
          ? {
              borderBottomColor: isDark
                ? "rgba(255,255,255,0.06)"
                : "rgba(0,0,0,0.06)",
            }
          : {}
      }
    >
      <div className="max-w-6xl mx-auto px-4 py-0 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* ── Logo ── */}
        <motion.a
          href="#about"
          whileHover={{ scale: 1.04 }}
          className="flex items-center gap-2 flex-shrink-0"
        >
          <motion.span
            animate={{ opacity: [1, 0.35, 1], scale: [1, 0.65, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-violet-500"
          />
          <span
            className={`font-mono text-[15px] font-medium tracking-tight select-none ${
              isDark ? "text-white/90" : "text-gray-800"
            }`}
          >
            SC<span className="text-violet-500">.</span>
          </span>
        </motion.a>

        {/* ── Desktop nav ── */}
        <ul
          className="hidden md:flex items-center gap-0.5"
          onMouseLeave={() => setHoveredLink(null)}
        >
          {links.map(({ label, icon: Icon }) => {
            const highlighted =
              hoveredLink !== null
                ? hoveredLink === label
                : activeLink === label;

            return (
              <li key={label}>
                <a
                  href={`#${label.toLowerCase()}`}
                  onMouseEnter={() => setHoveredLink(label)}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors duration-150 ${
                    highlighted
                      ? "text-violet-500"
                      : isDark
                        ? "text-white/40 hover:text-white/80"
                        : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {highlighted && (
                    <motion.span
                      layoutId="navPill"
                      className={`absolute inset-0 rounded-lg border ${
                        isDark
                          ? "bg-violet-500/10 border-violet-500/20"
                          : "bg-violet-50 border-violet-200/60"
                      }`}
                      transition={{
                        type: "spring",
                        bounce: 0.25,
                        duration: 0.32,
                      }}
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 relative z-10 flex-shrink-0" />
                  <span className="relative z-10">{label}</span>
                  {activeLink === label && hoveredLink === null && (
                    <motion.span
                      layoutId="activeDot"
                      className="relative z-10 ml-0.5 w-1 h-1 rounded-full bg-violet-500"
                      transition={{
                        type: "spring",
                        bounce: 0.3,
                        duration: 0.32,
                      }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* ── Right side ── */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Open to work badge */}
          <div
            className={`hidden lg:flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border ${
              isDark
                ? "text-white/40 border-white/10 bg-white/[0.03]"
                : "text-gray-400 border-gray-200 bg-gray-50"
            }`}
          >
            <motion.span
              animate={{ opacity: [1, 0.25, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-emerald-400"
            />
            Open to work
          </div>

          {/* ── Theme toggle — fully working sun / moon ── */}
          {mounted && (
            <motion.button
              onClick={toggleTheme}
              whileTap={{ scale: 0.93 }}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              className="relative flex-shrink-0 rounded-full overflow-hidden"
              style={{
                width: 48,
                height: 26,
                background: isDark
                  ? "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)"
                  : "linear-gradient(135deg, #38bdf8 0%, #7dd3fc 100%)",
                border: isDark
                  ? "1px solid rgba(255,255,255,0.08)"
                  : "1px solid rgba(0,0,0,0.08)",
                boxShadow: isDark
                  ? "inset 0 1px 4px rgba(0,0,0,0.6)"
                  : "inset 0 1px 3px rgba(0,0,0,0.12)",
              }}
            >
              {/* Stars visible in dark mode */}
              <AnimatePresence>
                {isDark &&
                  [
                    { left: 6, top: 6, size: 1.5 },
                    { left: 14, top: 12, size: 1.2 },
                    { left: 22, top: 5, size: 1.8 },
                    { left: 30, top: 14, size: 1.0 },
                  ].map((s, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: [0.5, 1, 0.5], scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{
                        opacity: { duration: 1.6 + i * 0.4, repeat: Infinity },
                        scale: { duration: 0.3, delay: i * 0.07 },
                      }}
                      className="absolute rounded-full bg-white"
                      style={{
                        width: s.size * 2,
                        height: s.size * 2,
                        left: s.left,
                        top: s.top,
                      }}
                    />
                  ))}
              </AnimatePresence>

              {/* Sliding knob */}
              <motion.div
                animate={{ x: isDark ? 25 : 2 }}
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                className="absolute top-[3px]"
                style={{ width: 18, height: 18 }}
              >
                <AnimatePresence mode="wait">
                  {isDark ? (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, scale: 0 }}
                      animate={{ rotate: 0, scale: 1 }}
                      exit={{ rotate: -90, scale: 0 }}
                      transition={{ duration: 0.22 }}
                      className="w-full h-full rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle at 35% 35%, #e2e8f0, #94a3b8)",
                        boxShadow: "0 0 6px rgba(148,163,184,0.4)",
                      }}
                    >
                      <span
                        className="absolute rounded-full bg-slate-400/40"
                        style={{ width: 5, height: 5, top: 3, left: 3 }}
                      />
                      <span
                        className="absolute rounded-full bg-slate-400/30"
                        style={{ width: 3, height: 3, top: 10, left: 9 }}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, scale: 0 }}
                      animate={{ rotate: 0, scale: 1 }}
                      exit={{ rotate: 90, scale: 0 }}
                      transition={{ duration: 0.22 }}
                      className="w-full h-full rounded-full flex items-center justify-center"
                      style={{
                        background: "radial-gradient(circle, #fef08a, #fbbf24)",
                        boxShadow: "0 0 8px rgba(251,191,36,0.75)",
                      }}
                    >
                      {[0, 45, 90, 135].map((deg) => (
                        <motion.span
                          key={deg}
                          animate={{ scale: [1, 1.35, 1] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: deg / 200,
                          }}
                          className="absolute bg-yellow-300 rounded-full"
                          style={{
                            width: 2,
                            height: 4,
                            top: "50%",
                            left: "50%",
                            transformOrigin: "50% 180%",
                            transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-160%)`,
                          }}
                        />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.button>
          )}

          {/* Resume CTA */}
          {/* TODO: replace /resume.pdf with your actual file path or env var */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className={`hidden sm:flex items-center gap-1 text-[12px] font-medium px-3 py-1.5 rounded-lg border transition-all duration-150 ${
              isDark
                ? "text-violet-400 border-violet-500/25 bg-violet-500/10 hover:bg-violet-500/15 hover:border-violet-500/40"
                : "text-violet-600 border-violet-300/60 bg-violet-50 hover:bg-violet-100 hover:border-violet-300"
            }`}
          >
            <DocumentTextIcon className="w-3.5 h-3.5" />
            Resume
          </a>

          {/* Mobile hamburger */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`md:hidden p-1.5 rounded-lg transition-colors flex-shrink-0 ${
              isDark
                ? "text-white/50 hover:text-white/90 hover:bg-white/[0.06]"
                : "text-gray-500 hover:text-gray-800 hover:bg-gray-100"
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={menuOpen ? "x" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                {menuOpen ? (
                  <XMarkIcon className="w-5 h-5" />
                ) : (
                  <Bars3Icon className="w-5 h-5" />
                )}
              </motion.div>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* ── Mobile menu — maxHeight animation prevents layout jump ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, maxHeight: 0 }}
            animate={{ opacity: 1, maxHeight: 520 }}
            exit={{ opacity: 0, maxHeight: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
            className={`md:hidden border-t ${
              isDark
                ? "bg-[#0d0d0f]/95 border-white/[0.06]"
                : "bg-white/95 border-black/[0.06]"
            }`}
          >
            <div className="px-4  flex flex-col gap-0.5">
              {links.map(({ label, icon: Icon }, i) => (
                <motion.a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    setTimeout(() => {
                      document
                        .getElementById(label.toLowerCase())
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                    }, 240);
                  }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.025, duration: 0.16 }}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-colors ${
                    activeLink === label
                      ? isDark
                        ? "text-violet-400 bg-violet-500/10"
                        : "text-violet-600 bg-violet-50"
                      : isDark
                        ? "text-white/45 hover:text-white/85 hover:bg-white/[0.05]"
                        : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {label}
                  {activeLink === label && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-violet-500" />
                  )}
                </motion.a>
              ))}

              {/* Social + resume footer */}
              <div
                className={`flex items-center justify-between px-3 pt-3 mt-1.5 border-t ${
                  isDark ? "border-white/[0.06]" : "border-gray-100"
                }`}
              >
                <div className="flex gap-4">
                  {[
                    {
                      label: "GitHub ↗",
                      href: "https://github.com/ShivaniRIL",
                    },
                    {
                      label: "LinkedIn ↗",
                      href: "https://linkedin.com/in/shivani1630",
                    },
                    {
                      label: "Email ↗",
                      href: "mailto:shivanichourasiya53@gmail.com",
                    },
                  ].map(({ label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className={`text-[11px] font-medium transition-colors hover:text-violet-500 ${
                        isDark ? "text-white/30" : "text-gray-400"
                      }`}
                    >
                      {label}
                    </a>
                  ))}
                </div>
                {/* TODO: replace /resume.pdf */}
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border transition-colors ${
                    isDark
                      ? "text-violet-400 border-violet-500/25 hover:bg-violet-500/10"
                      : "text-violet-600 border-violet-300 hover:bg-violet-50"
                  }`}
                >
                  Resume ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
