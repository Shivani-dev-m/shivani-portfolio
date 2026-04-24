"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  CloudIcon,
  CpuChipIcon,
  TrophyIcon,
  StarIcon,
  MicrophoneIcon,
  BoltIcon,
  CodeBracketIcon,
  ServerIcon,
  WrenchScrewdriverIcon,
  SparklesIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";
import { useTheme } from "./ThemeProvider";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const skills = {
  Frontend: [
    "React.js",
    "TypeScript",
    "Next.js",
    "Vanilla.js",
    "JavaScript (ES6+)",
    "Tailwind CSS",
    "Material UI",
    "Redux (Thunk/Saga)",
    "Storybook",
    "HTML5",
    "CSS3",
    "Context API",
    "Responsive Design",
  ],
  Backend: [
    "Node.js",
    "Express.js",
    "REST APIs",
    "JWT / OAuth",
    "SAP / Node RFC",
    "PostgreSQL",
    "Authentication & Authorization",
  ],
  Tools: [
    "Git",
    "Azure DevOps",
    "Jenkins CI/CD",
    "Firebase",
    "Supabase",
    "Figma",
    "Postman",
    "Jest",
    "React Testing Library",
    "Agile / Scrum",
    "Chrome DevTools",
    "Confluence",
    "Jira",
  ],
};

const certifications = [
  { title: "AWS Certified AI Practitioner", icon: CloudIcon },
  { title: "Prompt Engineering", icon: CpuChipIcon },
];

const achievements = [
  {
    title: "Powerhouse of the Team",
    icon: TrophyIcon,
    desc: "Awarded twice for Exceptional Performance at Jio",
  },
  {
    title: "Award of Recognition",
    icon: StarIcon,
    desc: "Recognized for Jio Platform 36 release delivery",
  },
  {
    title: "20+ Interviews Led",
    icon: MicrophoneIcon,
    desc: "Conducted fresher hiring drives at Jio Platforms",
  },
  {
    title: "25% Onboarding Drop",
    icon: BoltIcon,
    desc: "Automated training workflows, recognized org-wide",
  },
];

/* ─────────────────────────────────────────────
   CATEGORY CONFIG
───────────────────────────────────────────── */
const categoryConfig = {
  Frontend: {
    Icon: CodeBracketIcon,
    color: "#818cf8",
    glow: "rgba(129,140,248,0.18)",
    bg: "rgba(129,140,248,0.08)",
    border: "rgba(129,140,248,0.22)",
    pill: "rgba(129,140,248,0.12)",
    key: "F",
  },
  Backend: {
    Icon: ServerIcon,
    color: "#34d399",
    glow: "rgba(52,211,153,0.18)",
    bg: "rgba(52,211,153,0.08)",
    border: "rgba(52,211,153,0.22)",
    pill: "rgba(52,211,153,0.12)",
    key: "B",
  },
  Tools: {
    Icon: WrenchScrewdriverIcon,
    color: "#f472b6",
    glow: "rgba(244,114,182,0.18)",
    bg: "rgba(244,114,182,0.08)",
    border: "rgba(244,114,182,0.22)",
    pill: "rgba(244,114,182,0.12)",
    key: "T",
  },
};

