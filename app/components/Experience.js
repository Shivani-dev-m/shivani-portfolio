'use client';
import { motion } from 'framer-motion';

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
    logo: "🎓",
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
  return (
    <section id="experience" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-violet-500 tracking-widest uppercase">My Journey</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Experience</h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">Enterprise clients, real impact, production-grade solutions</p>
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

        {/* Vertical Timeline */}
        <div className="relative">

          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gray-100 -translate-x-1/2" />

          <div className="flex flex-col gap-12">
            {experiences.map((e, i) => (
              <motion.div
                key={e.company}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-0`}
              >
                {/* Timeline node */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-sm shadow-lg border-4 border-white"
                    style={{ backgroundImage: `linear-gradient(135deg, ${e.color}, #764ba2)` }}
                  >
                    {e.logo}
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

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pl-10' : 'md:pr-10'}`}>
                  <motion.div
                    whileHover={{ y: -4, boxShadow: '0 25px 50px rgba(102,126,234,0.12)' }}
                    className="bg-gray-50 border border-gray-100 rounded-2xl p-6 transition-all"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{e.role}</h3>
                        <p className="font-semibold text-sm" style={{ color: e.color }}>{e.company}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{e.location}</p>
                      </div>
                      {e.current && (
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full text-white flex-shrink-0"
                          style={{ backgroundImage: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
                          Current
                        </span>
                      )}
                    </div>

                    {/* Period */}
                    <p className="text-xs text-gray-400 font-medium mb-4">📅 {e.period}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {e.tags.map(tag => (
                        <span key={tag} className="text-xs font-semibold px-2.5 py-1 rounded-full border"
                          style={{ background: `${e.color}10`, borderColor: `${e.color}30`, color: e.color }}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Highlights */}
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
                          <span className="w-4 h-4 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5"
                            style={{ backgroundImage: `linear-gradient(135deg, ${e.color}, #764ba2)` }}>
                            ✓
                          </span>
                          <p className="text-xs text-gray-600 leading-relaxed">{h}</p>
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