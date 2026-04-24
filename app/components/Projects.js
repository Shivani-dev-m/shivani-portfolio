"use client";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
} from "framer-motion";
import { useState, useRef } from "react";
import {
  CubeTransparentIcon,
  BuildingStorefrontIcon,
  CpuChipIcon,
  TruckIcon,
  ShoppingCartIcon,
  FilmIcon,
  Squares2X2Icon,
  LockClosedIcon,
  CheckIcon,
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";
import { useTheme } from "./ThemeProvider";

const projects = [
  {
    id: 1,
    title: "DevLens AI",
    category: "Fullstack",
    icon: CubeTransparentIcon,
    confidential: false,
    description:
      "An AI-powered frontend code auditor — paste any public GitHub repo URL to get an interactive dependency graph, structured AI code review, and a shareable audit report.",
    longDesc:
      "Built end-to-end as a portfolio project to demonstrate full-stack depth. Fetches repo file trees via GitHub API, parses import relationships, and renders a hierarchical D3.js dependency graph with depth-based color encoding. AI review is powered by Groq (Llama 3.3 70B) with a structured 5-section prompt. Reports are saved to Supabase with UUID-based shareable URLs. Features CSS variable theming for instant dark/light mode switching.",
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
    icon: BuildingStorefrontIcon,
    confidential: false,
    description:
      "A full-stack role-based management system enabling Admin, Manager & Employee dashboards for shift management, attendance tracking, and inventory monitoring.",
    longDesc:
      "Built from scratch as a freelance project — includes secure JWT authentication, real-time data updates, and production deployment. Covers daily sales/inventory reporting, role-based access control, and a clean dashboard UI.",
    tags: ["React.js", "Node.js", "PostgreSQL", "JWT", "Express", "Supabase"],
    color: "#667eea",
    highlights: [
      "Role-based access: Admin, Manager, Employee",
      "Shift management & attendance tracking",
      "Inventory monitoring & daily sales reporting",
      "Secure JWT authentication",
    ],
    github: "https://github.com/ShivaniRIL",
  },
  {
    id: 3,
    title: "AI-Powered Chatbot Platform",
    category: "AI / Enterprise",
    icon: CpuChipIcon,
    confidential: true,
    description:
      "Spearheaded development of an AI chatbot platform for Saudia Airlines, enabling automated internal support and improving operational query resolution.",
    longDesc:
      "Enterprise-grade chatbot built at Publicis Sapient for Saudia Airlines. Focused on automating internal HR and operations queries, reducing manual support load and improving resolution speed across departments.",
    tags: ["React.js", "TypeScript", "AI Integration", "REST APIs", "Agile"],
    color: "#764ba2",
    highlights: [
      "Automated internal support workflows",
      "Improved operational query resolution",
      "Enterprise-scale architecture",
      "Built with TypeScript for reliability",
    ],
  },
  {
    id: 4,
    title: "Stellantis Frontend Platform",
    category: "Enterprise",
    icon: TruckIcon,
    confidential: true,
    description:
      "Delivered scalable UI modules and production-ready features for global automotive giant Stellantis using React.js and TypeScript.",
    longDesc:
      "Enterprise frontend solution for Stellantis at Publicis Sapient. Involved migrating legacy JavaScript to TypeScript/TSX, building reusable component libraries, and resolving critical production issues through RCA.",
    tags: ["React.js", "TypeScript", "Storybook", "Azure DevOps", "CI/CD"],
    color: "#f093fb",
    highlights: [
      "Legacy JS → TypeScript migration",
      "Reusable component architecture",
      "Critical RCA & production bug fixes",
      "Storybook component documentation",
    ],
  },
  {
    id: 5,
    title: "Jio B2B E-Commerce Platform",
    category: "E-Commerce",
    icon: ShoppingCartIcon,
    confidential: true,
    description:
      "Delivered key commerce features including Add-to-Cart, Payment Status tracking, eFund approvals, and eTop-up workflows for Jio's B2B platform.",
    longDesc:
      "Part of Jio Platforms' large-scale B2B commerce initiative. Built and optimized frontend features, created reusable UI components, and standardized form validations — accelerating feature delivery and reducing defects.",
    tags: ["React.js", "Redux", "Material UI", "REST APIs", "Agile"],
    color: "#4facfe",
    highlights: [
      "Add-to-Cart & Payment Status flows",
      "eFund approvals & eTop-up workflows",
      "Reusable UI component library",
      "~30% Lighthouse score improvement",
    ],
  },
  {
    id: 6,
    title: "Video Streaming Onboarding App",
    category: "Internal Tool",
    icon: FilmIcon,
    confidential: true,
    description:
      "Built a video streaming onboarding platform using React.js and Firebase to automate employee training workflows at Jio Platforms.",
    longDesc:
      "Recognized org-wide among 100+ developers. Reduced manual onboarding effort by 25%, implemented role-based access and content tracking, and automated 70% of testing through Jenkins CI/CD.",
    tags: ["React.js", "Firebase", "Jenkins", "CI/CD", "Role-Based Access"],
    color: "#43e97b",
    highlights: [
      "25% reduction in manual onboarding",
      "Role-based access & content tracking",
      "70% test automation via Jenkins",
      "Recognized by 100+ developers org-wide",
    ],
  },
  {
    id: 7,
    title: "Admin Dashboard — Jio Internal Ops",
    category: "Dashboard",
    icon: Squares2X2Icon,
    confidential: true,
    description:
      "Engineered a scalable Admin Dashboard using React.js, Redux, and Material UI to streamline backend operations through efficient CRUD workflows.",
    longDesc:
      "Refactored 3,000+ lines of legacy JavaScript to ES6, built a dynamic reporting module to monitor approval and pending workflows, and partnered with SAP teams to migrate from OData to Node RFC.",
    tags: ["React.js", "Redux", "Material UI", "SAP", "Node RFC"],
    color: "#fa709a",
    highlights: [
      "3,000+ lines legacy JS refactored to ES6",
      "Dynamic reporting & approval workflows",
      "SAP OData → Node RFC migration",
      "~30% Lighthouse performance boost",
    ],
  },
];

const categories = [
  "All",
  "Fullstack",
  "Enterprise",
  "AI / Enterprise",
  "E-Commerce",
  "Dashboard",
  "Internal Tool",
];

function TiltCard({ p, onClick, isDark }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  });
  const glareX = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(y, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const cardBg = isDark ? "rgba(255,255,255,0.03)" : "#ffffff";
  const cardBorder = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)";
  const titleColor = isDark ? "#ffffff" : "#111827";
  const descColor = isDark ? "rgba(255,255,255,0.55)" : "#6b7280";
  const tagBg = isDark ? "rgba(255,255,255,0.05)" : "#f9fafb";
  const tagBorder = isDark ? "rgba(255,255,255,0.08)" : "#f3f4f6";
  const tagText = isDark ? "rgba(255,255,255,0.4)" : "#6b7280";
  const footerBorder = isDark ? "rgba(255,255,255,0.07)" : "#f3f4f6";
  const confidentialBg = isDark ? "rgba(255,255,255,0.06)" : "#f3f4f6";
  const confidentialText = isDark ? "rgba(255,255,255,0.35)" : "#9ca3af";

  const Icon = p.icon;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
        background: cardBg,
        border: `1px solid ${cardBorder}`,
        borderRadius: 16,
        cursor: "pointer",
      }}
      className="relative p-6 group transition-shadow hover:shadow-2xl"
    >
      {/* Glare */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          background: useTransform(
            [glareX, glareY],
            ([gx, gy]) =>
              `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.15), transparent 60%)`,
          ),
        }}
      />

      {/* Top */}
      <div
        className="flex items-start justify-between mb-4"
        style={{ transform: "translateZ(20px)" }}
      >
        <motion.div
          whileHover={{ rotate: 10, scale: 1.1 }}
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ background: `${p.color}15` }}
        >
          <Icon size={24} style={{ color: p.color }} />
        </motion.div>
        <div className="flex items-center gap-2">
          {p.confidential && (
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1"
              style={{ background: confidentialBg, color: confidentialText }}
            >
              <LockClosedIcon className="w-2.5 h-2.5" /> Confidential
            </span>
          )}
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{ background: `${p.color}15`, color: p.color }}
          >
            {p.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={{ transform: "translateZ(15px)" }}>
        <h3
          className="text-lg font-bold mb-2 group-hover:text-violet-500 transition-colors"
          style={{ color: titleColor }}
        >
          {p.title}
        </h3>
        <p
          className="text-sm leading-relaxed mb-4 line-clamp-3"
          style={{ color: descColor }}
        >
          {p.description}
        </p>
      </div>

      {/* Tags */}
      <div
        className="flex flex-wrap gap-1.5 mb-5"
        style={{ transform: "translateZ(10px)" }}
      >
        {p.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-full font-medium"
            style={{
              background: tagBg,
              color: tagText,
              border: `1px solid ${tagBorder}`,
            }}
          >
            {tag}
          </span>
        ))}
        {p.tags.length > 3 && (
          <span
            className="text-xs px-2.5 py-1 rounded-full"
            style={{
              background: tagBg,
              color: tagText,
              border: `1px solid ${tagBorder}`,
            }}
          >
            +{p.tags.length - 3}
          </span>
        )}
      </div>

      {/* Footer */}
      <div
        className="flex items-center justify-between pt-4"
        style={{
          transform: "translateZ(10px)",
          borderTop: `1px solid ${footerBorder}`,
        }}
      >
        <span className="text-xs text-violet-500 font-semibold group-hover:underline">
          View Details →
        </span>
        {!p.confidential && p.github && (
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-xs hover:text-violet-500 transition-colors font-medium flex items-center gap-1"
            style={{ color: tagText }}
          >
            <CodeBracketIcon className="w-3 h-3" /> GitHub
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Color variables
  const sectionBg = isDark ? "#0f0d1a" : "#f8f7ff";
  const headingColor = isDark ? "#ffffff" : "#111827";
  const mutedColor = isDark ? "rgba(255,255,255,0.3)" : "#9ca3af";
  const filterInactiveBg = isDark ? "rgba(255,255,255,0.04)" : "#ffffff";
  const filterInactiveBorder = isDark ? "rgba(255,255,255,0.08)" : "#e5e7eb";
  const filterInactiveText = isDark ? "rgba(255,255,255,0.5)" : "#6b7280";
  const modalBg = isDark ? "#0f0d1a" : "#ffffff";
  const modalHeadingColor = isDark ? "#ffffff" : "#111827";
  const modalBodyColor = isDark ? "rgba(255,255,255,0.55)" : "#4b5563";
  const modalHighlightText = isDark ? "rgba(255,255,255,0.55)" : "#4b5563";
  const modalSubheadColor = isDark ? "rgba(255,255,255,0.75)" : "#374151";
  const confidentialFallbackBg = isDark ? "rgba(255,255,255,0.04)" : "#f9fafb";
  const confidentialFallbackBorder = isDark
    ? "rgba(255,255,255,0.08)"
    : "#f3f4f6";
  const confidentialFallbackText = isDark ? "rgba(255,255,255,0.3)" : "#9ca3af";
  const closeBtnColor = isDark ? "rgba(255,255,255,0.3)" : "#d1d5db";
  const modalConfidentialBg = isDark ? "rgba(255,255,255,0.06)" : "#f3f4f6";
  const modalConfidentialText = isDark ? "rgba(255,255,255,0.35)" : "#9ca3af";

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-24 px-6 overflow-hidden"
      style={{ background: sectionBg }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-violet-500 tracking-widest uppercase">
            What I've Built
          </span>
          <h2
            className="text-4xl font-bold mt-2"
            style={{ color: headingColor }}
          >
            Projects
          </h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: mutedColor }}>
            From enterprise platforms to freelance builds — real projects, real
            impact
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all border"
              style={
                activeCategory === cat
                  ? {
                      backgroundImage:
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      color: "#ffffff",
                      borderColor: "transparent",
                    }
                  : {
                      background: filterInactiveBg,
                      border: `1px solid ${filterInactiveBorder}`,
                      color: filterInactiveText,
                    }
              }
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((p) => (
              <TiltCard
                key={p.id}
                p={p}
                onClick={() => setSelected(p)}
                isDark={isDark}
              />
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
                transition={{ type: "spring", bounce: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="rounded-3xl p-8 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto"
                style={{ background: modalBg }}
              >
                {(() => {
                  const SelIcon = selected.icon;
                  return (
                    <>
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center"
                            style={{ background: `${selected.color}15` }}
                          >
                            <SelIcon
                              size={24}
                              style={{ color: selected.color }}
                            />
                          </div>
                          <div>
                            <h3
                              className="text-xl font-bold"
                              style={{ color: modalHeadingColor }}
                            >
                              {selected.title}
                            </h3>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span
                                className="text-xs font-semibold"
                                style={{ color: selected.color }}
                              >
                                {selected.category}
                              </span>
                              {selected.confidential && (
                                <span
                                  className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1"
                                  style={{
                                    background: modalConfidentialBg,
                                    color: modalConfidentialText,
                                  }}
                                >
                                  <LockClosedIcon className="w-2.5 h-2.5" />{" "}
                                  Confidential
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => setSelected(null)}
                          className="transition-colors text-2xl leading-none"
                          style={{ color: closeBtnColor }}
                        >
                          ×
                        </button>
                      </div>

                      <p
                        className="text-sm leading-relaxed mb-6"
                        style={{ color: modalBodyColor }}
                      >
                        {selected.longDesc}
                      </p>

                      <div className="mb-6">
                        <p
                          className="text-sm font-bold mb-3"
                          style={{ color: modalSubheadColor }}
                        >
                          Key Highlights
                        </p>
                        <div className="flex flex-col gap-2">
                          {selected.highlights.map((h, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.07 }}
                              className="flex items-start gap-2"
                            >
                              <span
                                className="w-5 h-5 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-0.5"
                                style={{
                                  backgroundImage:
                                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                }}
                              >
                                <CheckIcon className="w-3 h-3" />
                              </span>
                              <p
                                className="text-sm"
                                style={{ color: modalHighlightText }}
                              >
                                {h}
                              </p>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {selected.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-3 py-1.5 rounded-full font-medium border"
                            style={{
                              background: `${selected.color}10`,
                              borderColor: `${selected.color}30`,
                              color: selected.color,
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        {selected.live && (
                          <motion.a
                            href={selected.live}
                            target="_blank"
                            rel="noreferrer"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="flex-1 py-3 rounded-xl text-center text-sm font-semibold text-white flex items-center justify-center gap-2"
                            style={{
                              backgroundImage:
                                "linear-gradient(135deg, #ff0072 0%, #764ba2 100%)",
                            }}
                          >
                            <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />{" "}
                            Live Demo
                          </motion.a>
                        )}
                        {!selected.confidential && selected.github ? (
                          <motion.a
                            href={selected.github}
                            target="_blank"
                            rel="noreferrer"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className={`${selected.live ? "" : "flex-1"} px-6 py-3 rounded-xl text-center text-sm font-semibold text-white flex items-center justify-center gap-2`}
                            style={{
                              backgroundImage:
                                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            }}
                          >
                            <CodeBracketIcon className="w-3.5 h-3.5" /> GitHub
                          </motion.a>
                        ) : !selected.live ? (
                          <div
                            className="flex-1 py-3 rounded-xl text-center text-sm font-semibold flex items-center justify-center gap-2"
                            style={{
                              background: confidentialFallbackBg,
                              border: `1px solid ${confidentialFallbackBorder}`,
                              color: confidentialFallbackText,
                            }}
                          >
                            <LockClosedIcon className="w-3.5 h-3.5" /> Source
                            code is confidential
                          </div>
                        ) : null}
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
