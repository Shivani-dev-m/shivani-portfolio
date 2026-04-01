'use client';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useState, useRef } from 'react';

const projects = [
  {
    id: 1,
    title: "DevLens AI",
    category: "Fullstack",
    emoji: "⬡",
    confidential: false,
    description: "An AI-powered frontend code auditor — paste any public GitHub repo URL to get an interactive dependency graph, structured AI code review, and a shareable audit report.",
    longDesc: "Built end-to-end as a portfolio project to demonstrate full-stack depth. Fetches repo file trees via GitHub API, parses import relationships, and renders a hierarchical D3.js dependency graph with depth-based color encoding. AI review is powered by Groq (Llama 3.3 70B) with a structured 5-section prompt. Reports are saved to Supabase with UUID-based shareable URLs. Features CSS variable theming for instant dark/light mode switching.",
    tags: ["Next.js 15", "TypeScript", "D3.js", "Groq", "Supabase"],
    color: "#ff0072",
    highlights: [
      "Interactive hierarchical dependency graph using D3.js",
      "AI code review via Groq (Llama 3.3) — architecture, issues, performance risks",
      "Shareable audit reports with UUID-based URLs stored in Supabase",
      "Clean service layer separating GitHub fetching, import parsing, and AI logic",
      "CSS variable theming — instant dark/light mode with no component rerenders",
    ],
    github: "https://github.com/ShivaniRIL/devlens-ai",
    live: "https://devlens-ai-shivanirils-projects.vercel.app",
  },
  {
    id: 2,
    title: "Retail Store Management System",
    category: "Fullstack",
    emoji: "🏪",
    confidential: false,
    description: "A full-stack role-based management system enabling Admin, Manager & Employee dashboards for shift management, attendance tracking, and inventory monitoring.",
    longDesc: "Built from scratch as a freelance project — includes secure JWT authentication, real-time data updates, and production deployment. Covers daily sales/inventory reporting, role-based access control, and a clean dashboard UI.",
    tags: ["React.js", "Node.js", "PostgreSQL", "JWT", "Express", "Supabase"],
    color: "#667eea",
    highlights: ["Role-based access: Admin, Manager, Employee", "Shift management & attendance tracking", "Inventory monitoring & daily sales reporting", "Secure JWT authentication"],
    github: "https://github.com/ShivaniRIL",
  },
  {
    id: 3,
    title: "AI-Powered Chatbot Platform",
    category: "AI / Enterprise",
    emoji: "🤖",
    confidential: true,
    description: "Spearheaded development of an AI chatbot platform for Saudia Airlines, enabling automated internal support and improving operational query resolution.",
    longDesc: "Enterprise-grade chatbot built at Publicis Sapient for Saudia Airlines. Focused on automating internal HR and operations queries, reducing manual support load and improving resolution speed across departments.",
    tags: ["React.js", "TypeScript", "AI Integration", "REST APIs", "Agile"],
    color: "#764ba2",
    highlights: ["Automated internal support workflows", "Improved operational query resolution", "Enterprise-scale architecture", "Built with TypeScript for reliability"],
  },
  {
    id: 4,
    title: "Stellantis Frontend Platform",
    category: "Enterprise",
    emoji: "🚗",
    confidential: true,
    description: "Delivered scalable UI modules and production-ready features for global automotive giant Stellantis using React.js and TypeScript.",
    longDesc: "Enterprise frontend solution for Stellantis at Publicis Sapient. Involved migrating legacy JavaScript to TypeScript/TSX, building reusable component libraries, and resolving critical production issues through RCA.",
    tags: ["React.js", "TypeScript", "Storybook", "Azure DevOps", "CI/CD"],
    color: "#f093fb",
    highlights: ["Legacy JS → TypeScript migration", "Reusable component architecture", "Critical RCA & production bug fixes", "Storybook component documentation"],
  },
  {
    id: 5,
    title: "Jio B2B E-Commerce Platform",
    category: "E-Commerce",
    emoji: "🛒",
    confidential: true,
    description: "Delivered key commerce features including Add-to-Cart, Payment Status tracking, eFund approvals, and eTop-up workflows for Jio's B2B platform.",
    longDesc: "Part of Jio Platforms' large-scale B2B commerce initiative. Built and optimized frontend features, created reusable UI components, and standardized form validations — accelerating feature delivery and reducing defects.",
    tags: ["React.js", "Redux", "Material UI", "REST APIs", "Agile"],
    color: "#4facfe",
    highlights: ["Add-to-Cart & Payment Status flows", "eFund approvals & eTop-up workflows", "Reusable UI component library", "~30% Lighthouse score improvement"],
  },
  {
    id: 6,
    title: "Video Streaming Onboarding App",
    category: "Internal Tool",
    emoji: "🎬",
    confidential: true,
    description: "Built a video streaming onboarding platform using React.js and Firebase to automate employee training workflows at Jio Platforms.",
    longDesc: "Recognized org-wide among 100+ developers. Reduced manual onboarding effort by 25%, implemented role-based access and content tracking, and automated 70% of testing through Jenkins CI/CD.",
    tags: ["React.js", "Firebase", "Jenkins", "CI/CD", "Role-Based Access"],
    color: "#43e97b",
    highlights: ["25% reduction in manual onboarding", "Role-based access & content tracking", "70% test automation via Jenkins", "Recognized by 100+ developers org-wide"],
  },
  {
    id: 7,
    title: "Admin Dashboard — Jio Internal Ops",
    category: "Dashboard",
    emoji: "📊",
    confidential: true,
    description: "Engineered a scalable Admin Dashboard using React.js, Redux, and Material UI to streamline backend operations through efficient CRUD workflows.",
    longDesc: "Refactored 3,000+ lines of legacy JavaScript to ES6, built a dynamic reporting module to monitor approval and pending workflows, and partnered with SAP teams to migrate from OData to Node RFC.",
    tags: ["React.js", "Redux", "Material UI", "SAP", "Node RFC"],
    color: "#fa709a",
    highlights: ["3,000+ lines legacy JS refactored to ES6", "Dynamic reporting & approval workflows", "SAP OData → Node RFC migration", "~30% Lighthouse performance boost"],
  },
];

