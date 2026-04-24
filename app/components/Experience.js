"use client";
import { motion } from "framer-motion";
import {
  CalendarIcon,
  AcademicCapIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";
import { useTheme } from "./ThemeProvider";

const experiences = [
  {
    company: "Publicis Sapient",
    role: "Software Development Engineer (SDE-2)",
    period: "June 2025 – Present",
    location: "Mumbai, Maharashtra",
    logo: "PS",
    color: "#667eea",
    current: true,
    tags: ["React.js", "TypeScript", "Stellantis", "Saudia Airlines"],
    highlights: [
      "Delivered enterprise-grade frontend solutions for global automotive client Stellantis using React.js & TypeScript",
      "Spearheaded AI-powered chatbot platform for Saudia Airlines, enabling automated internal support",
      "Modernized frontend architecture by migrating legacy JavaScript to TypeScript/TSX",
      "Diagnosed and resolved critical production issues through Root Cause Analysis (RCA)",
      "Optimized performance through reusable component architecture in Agile environment",
    ],
  },
  {
    company: "Jio Platforms Limited",
    role: "Software Development Engineer (SDE-1)",
    period: "July 2022 – April 2025",
    location: "Mumbai, Maharashtra",
    logo: "JPL",
    color: "#764ba2",
    current: false,
    tags: ["React.js", "Redux", "Node.js", "Firebase", "Material UI"],
    highlights: [
      "Engineered scalable Admin Dashboard using React.js, Redux, MUI — boosted Lighthouse scores by ~30%",
      "Delivered B2B E-Commerce features: Add-to-Cart, Payment Status, eFund approvals & eTop-up workflows",
      "Built video streaming onboarding platform with Firebase — reduced manual onboarding effort by 25%",
      "Refactored 3,000+ lines of legacy JS to ES6, massively improving maintainability",
      "Automated 70% of testing through Jenkins CI/CD, reducing manual QA overhead significantly",
      "Conducted 20+ interviews during Jio's fresher hiring drives",
    ],
  },
  {
    company: "Gyan Ganga Institute",
    role: "B.Tech — Electronics & Communication",
    period: "Sept 2018 – May 2022",
    location: "9.0 CGPA • Academic Excellence",
    logo: <AcademicCapIcon className="w-5 h-5 text-white" />,
    color: "#43e97b",
    current: false,
    tags: ["9.0 CGPA", "ECE", "B.Tech"],
    highlights: [
      "Graduated with 9.0 CGPA",
      "Strong foundation in problem solving & logic",
      "Kickstarted frontend journey during college projects",
    ],
  },
];

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "2", label: "Companies" },
  { value: "6+", label: "Major Projects" },
  { value: "2x", label: "Award Winner" },
];

export default function Experience() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Color variables
  const sectionBg = isDark ? "#0a0a0f" : "#ffffff";
  const headingColor = isDark ? "#ffffff" : "#111827";
  const bodyColor = isDark ? "rgba(255,255,255,0.55)" : "#6b7280";
  const mutedColor = isDark ? "rgba(255,255,255,0.3)" : "#9ca3af";
  const cardBg = isDark ? "rgba(255,255,255,0.03)" : "#ffffff";
  const cardBorder = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)";
  const timelineLine = isDark ? "rgba(255,255,255,0.07)" : "#e5e7eb";
  const nodeRingColor = isDark ? "#0a0a0f" : "#ffffff";
  const statCardBg = isDark ? "rgba(255,255,255,0.03)" : "#f9fafb";
  const statCardBorder = isDark ? "rgba(255,255,255,0.07)" : "#f3f4f6";
  const statLabelColor = isDark ? "rgba(255,255,255,0.4)" : "#6b7280";
  const highlightTextColor = isDark ? "rgba(255,255,255,0.55)" : "#4b5563";

  return (
    <section
      id="experience"
      className="py-24 px-6 overflow-hidden"
      style={{ background: sectionBg }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-violet-500 tracking-widest uppercase">
            My Journey
          </span>
          <h2
            className="text-4xl font-bold mt-2"
            style={{ color: headingColor }}
          >
            Experience
          </h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: mutedColor }}>
            Enterprise clients, real impact, production-grade solutions
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", bounce: 0.4 }}
              whileHover={{
                y: -4,
                boxShadow: "0 20px 40px rgba(102,126,234,0.12)",
              }}
              className="rounded-2xl p-6 text-center"
              style={{
                background: statCardBg,
                border: `1px solid ${statCardBorder}`,
              }}
            >
              <p
                className="text-4xl font-black text-transparent bg-clip-text mb-1"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                }}
              >
                {s.value}
              </p>
              <p
                className="text-sm font-medium"
                style={{ color: statLabelColor }}
              >
                {s.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative">
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: timelineLine }}
          />

          <div className="flex flex-col gap-12">
            {experiences.map((e, i) => (
              <motion.div
                key={e.company}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-0`}
              >
                {/* Timeline node */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-sm shadow-lg"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${e.color}, #764ba2)`,
                      border: `4px solid ${nodeRingColor}`,
                    }}
                  >
                    {typeof e.logo === "string" ? e.logo : e.logo}
                  </motion.div>
                  {e.current && (
                    <motion.div
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="absolute inset-0 rounded-full"
                      style={{ background: e.color, opacity: 0.3 }}
                    />
                  )}
                </div>

                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <div
                  className={`ml-16 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pl-10" : "md:pr-10"}`}
                >
                  <motion.div
                    whileHover={{
                      y: -4,
                      boxShadow: "0 25px 50px rgba(102,126,234,0.12)",
                    }}
                    className="rounded-2xl p-6 transition-all"
                    style={{
                      background: cardBg,
                      border: `1px solid ${cardBorder}`,
                    }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3
                          className="text-lg font-bold"
                          style={{ color: headingColor }}
                        >
                          {e.role}
                        </h3>
                        <p
                          className="font-semibold text-sm"
                          style={{ color: e.color }}
                        >
                          {e.company}
                        </p>
                        <p
                          className="text-xs mt-0.5"
                          style={{ color: mutedColor }}
                        >
                          {e.location}
                        </p>
                      </div>
                      {e.current && (
                        <span
                          className="text-xs font-semibold px-2.5 py-1 rounded-full text-white flex-shrink-0"
                          style={{
                            backgroundImage:
                              "linear-gradient(135deg, #667eea, #764ba2)",
                          }}
                        >
                          Current
                        </span>
                      )}
                    </div>

                    <p
                      className="text-xs font-medium mb-4 flex items-center gap-1.5"
                      style={{ color: mutedColor }}
                    >
                      <CalendarIcon className="w-3 h-3" /> {e.period}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {e.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-semibold px-2.5 py-1 rounded-full border"
                          style={{
                            background: `${e.color}10`,
                            borderColor: `${e.color}30`,
                            color: e.color,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col gap-2">
                      {e.highlights.map((h, j) => (
                        <motion.div
                          key={j}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: j * 0.06 }}
                          className="flex items-start gap-2"
                        >
                          <span
                            className="w-4 h-4 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-0.5"
                            style={{
                              backgroundImage: `linear-gradient(135deg, ${e.color}, #764ba2)`,
                            }}
                          >
                            <CheckIcon className="w-2.5 h-2.5" />
                          </span>
                          <p
                            className="text-xs leading-relaxed"
                            style={{ color: highlightTextColor }}
                          >
                            {h}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
