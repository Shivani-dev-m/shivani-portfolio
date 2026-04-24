"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserCircleIcon,
  GlobeAltIcon,
  CpuChipIcon,
  TrophyIcon,
  ArrowRightIcon,
  ArrowPathIcon,
  ChatBubbleBottomCenterTextIcon,
  LightBulbIcon,
  SparklesIcon,
  CheckCircleIcon,
  XCircleIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";
import {
  CheckCircleIcon as CheckCircleSolid,
  XCircleIcon as XCircleSolid,
} from "@heroicons/react/24/solid";
import { useTheme } from "./ThemeProvider";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const questions = [
  {
    q: "What is Shivani's current role?",
    options: [
      "SDE-1 at Jio",
      "SDE-2 at Publicis Sapient",
      "Freelance Developer",
      "Frontend Lead at Stellantis",
    ],
    answer: 1,
    fact: "Shivani is currently an SDE-2 at Publicis Sapient, working on enterprise solutions for global clients!",
    category: "About Me",
  },
  {
    q: "Which global automotive brand has Shivani worked on?",
    options: ["Tesla", "BMW", "Stellantis", "Toyota"],
    answer: 2,
    fact: "Shivani delivered enterprise-grade frontend solutions for Stellantis using React.js & TypeScript!",
    category: "About Me",
  },
  {
    q: "How many lines of legacy JS did Shivani refactor at Jio?",
    options: ["500+", "1,000+", "2,000+", "3,000+"],
    answer: 3,
    fact: "She refactored 3,000+ lines of legacy JavaScript to ES6, boosting Lighthouse scores by ~30%!",
    category: "About Me",
  },
  {
    q: "What is Shivani's CGPA from B.Tech?",
    options: ["7.5", "8.2", "9.0", "8.8"],
    answer: 2,
    fact: "Shivani scored an impressive 9.0 CGPA in Electronics & Communication Engineering!",
    category: "About Me",
  },
  {
    q: "Which country invented the World Wide Web?",
    options: ["USA 🇺🇸", "Japan 🇯🇵", "UK 🇬🇧", "Germany 🇩🇪"],
    answer: 2,
    fact: "Tim Berners-Lee invented the WWW in 1989 while working at CERN — but he's British!",
    category: "GK",
  },
  {
    q: "How many programming languages exist approximately?",
    options: ["Around 50", "Around 200", "Around 700", "9000+"],
    answer: 3,
    fact: "There are 9000+ programming languages! Most are experiments or academic projects. JavaScript still haunts them all.",
    category: "Tech",
  },
  {
    q: "What does 'HTTP' stand for?",
    options: [
      "HyperText Transfer Protocol",
      "High Tech Typing Procedure",
      "Hyper Terminal Transfer Process",
      "How To Type Properly",
    ],
    answer: 0,
    fact: "HyperText Transfer Protocol — the foundation of data on the web.",
    category: "Tech",
  },
  {
    q: "Which planet has the most moons in our solar system?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    answer: 1,
    fact: "Saturn has 146 confirmed moons as of 2024 — overtaking Jupiter!",
    category: "GK",
  },
  {
    q: "What year was React.js first released?",
    options: ["2010", "2013", "2015", "2017"],
    answer: 1,
    fact: "React was open-sourced in 2013 at JSConf US. It changed frontend development forever.",
    category: "Tech",
  },
  {
    q: "Which company owns Instagram, WhatsApp AND Facebook?",
    options: ["Alphabet", "Microsoft", "Meta", "Amazon"],
    answer: 2,
    fact: "Meta (formerly Facebook) owns all three. Zuckerberg chose 'why build when you can buy?'",
    category: "GK",
  },
];

const correctDialogues = [
  { emoji: "🤯", text: "WAIT. Are you a mind reader?!" },
  { emoji: "🧠", text: "Why are you not in NASA?? They NEED you!" },
  { emoji: "🏆", text: "Bhai/Behen, you're built different!" },
  { emoji: "🔥", text: "Itna kaise pata?! Seriously impressive!" },
  { emoji: "😤", text: "Okay okay, you're too smart for this quiz." },
  { emoji: "🚀", text: "One small step for you, giant leap for quiz-kind!" },
  { emoji: "🎯", text: "BULLSEYE! This is actually insane!" },
];

const wrongDialogues = [
  { emoji: "😂", text: "Yaar... Google toh hota hai!" },
  { emoji: "💀", text: "This one hurt to watch. We move on." },
  { emoji: "🫠", text: "Oof. The answer was right there, bestie." },
  { emoji: "😭", text: "The correct answer is crying in the corner rn." },
  { emoji: "🤡", text: "Bold choice. Wrong, but bold." },
  { emoji: "😬", text: "Ahem. Well. At least you're confident!" },
];

