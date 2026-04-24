"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { RocketLaunchIcon, HandRaisedIcon } from "@heroicons/react/24/outline";
import gsap from "gsap";
import { useTheme } from "./ThemeProvider";

const floatingShapes = [
  { size: 300, x: "10%", y: "20%", delay: 0 },
  { size: 200, x: "80%", y: "10%", delay: 0.5 },
  { size: 150, x: "70%", y: "70%", delay: 1 },
  { size: 100, x: "20%", y: "80%", delay: 1.5 },
  { size: 80, x: "50%", y: "40%", delay: 0.8 },
];

export default function Hero() {
  const textRef = useRef(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Color variables
  const sectionBg = isDark ? "#0a0a0f" : "#ffffff";
  const headingColor = isDark ? "#ffffff" : "#111827";
  const bodyColor = isDark ? "rgba(255,255,255,0.55)" : "#6b7280";
  const mutedColor = isDark ? "rgba(255,255,255,0.3)" : "#9ca3af";
  const badgeBg = isDark ? "rgba(167,139,250,0.1)" : "#f5f3ff";
  const badgeBorder = isDark ? "rgba(167,139,250,0.2)" : "#ede9fe";
  const badgeText = isDark ? "#a78bfa" : "#7c3aed";
  const techBadgeBg = isDark ? "rgba(255,255,255,0.04)" : "#ffffff";
  const techBadgeBorder = isDark ? "rgba(255,255,255,0.08)" : "#f3f4f6";
  const techBadgeText = isDark ? "rgba(255,255,255,0.4)" : "#9ca3af";
  const connectBtnBorder = isDark ? "rgba(255,255,255,0.15)" : "#e5e7eb";
  const connectBtnText = isDark ? "rgba(255,255,255,0.7)" : "#6b7280";
  const scrollTextColor = isDark ? "rgba(255,255,255,0.3)" : "#9ca3af";

  useEffect(() => {
    const chars = textRef.current?.querySelectorAll(".char");
    if (chars) {
      gsap.fromTo(
        chars,
        { opacity: 0, y: 80, rotationX: -90 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: "back.out(1.7)",
          delay: 0.5,
        },
      );
    }
  }, []);

  const name = "Shivani.";

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden"
      style={{ background: sectionBg }}
    >
      {/* Animated background blobs */}
      {floatingShapes.map((s, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-10 pointer-events-none"
          style={{
            width: s.size,
            height: s.size,
            left: s.x,
            top: s.y,
            background:
              i % 2 === 0
                ? "linear-gradient(135deg, #667eea, #764ba2)"
                : "linear-gradient(135deg, #f093fb, #f5576c)",
            filter: "blur(40px)",
          }}
          animate={{
            x: [0, 30, -20, 10, 0],
            y: [0, -20, 30, -10, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: s.delay,
          }}
        />
      ))}

      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(102,126,234,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(102,126,234,0.05) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
          className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full mb-10"
          style={{
            background: badgeBg,
            border: `1px solid ${badgeBorder}`,
            color: badgeText,
          }}
        >
          <motion.span
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-2 h-2 rounded-full"
            style={{ background: badgeText }}
          />
          Available for work
        </motion.div>

        {/* Animated name */}
        <div
          ref={textRef}
          className="text-6xl md:text-8xl font-black mb-4 leading-none"
          style={{ color: headingColor }}
        >
          {"Hi, I'm ".split("").map((c, i) => (
            <span key={i} className="char inline-block" style={{ opacity: 0 }}>
              {c === " " ? "\u00A0" : c}
            </span>
          ))}
          <br />
          {name.split("").map((c, i) => (
            <span
              key={i}
              className="char inline-block text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                opacity: 0,
              }}
            >
              {c}
            </span>
          ))}
        </div>

        {/* Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-6"
        >
          {[
            "SDE-2 @ Publicis Sapient",
            "React & TypeScript Expert",
            "UI Craftsman",
          ].map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 + i * 0.15 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="px-4 py-1.5 rounded-full text-sm font-medium border"
              style={{
                background:
                  i === 0
                    ? "linear-gradient(135deg, #667eea20, #764ba220)"
                    : "transparent",
                borderColor: "#667eea40",
                color: "#667eea",
              }}
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="text-lg mb-12 max-w-2xl mx-auto leading-relaxed font-light"
          style={{ color: bodyColor }}
        >
          I craft pixel-perfect, enterprise-grade web experiences. Frontend is
          my art — 3+ years delivering for Stellantis, Jio B2B Clients & Saudia
          Airlines.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <motion.a
            href="#projects"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(102,126,234,0.4)",
            }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full text-white font-semibold transition-all flex items-center justify-center gap-2"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            }}
          >
            <RocketLaunchIcon className="w-5 h-5" /> View My Work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{
              scale: 1.05,
              borderColor: "#667eea",
              color: "#667eea",
            }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full font-semibold transition-all flex items-center justify-center gap-2"
            style={{
              color: connectBtnText,
              border: `1px solid ${connectBtnBorder}`,
            }}
          >
            <HandRaisedIcon className="w-5 h-5" /> Let's Connect
          </motion.a>
        </motion.div>

        {/* Floating tech badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {[
            "Next.js",
            "React",
            "Tailwindcss",
            "TypeScript",
            "Node.js",
            "PostgreSQL",
            "Supabase",
          ].map((tech, i) => (
            <motion.span
              key={tech}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 2.5 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
              className="text-xs px-3 py-1.5 rounded-full shadow-sm font-mono"
              style={{
                color: techBadgeText,
                background: techBadgeBg,
                border: `1px solid ${techBadgeBorder}`,
              }}
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-16 flex flex-col items-center gap-2"
          style={{ color: scrollTextColor }}
        >
          <span className="text-xs tracking-widest uppercase font-medium">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-10 bg-gradient-to-b from-violet-300 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