const categories = ["All", "Fullstack", "Enterprise", "AI / Enterprise", "E-Commerce", "Dashboard", "Internal Tool"];

function TiltCard({ p, onClick }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });
  const glareX = useTransform(x, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(y, [-0.5, 0.5], ['0%', '100%']);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ z: 20 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      className="relative bg-white rounded-2xl p-6 border border-gray-100 cursor-pointer group transition-shadow hover:shadow-2xl"
    >
      {/* Glare effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          background: useTransform(
            [glareX, glareY],
            ([gx, gy]) => `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.15), transparent 60%)`
          ),
        }}
      />

      {/* Top */}
      <div className="flex items-start justify-between mb-4" style={{ transform: 'translateZ(20px)' }}>
        <motion.div
          whileHover={{ rotate: 10, scale: 1.1 }}
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
          style={{ background: `${p.color}15` }}
        >
          {p.emoji}
        </motion.div>
        <div className="flex items-center gap-2">
          {p.confidential && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-gray-400">
              🔒 Confidential
            </span>
          )}
          <span className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{ background: `${p.color}15`, color: p.color }}>
            {p.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={{ transform: 'translateZ(15px)' }}>
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-violet-600 transition-colors">{p.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">{p.description}</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-5" style={{ transform: 'translateZ(10px)' }}>
        {p.tags.slice(0, 3).map(tag => (
          <span key={tag} className="text-xs px-2.5 py-1 bg-gray-50 text-gray-500 rounded-full border border-gray-100 font-medium">
            {tag}
          </span>
        ))}
        {p.tags.length > 3 && (
          <span className="text-xs px-2.5 py-1 bg-gray-50 text-gray-400 rounded-full border border-gray-100">
            +{p.tags.length - 3}
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-50" style={{ transform: 'translateZ(10px)' }}>
        <span className="text-xs text-violet-500 font-semibold group-hover:underline">View Details →</span>
        {!p.confidential && p.github && (
          <a href={p.github} target="_blank" rel="noreferrer"
            onClick={e => e.stopPropagation()}
            className="text-xs text-gray-400 hover:text-gray-700 transition-colors font-medium">
            GitHub ↗
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 px-6 bg-gray-50 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-violet-500 tracking-widest uppercase">What I've Built</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Projects</h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">From enterprise platforms to freelance builds — real projects, real impact</p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                activeCategory === cat
                  ? 'text-white border-transparent shadow-md'
                  : 'text-gray-500 border-gray-200 bg-white hover:border-violet-200'
              }`}
              style={activeCategory === cat ? { backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' } : {}}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Project grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((p) => (
              <TiltCard key={p.id} p={p} onClick={() => setSelected(p)} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 40 }}
                transition={{ type: 'spring', bounce: 0.3 }}
                onClick={e => e.stopPropagation()}
                className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                      style={{ background: `${selected.color}15` }}>
                      {selected.emoji}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{selected.title}</h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-semibold" style={{ color: selected.color }}>{selected.category}</span>
                        {selected.confidential && (
                          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">🔒 Confidential</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setSelected(null)}
                    className="text-gray-300 hover:text-gray-600 transition-colors text-2xl leading-none">×</button>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">{selected.longDesc}</p>

                <div className="mb-6">
                  <p className="text-sm font-bold text-gray-800 mb-3">Key Highlights</p>
                  <div className="flex flex-col gap-2">
                    {selected.highlights.map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.07 }}
                        className="flex items-start gap-2"
                      >
                        <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5"
                          style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>✓</span>
                        <p className="text-sm text-gray-600">{h}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {selected.tags.map(tag => (
                    <span key={tag} className="text-xs px-3 py-1.5 rounded-full font-medium border"
                      style={{ background: `${selected.color}10`, borderColor: `${selected.color}30`, color: selected.color }}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-3">
                  {selected.live && (
                    <motion.a
                      href={selected.live} target="_blank" rel="noreferrer"
                      whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                      className="flex-1 py-3 rounded-xl text-center text-sm font-semibold text-white"
                      style={{ backgroundImage: 'linear-gradient(135deg, #ff0072 0%, #764ba2 100%)' }}
                    >
                      Live Demo ↗
                    </motion.a>
                  )}
                  {!selected.confidential && selected.github ? (
                    <motion.a
                      href={selected.github} target="_blank" rel="noreferrer"
                      whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                      className={`${selected.live ? '' : 'flex-1'} px-6 py-3 rounded-xl text-center text-sm font-semibold text-white`}
                      style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                    >
                      GitHub ↗
                    </motion.a>
                  ) : !selected.live ? (
                    <div className="flex-1 py-3 rounded-xl text-center text-sm font-semibold text-gray-400 bg-gray-50 border border-gray-100 flex items-center justify-center gap-2">
                      🔒 Source code is confidential
                    </div>
                  ) : null}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}