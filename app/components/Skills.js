'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const skills = {
  Frontend: [
    "React.js", "TypeScript", "Next.js", "Vanilla.js", "JavaScript (ES6+)",
    "Tailwind CSS", "Material UI", "Redux (Thunk/Saga)",
    "Storybook", "HTML5", "CSS3", "Context API", "Responsive Design"
  ],
  Backend: [
    "Node.js", "Express.js", "REST APIs", "JWT / OAuth",
    "SAP / Node RFC", "PostgreSQL", "Authentication & Authorization"
  ],
  Tools: [
    "Git", "Azure DevOps", "Jenkins CI/CD", "Firebase",
    "Supabase", "Figma", "Postman", "Jest", "React Testing Library",
    "Agile / Scrum", "Chrome DevTools", "Confluence", "Jira"
  ],
};

const certifications = [
  { title: "AWS Certified AI Practitioner", icon: "☁️" },
  { title: "Prompt Engineering", icon: "🤖" },
];

const achievements = [
  { title: "Powerhouse of the Team 🏆", desc: "Awarded twice for Exceptional Performance at Jio" },
  { title: "Award of Recognition 🌟", desc: "Recognized for Jio Platform 36 release delivery" },
  { title: "20+ Interviews Conducted 🎙️", desc: "Led fresher hiring drives at Jio Platforms" },
  { title: "25% Onboarding Reduction ⚡", desc: "Automated training workflows, recognized org-wide" },
];

const bubbleColors = {
  Frontend: { bg: '#667eea15', border: '#667eea40', text: '#667eea', glow: '#667eea' },
  Backend: { bg: '#764ba215', border: '#764ba240', text: '#764ba2', glow: '#764ba2' },
  Tools: { bg: '#f093fb15', border: '#f093fb40', text: '#c026d3', glow: '#f093fb' },
};

const keyboardRows = [
  [
    { label: 'F', full: 'Frontend', color: '#667eea' },
    { label: 'B', full: 'Backend', color: '#764ba2' },
    { label: 'T', full: 'Tools', color: '#c026d3' },
    { label: '⌫', full: null, color: '#9ca3af' },
  ],
  [
    { label: 'ALL', full: 'All', color: '#43e97b', wide: true },
  ],
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [pressedKey, setPressedKey] = useState(null);

  // Keyboard shortcut support
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key.toLowerCase() === 'f') handleKeyPress('Frontend');
      if (e.key.toLowerCase() === 'b') handleKeyPress('Backend');
      if (e.key.toLowerCase() === 't') handleKeyPress('Tools');
      if (e.key === 'Backspace') handleKeyPress(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleKeyPress = (category) => {
    setPressedKey(category);
    setActiveCategory(category || 'All');
    setTimeout(() => setPressedKey(null), 200);
  };

  return (
    <section id="skills" className="py-24 px-6 bg-gray-50 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-sm font-medium text-violet-500 tracking-widest uppercase">3+ Years of Craft</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Skills & Tech Stack</h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">Enterprise-grade frontend architecture with full-stack capability</p>
        </motion.div>

        {/* Keyboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-2 mb-12"
        >
          <p className="text-xs text-gray-400 font-medium mb-2 tracking-widest uppercase">
            🎹 Press a key to filter skills
          </p>
          <div className="bg-gray-200 rounded-2xl p-3 shadow-inner flex flex-col gap-2">
            {keyboardRows.map((row, ri) => (
              <div key={ri} className="flex gap-2 justify-center">
                {row.map((key) => {
                  const isActive = activeCategory === key.full || (key.full === 'All' && activeCategory === 'All');
                  const isPressed = pressedKey === key.full;
                  return (
                    <motion.button
                      key={key.label}
                      onClick={() => handleKeyPress(key.full)}
                      animate={{
                        y: isPressed ? 3 : 0,
                        boxShadow: isPressed
                          ? `0 1px 0 ${key.color}80`
                          : isActive
                          ? `0 4px 0 ${key.color}80, 0 0 20px ${key.color}40`
                          : '0 4px 0 #9ca3af80',
                      }}
                      whileHover={{ y: 1, boxShadow: `0 2px 0 ${key.color}80` }}
                      transition={{ duration: 0.1 }}
                      className={`rounded-xl font-bold text-sm transition-all select-none ${
                        key.wide ? 'px-8 py-3' : 'w-16 py-3'
                      }`}
                      style={{
                        background: isActive
                          ? `linear-gradient(135deg, ${key.color}20, ${key.color}10)`
                          : '#f9fafb',
                        borderTop: `1px solid ${isActive ? key.color + '40' : '#e5e7eb'}`,
                        borderLeft: `1px solid ${isActive ? key.color + '40' : '#e5e7eb'}`,
                        borderRight: `1px solid ${isActive ? key.color + '60' : '#d1d5db'}`,
                        borderBottom: `1px solid ${isActive ? key.color + '60' : '#d1d5db'}`,
                        color: isActive ? key.color : '#6b7280',
                      }}
                    >
                      <div className="text-base">{key.label}</div>
                      {key.full && key.full !== 'All' && (
                        <div className="text-xs opacity-60 font-normal">{key.full}</div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-300 mt-1">
            Tip: You can also press <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-400 text-xs font-mono">F</kbd>, <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-400 text-xs font-mono">B</kbd>, <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-400 text-xs font-mono">T</kbd> on your keyboard!
          </p>
        </motion.div>

        {/* Skill Groups */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {Object.entries(skills).map(([category, items], gi) => {
            const color = bubbleColors[category];
            const isActive = activeCategory === 'All' || activeCategory === category;
            return (
              <motion.div
                key={category}
                animate={{
                  opacity: isActive ? 1 : 0.3,
                  scale: isActive ? 1 : 0.97,
                  boxShadow: isActive && activeCategory !== 'All'
                    ? `0 20px 40px ${color.glow}20`
                    : '0 1px 3px rgba(0,0,0,0.05)',
                }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: isActive ? -4 : 0 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 transition-all"
              >
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-2 h-2 rounded-full" style={{ background: color.glow }} />
                  <h3 className="text-base font-semibold text-gray-800">{category}</h3>
                  {isActive && activeCategory !== 'All' && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full text-white"
                      style={{ background: color.glow }}
                    >
                      Active
                    </motion.span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: gi * 0.05 + i * 0.03, type: 'spring', bounce: 0.4 }}
                      whileHover={{ scale: 1.08, y: -2 }}
                      animate={{
                        boxShadow: isActive && activeCategory !== 'All'
                          ? `0 0 12px ${color.glow}40`
                          : 'none',
                      }}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold border cursor-default"
                      style={{
                        background: color.bg,
                        borderColor: color.border,
                        color: color.text,
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-center text-xl font-bold text-gray-800 mb-6">Certifications</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: 'spring', bounce: 0.4 }}
                whileHover={{ scale: 1.05, y: -3 }}
                className="flex items-center gap-3 bg-white border border-violet-100 px-6 py-3 rounded-full shadow-sm"
              >
                <span className="text-2xl">{c.icon}</span>
                <span className="text-sm font-semibold text-gray-700">{c.title}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-center text-xl font-bold text-gray-800 mb-6">Achievements</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm text-center"
              >
                <p className="text-sm font-bold text-gray-800 mb-1">{a.title}</p>
                <p className="text-xs text-gray-400 leading-relaxed">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}