const resultTiers = [
  {
    min: 0,
    max: 3,
    emoji: "😅",
    title: "Rookie Alert!",
    msg: "Arre yaar, did you skip every section?! Don't worry — now you know Shivani AND some GK. Double win!",
  },
  {
    min: 4,
    max: 6,
    emoji: "🙂",
    title: "Not Bad, Not Bad!",
    msg: "You're getting there! A little more scrolling on this portfolio and you'd ace it next time.",
  },
  {
    min: 7,
    max: 8,
    emoji: "😎",
    title: "Certified Smartypants!",
    msg: "Okay we see you! Shivani is low-key impressed. Maybe slide into those DMs?",
  },
  {
    min: 9,
    max: 10,
    emoji: "🏆",
    title: "Absolute Legend!",
    msg: "10/10?! Stop it. Are you human?? Shivani wants to hire YOU. NASA called btw.",
  },
];

/* ─────────────────────────────────────────────
   CATEGORY CONFIG
───────────────────────────────────────────── */
const categoryConfig = {
  "About Me": {
    Icon: UserCircleIcon,
    color: "#818cf8",
    bg: "rgba(129,140,248,0.1)",
    border: "rgba(129,140,248,0.25)",
  },
  GK: {
    Icon: GlobeAltIcon,
    color: "#34d399",
    bg: "rgba(52,211,153,0.1)",
    border: "rgba(52,211,153,0.25)",
  },
  Tech: {
    Icon: CpuChipIcon,
    color: "#f472b6",
    bg: "rgba(244,114,182,0.1)",
    border: "rgba(244,114,182,0.25)",
  },
};

/* ─────────────────────────────────────────────
   OPTION LABEL
───────────────────────────────────────────── */
const LABELS = ["A", "B", "C", "D"];