/* ─────────────────────────────────────────────
   KEYBOARD KEY
───────────────────────────────────────────── */
function KeyCap({
  label,
  sublabel,
  color,
  isActive,
  isPressed,
  wide,
  onClick,
  isDark,
}) {
  const inactiveBg = isDark
    ? "linear-gradient(145deg, rgba(255,255,255,0.07), rgba(255,255,255,0.03))"
    : "linear-gradient(145deg, #f3f4f6, #e5e7eb)";
  const inactiveBorder = isDark ? "rgba(255,255,255,0.08)" : "#e5e7eb";
  const inactiveText = isDark ? "rgba(255,255,255,0.35)" : "#6b7280";

  return (
    <motion.button
      onClick={onClick}
      animate={{
        y: isPressed ? 3 : 0,
        boxShadow: isPressed
          ? `0 1px 0 ${color}90`
          : isActive
            ? `0 4px 0 ${color}70, 0 0 18px ${color}30`
            : isDark
              ? "0 4px 0 rgba(0,0,0,0.4)"
              : "0 4px 0 rgba(0,0,0,0.12)",
      }}
      whileHover={{ y: 1, boxShadow: `0 2px 0 ${color}70` }}
      transition={{ duration: 0.1 }}
      className={`rounded-xl font-bold text-sm select-none transition-colors ${wide ? "px-10 py-3" : "w-16 py-3"}`}
      style={{
        background: isActive
          ? `linear-gradient(145deg, ${color}22, ${color}0a)`
          : inactiveBg,
        border: `1px solid ${isActive ? color + "40" : inactiveBorder}`,
        color: isActive ? color : inactiveText,
      }}
    >
      <div className="text-base leading-none">{label}</div>
      {sublabel && (
        <div className="text-[10px] opacity-50 font-normal mt-0.5">
          {sublabel}
        </div>
      )}
    </motion.button>
  );
}

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [pressedKey, setPressedKey] = useState(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Color variables
  const sectionBg = isDark
    ? "linear-gradient(160deg, #0a0a0f 0%, #0d0a1a 50%, #0a0f0d 100%)"
    : "#f8f7ff";
  const headingColor = isDark ? "#ffffff" : "#111827";
  const mutedColor = isDark ? "rgba(255,255,255,0.38)" : "#9ca3af";
  const filterLabelColor = isDark ? "rgba(255,255,255,0.25)" : "#9ca3af";
  const tipTextColor = isDark ? "rgba(255,255,255,0.2)" : "#9ca3af";
  const gridLineColor = isDark ? "rgba(255,255,255,.6)" : "rgba(0,0,0,0.4)";
  const keyboardContainerBg = isDark
    ? "rgba(255,255,255,0.04)"
    : "rgba(0,0,0,0.04)";
  const keyboardContainerBorder = isDark
    ? "rgba(255,255,255,0.07)"
    : "rgba(0,0,0,0.08)";
  const kbdBg = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)";
  const kbdText = isDark ? "rgba(255,255,255,0.4)" : "#9ca3af";
  const kbdBorder = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)";
  const cardBg = isDark ? "rgba(255,255,255,0.03)" : "#ffffff";
  const cardBorder = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)";
  const cardHeadingColor = isDark ? "#ffffff" : "#111827";
  const dividerLine = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)";
  const sectionLabelBg = isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)";
  const sectionLabelBorder = isDark
    ? "rgba(255,255,255,0.08)"
    : "rgba(0,0,0,0.07)";
  const sectionLabelText = isDark ? "rgba(255,255,255,0.5)" : "#6b7280";
  const certCardBg = isDark ? "rgba(167,139,250,0.06)" : "#ffffff";
  const certCardBorder = isDark
    ? "rgba(167,139,250,0.2)"
    : "rgba(167,139,250,0.25)";
  const certTextColor = isDark ? "rgba(255,255,255,0.75)" : "#374151";
  const achieveCardBg = isDark ? "rgba(255,255,255,0.03)" : "#ffffff";
  const achieveCardBorder = isDark
    ? "rgba(255,255,255,0.07)"
    : "rgba(0,0,0,0.07)";
  const achieveTitleColor = isDark ? "#ffffff" : "#111827";
  const achieveDescColor = isDark ? "rgba(255,255,255,0.35)" : "#9ca3af";

  /* shared section card style */
  const card = {
    background: cardBg,
    border: `1px solid ${cardBorder}`,
    borderRadius: 20,
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key.toLowerCase() === "f") trigger("Frontend");
      if (e.key.toLowerCase() === "b") trigger("Backend");
      if (e.key.toLowerCase() === "t") trigger("Tools");
      if (e.key === "Backspace") trigger("All");
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const trigger = (cat) => {
    setPressedKey(cat);
    setActiveCategory(cat);
    setTimeout(() => setPressedKey(null), 200);
  };

  return (
    <section
      id="skills"
      className="py-28 px-4 overflow-hidden relative"
      style={{ background: sectionBg }}
    >
      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(${gridLineColor} 1px, transparent 1px), linear-gradient(90deg, ${gridLineColor} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Glow blobs */}
      <div
        className="absolute top-1/3 left-1/5 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(129,140,248,0.05) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/5 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(52,211,153,0.04) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-6xl mx-auto relative">
        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase mb-4 px-3 py-1.5 rounded-full"
            style={{
              color: "#a78bfa",
              background: "rgba(167,139,250,0.1)",
              border: "1px solid rgba(167,139,250,0.2)",
            }}
          >
            <SparklesIcon className="w-3.5 h-3.5" />
            3+ Years of Craft
          </div>
          <h2
            className="text-4xl sm:text-5xl font-black tracking-tight mb-3"
            style={{ color: headingColor }}
          >
            Skills &amp; <span style={{ color: "#a78bfa" }}>Tech Stack</span>
          </h2>
          <p className="text-sm max-w-md mx-auto" style={{ color: mutedColor }}>
            Enterprise-grade frontend architecture with full-stack capability
          </p>
        </motion.div>

        {/* ── Keyboard filter ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-3 mb-14"
        >
          <p
            className="text-[11px] font-semibold tracking-widest uppercase"
            style={{ color: filterLabelColor }}
          >
            Press a key to filter
          </p>

          <div
            className="p-3 rounded-2xl flex flex-col gap-2"
            style={{
              background: keyboardContainerBg,
              border: `1px solid ${keyboardContainerBorder}`,
            }}
          >
            {/* Category keys row */}
            <div className="flex gap-2 justify-center">
              {Object.entries(categoryConfig).map(([cat, cfg]) => (
                <KeyCap
                  key={cat}
                  label={cfg.key}
                  sublabel={cat}
                  color={cfg.color}
                  isActive={activeCategory === cat}
                  isPressed={pressedKey === cat}
                  onClick={() => trigger(cat)}
                  isDark={isDark}
                />
              ))}
              <KeyCap
                label="⌫"
                color="#6b7280"
                isActive={false}
                isPressed={pressedKey === "All"}
                onClick={() => trigger("All")}
                isDark={isDark}
              />
            </div>
            {/* All key row */}
            <div className="flex justify-center">
              <KeyCap
                label="ALL"
                color="#a78bfa"
                isActive={activeCategory === "All"}
                isPressed={pressedKey === "All"}
                wide
                onClick={() => trigger("All")}
                isDark={isDark}
              />
            </div>
          </div>

          <p className="text-[11px]" style={{ color: tipTextColor }}>
            Tip: also press{" "}
            {["F", "B", "T"].map((k) => (
              <kbd
                key={k}
                className="mx-0.5 px-1.5 py-0.5 rounded text-[10px] font-mono"
                style={{
                  background: kbdBg,
                  color: kbdText,
                  border: `1px solid ${kbdBorder}`,
                }}
              >
                {k}
              </kbd>
            ))}{" "}
            on your keyboard
          </p>
        </motion.div>

        {/* ── Skill cards ── */}
        <div className="grid md:grid-cols-3 gap-5 mb-20">
          {Object.entries(skills).map(([category, items], gi) => {
            const cfg = categoryConfig[category];
            const isActive =
              activeCategory === "All" || activeCategory === category;

            return (
              <motion.div
                key={category}
                animate={{
                  opacity: isActive ? 1 : 0.25,
                  scale: isActive ? 1 : 0.97,
                  boxShadow:
                    isActive && activeCategory !== "All"
                      ? `0 24px 48px ${cfg.glow}`
                      : "0 0 0 transparent",
                }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: isActive ? -4 : 0 }}
                className="p-6 rounded-2xl"
                style={{
                  ...card,
                  border: `1px solid ${isActive && activeCategory !== "All" ? cfg.border : cardBorder}`,
                }}
              >
                {/* Card header */}
                <div className="flex items-center gap-2.5 mb-5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: cfg.bg,
                      border: `1px solid ${cfg.border}`,
                    }}
                  >
                    <cfg.Icon
                      className="w-4 h-4"
                      style={{ color: cfg.color }}
                    />
                  </div>
                  <h3
                    className="text-sm font-bold"
                    style={{ color: cardHeadingColor }}
                  >
                    {category}
                  </h3>
                  <AnimatePresence>
                    {isActive && activeCategory !== "All" && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{
                          background: cfg.bg,
                          color: cfg.color,
                          border: `1px solid ${cfg.border}`,
                        }}
                      >
                        Active
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.75 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: gi * 0.04 + i * 0.025,
                        type: "spring",
                        bounce: 0.4,
                      }}
                      whileHover={{ scale: 1.07, y: -1 }}
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-default"
                      style={{
                        background: cfg.pill,
                        color: cfg.color,
                        border: `1px solid ${cfg.border}`,
                        boxShadow:
                          isActive && activeCategory !== "All"
                            ? `0 0 10px ${cfg.color}25`
                            : "none",
                        transition: "box-shadow 0.3s",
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

        {/* ── Certifications ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-8">
            <div
              className="h-px flex-1 max-w-24"
              style={{ background: dividerLine }}
            />
            <div
              className="flex items-center gap-2 px-4 py-1.5 rounded-full"
              style={{
                background: sectionLabelBg,
                border: `1px solid ${sectionLabelBorder}`,
              }}
            >
              <CheckBadgeIcon
                className="w-4 h-4"
                style={{ color: "#a78bfa" }}
              />
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: sectionLabelText }}
              >
                Certifications
              </span>
            </div>
            <div
              className="h-px flex-1 max-w-24"
              style={{ background: dividerLine }}
            />
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: "spring", bounce: 0.4 }}
                  whileHover={{
                    scale: 1.04,
                    y: -3,
                    boxShadow: "0 16px 40px rgba(167,139,250,0.15)",
                  }}
                  className="flex items-center gap-3 px-6 py-3.5 rounded-2xl"
                  style={{
                    background: certCardBg,
                    border: `1px solid ${certCardBorder}`,
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{
                      background: "rgba(167,139,250,0.12)",
                      border: "1px solid rgba(167,139,250,0.2)",
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: "#a78bfa" }} />
                  </div>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: certTextColor }}
                  >
                    {c.title}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* ── Achievements ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-2 mb-8">
            <div
              className="h-px flex-1 max-w-24"
              style={{ background: dividerLine }}
            />
            <div
              className="flex items-center gap-2 px-4 py-1.5 rounded-full"
              style={{
                background: sectionLabelBg,
                border: `1px solid ${sectionLabelBorder}`,
              }}
            >
              <TrophyIcon className="w-4 h-4" style={{ color: "#fbbf24" }} />
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: sectionLabelText }}
              >
                Achievements
              </span>
            </div>
            <div
              className="h-px flex-1 max-w-24"
              style={{ background: dividerLine }}
            />
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((a, i) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{
                    y: -5,
                    boxShadow: "0 20px 40px rgba(251,191,36,0.08)",
                  }}
                  className="p-5 rounded-2xl text-center"
                  style={{
                    background: achieveCardBg,
                    border: `1px solid ${achieveCardBorder}`,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                    style={{
                      background: "rgba(251,191,36,0.1)",
                      border: "1px solid rgba(251,191,36,0.2)",
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "#fbbf24" }} />
                  </div>
                  <p
                    className="text-sm font-bold mb-1 leading-snug"
                    style={{ color: achieveTitleColor }}
                  >
                    {a.title}
                  </p>
                  <p
                    className="text-[11px] leading-relaxed"
                    style={{ color: achieveDescColor }}
                  >
                    {a.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
