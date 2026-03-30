'use client';
import { motion } from 'framer-motion';

const skills = {
  "Frontend 💻": [
    { name: "React.js", level: 95 },
    { name: "TypeScript", level: 88 },
    { name: "Next.js", level: 85 },
    { name: "JavaScript (ES6+)", level: 92 },
    { name: "Tailwind / Material UI", level: 90 },
    { name: "Redux (Thunk/Saga)", level: 85 },
    { name: "Storybook", level: 80 },
    { name: "HTML5 & CSS3", level: 95 },
  ],
  "Backend & APIs ⚙️": [
    { name: "Node.js & Express", level: 72 },
    { name: "REST APIs", level: 78 },
    { name: "JWT / OAuth", level: 70 },
    { name: "SAP / Node RFC", level: 65 },
    { name: "PostgreSQL", level: 68 },
  ],
  "Tools & Practices 🛠️": [
    { name: "Git & Azure DevOps", level: 88 },
    { name: "CI/CD (Jenkins)", level: 75 },
    { name: "Firebase & Supabase", level: 78 },
    { name: "Jest & RTL", level: 72 },
    { name: "Figma & Postman", level: 75 },
    { name: "Agile / Scrum", level: 90 },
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

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-gray-50 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-violet-500 tracking-widest uppercase">3+ Years of Craft</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Skills & Tech Stack</h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">Enterprise-grade frontend architecture with full-stack capability</p>
        </motion.div>

        {/* Skill Groups */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {Object.entries(skills).map(([category, items], gi) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: gi * 0.15 }}
              whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(102,126,234,0.1)' }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 transition-all"
            >
              <h3 className="text-base font-semibold text-gray-800 mb-6">{category}</h3>
              <div className="flex flex-col gap-4">
                {items.map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600 font-medium">{skill.name}</span>
                      <span className="text-xs text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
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
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-center text-xl font-bold text-gray-800 mb-6">Achievements</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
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