function OptionButton({ opt, index, selected, answer, onSelect, isDark }) {
  const isCorrect = index === answer;
  const isSelected = index === selected;
  const isRevealed = selected !== null;

  let state = "idle";
  if (isRevealed) {
    if (isCorrect) state = "correct";
    else if (isSelected && !isCorrect) state = "wrong";
    else state = "dim";
  }

  const styles = {
    idle: {
      border: isDark ? "rgba(99,102,241,0.15)" : "rgba(99,102,241,0.2)",
      bg: isDark ? "rgba(255,255,255,0.03)" : "#ffffff",
      text: isDark ? "rgba(255,255,255,0.78)" : "#374151",
      labelBg: isDark ? "rgba(99,102,241,0.15)" : "rgba(99,102,241,0.08)",
    },
    correct: {
      border: "rgba(52,211,153,0.6)",
      bg: "rgba(52,211,153,0.08)",
      text: isDark ? "#6ee7b7" : "#059669",
      labelBg: "rgba(52,211,153,0.25)",
    },
    wrong: {
      border: "rgba(248,113,113,0.6)",
      bg: "rgba(248,113,113,0.08)",
      text: isDark ? "#fca5a5" : "#dc2626",
      labelBg: "rgba(248,113,113,0.25)",
    },
    dim: {
      border: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
      bg: isDark ? "rgba(255,255,255,0.01)" : "rgba(0,0,0,0.01)",
      text: isDark ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.25)",
      labelBg: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)",
    },
  };

  const s = styles[state];

  return (
    <motion.button
      onClick={() => onSelect(index)}
      disabled={isRevealed}
      whileHover={!isRevealed ? { x: 4, scale: 1.01 } : {}}
      whileTap={!isRevealed ? { scale: 0.98 } : {}}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="w-full text-left flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 disabled:cursor-default"
      style={{
        border: `1.5px solid ${s.border}`,
        background: s.bg,
        color: s.text,
      }}
    >
      {/* Label badge */}
      <span
        className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all duration-200"
        style={{ background: s.labelBg, color: s.text }}
      >
        {LABELS[index]}
      </span>

      <span className="text-sm font-medium flex-1 leading-snug">{opt}</span>

      {/* Result icon */}
      <AnimatePresence>
        {isRevealed && isCorrect && (
          <motion.span
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", bounce: 0.5 }}
          >
            <CheckCircleSolid className="w-5 h-5 text-emerald-400" />
          </motion.span>
        )}
        {isRevealed && isSelected && !isCorrect && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.4 }}
          >
            <XCircleSolid className="w-5 h-5 text-red-400" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/* ─────────────────────────────────────────────
   EMOJI BURST
───────────────────────────────────────────── */
function EmojiExplosion({ emojis, correct }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {emojis.map((emoji, i) => (
        <motion.div
          key={i}
          initial={{
            opacity: 1,
            y: 0,
            x: Math.random() * 300 - 150,
            scale: 0.5,
          }}
          animate={{
            opacity: 0,
            y: correct ? -220 : 160,
            x: Math.random() * 420 - 210,
            scale: correct ? 1.6 : 0.2,
            rotate: Math.random() * 380,
          }}
          transition={{ duration: 1.3, delay: i * 0.07, ease: "easeOut" }}
          className="absolute top-1/2 left-1/2 text-3xl"
        >
          {emoji}
        </motion.div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function Quiz() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [showFact, setShowFact] = useState(false);
  const [dialogue, setDialogue] = useState(null);
  const [showExplosion, setShowExplosion] = useState(false);
  const [explosionEmojis, setExplosionEmojis] = useState([]);

  const q = questions[current];
  const cat = categoryConfig[q.category];
  const result = resultTiers.find((r) => score >= r.min && score <= r.max);

  const handleSelect = (i) => {
    if (selected !== null) return;
    setSelected(i);
    setShowFact(true);

    const correct = i === q.answer;
    if (correct) {
      setScore((s) => s + 1);
      const d =
        correctDialogues[Math.floor(Math.random() * correctDialogues.length)];
      setDialogue({ ...d, correct: true });
      setExplosionEmojis(
        ["⭐", "✨", "🎉", "🌟", "💫", "🎊", "🏆", "🔥"]
          .sort(() => Math.random() - 0.5)
          .slice(0, 8),
      );
    } else {
      const d =
        wrongDialogues[Math.floor(Math.random() * wrongDialogues.length)];
      setDialogue({ ...d, correct: false });
      setExplosionEmojis(
        ["😂", "💀", "🤡", "😭", "🫠", "👻", "😬", "🙈"]
          .sort(() => Math.random() - 0.5)
          .slice(0, 8),
      );
    }
    setShowExplosion(true);
    setTimeout(() => setShowExplosion(false), 1500);
    setAnswers((prev) => [...prev, { correct, selected: i, answer: q.answer }]);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setShowFact(false);
      setDialogue(null);
    }
  };

  const reset = () => {
    setStarted(false);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setAnswers([]);
    setFinished(false);
    setShowFact(false);
    setDialogue(null);
  };

  /* ── shared card style ── */
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Color tokens
  const sectionBg = isDark ? "#0a0a0f" : "#ffffff";
  const headingColor = isDark ? "#ffffff" : "#111827";
  const subColor = isDark ? "rgba(255,255,255,0.4)" : "#9ca3af";
  const cardBg = isDark ? "rgba(255,255,255,0.03)" : "#ffffff";
  const cardBorder = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)";
  const progressTrack = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";
  const questionColor = isDark ? "#ffffff" : "#111827";
  const counterColor = isDark ? "rgba(255,255,255,0.35)" : "#9ca3af";
  const counterDimColor = isDark ? "rgba(255,255,255,0.18)" : "#d1d5db";
  const factTextColor = isDark ? "rgba(255,255,255,0.55)" : "#6b7280";
  const factLabelColor = isDark ? "#c4b5fd" : "#7c3aed";
  const statCardBg = isDark ? "rgba(255,255,255,0.03)" : "#f9fafb";
  const statCardBorder = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";
  const statLabelColor = isDark ? "rgba(255,255,255,0.35)" : "#9ca3af";
  const statValColor = isDark ? "#ffffff" : "#111827";
  const descColor = isDark ? "rgba(255,255,255,0.38)" : "#9ca3af";
  const resultMsgColor = isDark ? "rgba(255,255,255,0.45)" : "#6b7280";
  const resultDimColor = isDark ? "rgba(255,255,255,0.2)" : "#d1d5db";
  const contactBtnBorder = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)";
  const contactBtnBg = isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)";
  const contactBtnText = isDark ? "rgba(255,255,255,0.6)" : "#6b7280";

  const card = {
    background: cardBg,
    border: `1px solid ${cardBorder}`,
    borderRadius: 24,
    padding: "2rem",
  };

  return (
    <section
      id="quiz"
      className="py-28 px-4 overflow-hidden relative"
      style={{ background: sectionBg }}
    >
      {/* Subtle grid bg */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Glow blobs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(129,140,248,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(244,114,182,0.05) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-xl mx-auto relative">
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
            Fun Zone
          </div>
          <h2
            className="text-4xl sm:text-5xl font-black tracking-tight mb-3"
            style={{ color: headingColor }}
          >
            Think You're <span style={{ color: "#a78bfa" }}>Smart?</span> 🧠
          </h2>
          <p
            className="text-sm leading-relaxed max-w-sm mx-auto"
            style={{ color: subColor }}
          >
            About Shivani + GK + Tech trivia. No Googling. Emoji reactions
            guaranteed.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* ─────── START SCREEN ─────── */}
          {!started && !finished && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              style={card}
            >
              {/* Category pills */}
              <div className="flex flex-wrap justify-center gap-2.5 mb-8">
                {Object.entries(categoryConfig).map(([label, cfg]) => (
                  <motion.div
                    key={label}
                    whileHover={{ y: -2, scale: 1.04 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
                    style={{
                      background: cfg.bg,
                      border: `1px solid ${cfg.border}`,
                      color: cfg.color,
                    }}
                  >
                    <cfg.Icon className="w-3.5 h-3.5" />
                    {label}
                  </motion.div>
                ))}
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 mb-8">
                {[
                  {
                    Icon: ChatBubbleBottomCenterTextIcon,
                    val: "10",
                    label: "Questions",
                  },
                  { Icon: SparklesIcon, val: "😂", label: "Reactions" },
                  { Icon: TrophyIcon, val: "4", label: "Result Tiers" },
                ].map(({ Icon, val, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-1.5 py-4 rounded-2xl"
                    style={{
                      background: statCardBg,
                      border: `1px solid ${statCardBorder}`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "#a78bfa" }} />
                    <span
                      className="text-xl font-black"
                      style={{ color: statValColor }}
                    >
                      {val}
                    </span>
                    <span
                      className="text-[11px] font-medium"
                      style={{ color: statLabelColor }}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <p
                className="text-center text-sm leading-relaxed mb-8"
                style={{ color: descColor }}
              >
                Answer correctly and get roasted with love.
                <br />
                Answer wrong and… also get roasted. It's a vibe. 😌
              </p>

              <motion.button
                onClick={() => setStarted(true)}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 20px 50px rgba(139,92,246,0.35)",
                }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-4 rounded-2xl text-white font-bold text-base flex items-center justify-center gap-2"
                style={{
                  background:
                    "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)",
                }}
              >
                <RocketLaunchIcon className="w-5 h-5" />
                I'm Ready, Let's Go!
              </motion.button>
            </motion.div>
          )}

          {/* ─────── QUESTION SCREEN ─────── */}
          {started && !finished && (
            <motion.div
              key={`q-${current}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="relative"
              style={card}
            >
              {showExplosion && (
                <EmojiExplosion
                  emojis={explosionEmojis}
                  correct={selected === q.answer}
                />
              )}

              {/* Progress header */}
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-xs font-medium"
                  style={{ color: counterColor }}
                >
                  {current + 1}{" "}
                  <span style={{ color: counterDimColor }}>
                    / {questions.length}
                  </span>
                </span>

                <div className="flex items-center gap-2">
                  {/* Category badge */}
                  <div
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
                    style={{
                      background: cat.bg,
                      border: `1px solid ${cat.border}`,
                      color: cat.color,
                    }}
                  >
                    <cat.Icon className="w-3 h-3" />
                    {q.category}
                  </div>
                  {/* Score */}
                  <div
                    className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold"
                    style={{
                      background: "rgba(139,92,246,0.12)",
                      border: "1px solid rgba(139,92,246,0.2)",
                      color: "#c4b5fd",
                    }}
                  >
                    <TrophyIcon className="w-3 h-3" />
                    {score}
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div
                className="h-1 rounded-full mb-7 overflow-hidden"
                style={{ background: progressTrack }}
              >
                <motion.div
                  initial={{ width: `${(current / questions.length) * 100}%` }}
                  animate={{
                    width: `${((current + 1) / questions.length) * 100}%`,
                  }}
                  transition={{ duration: 0.5 }}
                  className="h-full rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #6366f1, #a855f7)",
                  }}
                />
              </div>

              {/* Question */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-lg sm:text-xl font-bold leading-snug mb-6"
                style={{ color: questionColor }}
              >
                {q.q}
              </motion.p>

              {/* Options */}
              <div className="flex flex-col gap-2.5 mb-5">
                {q.options.map((opt, i) => (
                  <OptionButton
                    key={i}
                    opt={opt}
                    index={i}
                    selected={selected}
                    answer={q.answer}
                    onSelect={handleSelect}
                    isDark={isDark}
                  />
                ))}
              </div>

              {/* Dialogue */}
              <AnimatePresence>
                {dialogue && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", bounce: 0.45 }}
                    className="flex items-center gap-3 px-4 py-3.5 rounded-xl mb-4"
                    style={{
                      background: dialogue.correct
                        ? "rgba(52,211,153,0.07)"
                        : "rgba(251,146,60,0.07)",
                      border: `1.5px solid ${dialogue.correct ? "rgba(52,211,153,0.2)" : "rgba(251,146,60,0.2)"}`,
                    }}
                  >
                    <motion.span
                      animate={{
                        rotate: [0, -12, 12, -8, 0],
                        scale: [1, 1.35, 1],
                      }}
                      transition={{ duration: 0.55 }}
                      className="text-2xl flex-shrink-0"
                    >
                      {dialogue.emoji}
                    </motion.span>
                    <p
                      className="text-sm font-semibold"
                      style={{
                        color: dialogue.correct ? "#6ee7b7" : "#fdba74",
                      }}
                    >
                      {dialogue.text}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Fun fact */}
              <AnimatePresence>
                {showFact && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-start gap-3 px-4 py-3.5 rounded-xl mb-5 overflow-hidden"
                    style={{
                      background: "rgba(139,92,246,0.07)",
                      border: "1px solid rgba(139,92,246,0.18)",
                    }}
                  >
                    <LightBulbIcon
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      style={{ color: "#a78bfa" }}
                    />
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: factTextColor }}
                    >
                      <span
                        className="font-semibold"
                        style={{ color: factLabelColor }}
                      >
                        Did you know?{" "}
                      </span>
                      {q.fact}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Next button */}
              <AnimatePresence>
                {selected !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <motion.button
                      onClick={handleNext}
                      whileHover={{
                        scale: 1.02,
                        boxShadow: "0 12px 32px rgba(99,102,241,0.3)",
                      }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full py-3.5 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2"
                      style={{
                        background:
                          "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                      }}
                    >
                      {current + 1 >= questions.length ? (
                        <>
                          <TrophyIcon className="w-4 h-4" /> See My Results
                        </>
                      ) : (
                        <>
                          Next Question <ArrowRightIcon className="w-4 h-4" />
                        </>
                      )}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ─────── RESULTS SCREEN ─────── */}
          {finished && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", bounce: 0.35, duration: 0.55 }}
              style={card}
              className="text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.25, 1], rotate: [0, 12, -12, 0] }}
                transition={{ duration: 0.85, delay: 0.15 }}
                className="text-7xl mb-5 block"
              >
                {result.emoji}
              </motion.div>

              <h3
                className="text-3xl font-black mb-3"
                style={{ color: headingColor }}
              >
                {result.title}
              </h3>

              <div className="flex items-baseline justify-center gap-2 mb-5">
                <span
                  className="text-7xl font-black"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #818cf8, #c084fc)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {score}
                </span>
                <span
                  className="text-2xl font-light"
                  style={{ color: resultDimColor }}
                >
                  / {questions.length}
                </span>
              </div>

              <p
                className="text-sm leading-relaxed mb-8 max-w-xs mx-auto"
                style={{ color: resultMsgColor }}
              >
                {result.msg}
              </p>

              {/* Answer review dots */}
              <div className="flex justify-center gap-2 mb-8 flex-wrap">
                {answers.map((a, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      delay: i * 0.06,
                      type: "spring",
                      bounce: 0.5,
                    }}
                    className="w-9 h-9 rounded-full flex items-center justify-center"
                    style={{
                      background: a.correct
                        ? "rgba(52,211,153,0.12)"
                        : "rgba(248,113,113,0.12)",
                      border: `1.5px solid ${a.correct ? "rgba(52,211,153,0.4)" : "rgba(248,113,113,0.4)"}`,
                    }}
                  >
                    {a.correct ? (
                      <CheckCircleIcon
                        className="w-4 h-4"
                        style={{ color: "#34d399" }}
                      />
                    ) : (
                      <XCircleIcon
                        className="w-4 h-4"
                        style={{ color: "#f87171" }}
                      />
                    )}
                  </motion.div>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="flex gap-3 justify-center flex-wrap">
                <motion.button
                  onClick={reset}
                  whileHover={{
                    scale: 1.04,
                    boxShadow: "0 16px 40px rgba(99,102,241,0.3)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-7 py-3 rounded-xl text-white font-semibold text-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                  }}
                >
                  <ArrowPathIcon className="w-4 h-4" />
                  Try Again
                </motion.button>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-7 py-3 rounded-xl font-semibold text-sm transition-all"
                  style={{
                    color: contactBtnText,
                    border: `1.5px solid ${contactBtnBorder}`,
                    background: contactBtnBg,
                  }}
                >
                  <ChatBubbleBottomCenterTextIcon className="w-4 h-4" />
                  Contact Shivani
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
