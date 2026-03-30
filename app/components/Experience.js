'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';

const experiences = [
  {
    company: "Publicis Sapient",
    role: "Software Development Engineer (SDE-2)",
    period: "June 2025 – Present",
    location: "Mumbai, Maharashtra",
    color: "#667eea",
    logo: "PS",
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
    color: "#764ba2",
    logo: "JP",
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
];

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "2", label: "Companies" },
  { value: "5+", label: "Major Projects" },
  { value: "2x", label: "Award Winner" },
];

export default function Experience() {
  const [active, setActive] = useState(0);

  return (
    <section id="experience" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-violet-500 tracking-widest uppercase">Where I've Worked</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Experience</h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">Enterprise clients, real impact, production-grade solutions</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: 'spring', bounce: 0.4 }}
              whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(102,126,234,0.12)' }}
              className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100"
            >
              <p className="text-4xl font-black text-transparent bg-clip-text mb-1"
                style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                {s.value}
              </p>
              <p className="text-sm text-gray-500 font-medium">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tab selector */}
        <div className="flex gap-3 mb-8 justify-center flex-wrap">
          {experiences.map((e, i) => (
            <motion.button
              key={e.company}
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all border ${
                active === i
                  ? 'text-white border-transparent shadow-lg'
                  : 'text-gray-500 border-gray-200 bg-white hover:border-violet-200'
              }`}
              style={active === i ? { backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' } : {}}
            >
              {e.company}
            </motion.button>
          ))}
        </div>

        {/* Active experience card */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-gray-50 border border-gray-100 rounded-3xl p-8 md:p-10"
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-lg"
                style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                {experiences[active].logo}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">{experiences[active].role}</h3>
                <p className="text-violet-500 font-semibold">{experiences[active].company}</p>
                <p className="text-sm text-gray-400">{experiences[active].location}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-500 text-sm font-medium px-4 py-2 rounded-full self-start md:self-auto">
              📅 {experiences[active].period}
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {experiences[active].tags.map(tag => (
              <motion.span
                key={tag}
                whileHover={{ scale: 1.05, y: -2 }}
                className="text-xs font-semibold px-3 py-1.5 rounded-full border"
                style={{ background: '#667eea10', borderColor: '#667eea30', color: '#667eea' }}
              >
                {tag}
              </motion.span>
            ))}
          </div>

          {/* Highlights */}
          <div className="flex flex-col gap-3">
            {experiences[active].highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 group"
              >
                <motion.span
                  whileHover={{ scale: 1.3, rotate: 10 }}
                  className="mt-1 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0"
                  style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                >
                  ✓
                </motion.span>
                <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-900 transition-colors">{h}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 bg-gray-50 border border-gray-100 rounded-3xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-2xl shadow-sm">
              🎓
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">B.Tech — Electronics & Communication</h3>
              <p className="text-violet-500 font-semibold text-sm">Gyan Ganga Institute of Technology Sciences</p>
              <p className="text-sm text-gray-400">September 2018 – May 2022</p>
            </div>
          </div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 bg-white border border-violet-100 px-5 py-3 rounded-full shadow-sm"
          >
            <span className="text-2xl">⭐</span>
            <div>
              <p className="text-sm font-bold text-gray-800">9.0 CGPA</p>
              <p className="text-xs text-gray-400">Academic Excellence</p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}