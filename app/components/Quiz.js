'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const questions = [
  // About Shivani
  {
    q: "What is Shivani's current role?",
    options: ["SDE-1 at Jio", "SDE-2 at Publicis Sapient", "Freelance Developer", "Frontend Lead at Stellantis"],
    answer: 1,
    fact: "Shivani is currently an SDE-2 at Publicis Sapient, working on enterprise solutions for global clients! 🚀",
    category: "About Me",
  },
  {
    q: "Which global automotive brand has Shivani worked on?",
    options: ["Tesla", "BMW", "Stellantis", "Toyota"],
    answer: 2,
    fact: "Shivani delivered enterprise-grade frontend solutions for Stellantis using React.js & TypeScript! 🚗",
    category: "About Me",
  },
  {
    q: "How many lines of legacy JS did Shivani refactor at Jio?",
    options: ["500+", "1,000+", "2,000+", "3,000+"],
    answer: 3,
    fact: "She refactored 3,000+ lines of legacy JavaScript to ES6, boosting Lighthouse scores by ~30%! ⚡",
    category: "About Me",
  },
  {
    q: "What is Shivani's CGPA from B.Tech?",
    options: ["7.5", "8.2", "9.0", "8.8"],
    answer: 2,
    fact: "Shivani scored an impressive 9.0 CGPA in Electronics & Communication Engineering! 🎓",
    category: "About Me",
  },
  // GK / Tech / World fun
  {
    q: "Which country invented the World Wide Web?",
    options: ["USA 🇺🇸", "Japan 🇯🇵", "UK 🇬🇧", "Germany 🇩🇪"],
    answer: 2,
    fact: "Tim Berners-Lee invented the WWW in 1989 while working at CERN in Switzerland — but he's British! 🌐",
    category: "GK",
  },
  {
    q: "How many programming languages exist in the world (approximately)?",
    options: ["Around 50", "Around 200", "Around 700", "9000+"],
    answer: 3,
    fact: "There are 9000+ programming languages! Most are experiments or academic projects. JavaScript still haunts all of them. 😂",
    category: "Tech",
  },
  {
    q: "What does 'HTTP' stand for?",
    options: [
      "HyperText Transfer Protocol",
      "High Tech Typing Procedure",
      "Hyper Terminal Transfer Process",
      "How To Type Properly"
    ],
    answer: 0,
    fact: "HyperText Transfer Protocol — the foundation of data on the web. And no, 'How To Type Properly' was very creative. 😂",
    category: "Tech",
  },
  {
    q: "Which planet has the most moons in our solar system?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    answer: 1,
    fact: "Saturn has 146 confirmed moons as of 2024 — overtaking Jupiter! Even space likes to flex. 🪐",
    category: "GK",
  },
  {
    q: "What year was React.js first released by Facebook?",
    options: ["2010", "2013", "2015", "2017"],
    answer: 1,
    fact: "React was open-sourced in 2013 at JSConf US. It changed frontend development forever. Shivani approves. ⚛️",
    category: "Tech",
  },
  {
    q: "Which company owns Instagram, WhatsApp AND Facebook?",
    options: ["Alphabet", "Microsoft", "Meta", "Amazon"],
    answer: 2,
    fact: "Meta (formerly Facebook) owns all three. Mark Zuckerberg said 'why build one social app when you can buy them all?' 💸",
    category: "GK",
  },
];

const correctDialogues = [
  { emoji: "🤯", text: "WAIT. Are you a mind reader?!" },
  { emoji: "🧠", text: "Why are you not in NASA?? They NEED you!" },
  { emoji: "🏆", text: "Bhai/Behen, you're built different!" },
  { emoji: "🔥", text: "Itna kaise pata?! Seriously impressive!" },
  { emoji: "😤", text: "Okay okay, you're too smart for this quiz." },
  { emoji: "🚀", text: "One small step for you, one giant leap for quiz-kind!" },
  { emoji: "👀", text: "Are you secretly a genius pretending to be normal?!" },
  { emoji: "🎯", text: "BULLSEYE! This is actually insane!" },
];

const wrongDialogues = [
  { emoji: "😂", text: "Yaar... Google toh hota hai!" },
  { emoji: "💀", text: "This one hurt to watch. We move on." },
  { emoji: "🫠", text: "Oof. The answer was right there, bestie." },
  { emoji: "😭", text: "The correct answer is crying in the corner rn." },
  { emoji: "🤡", text: "Bold choice. Wrong, but bold." },
  { emoji: "🙈", text: "I'm not going to say anything. I'm just going to look away." },
  { emoji: "😬", text: "Ahem. Well. At least you're confident!" },
  { emoji: "🫡", text: "Respect for guessing. Zero for accuracy." },
];

const resultTiers = [
  { min: 0, max: 3, emoji: "😅", title: "Rookie Alert!", msg: "Arre yaar, did you skip every section?! Don't worry — now you know Shivani AND some GK. Double win! 🎓" },
  { min: 4, max: 6, emoji: "🙂", title: "Not Bad, Not Bad!", msg: "You're getting there! A little more scrolling on this portfolio and you'd ace it next time. 👀" },
  { min: 7, max: 8, emoji: "😎", title: "Certified Smartypants!", msg: "Okay we see you! Shivani is low-key impressed. Maybe slide into those DMs? 🚀" },
  { min: 9, max: 10, emoji: "🏆", title: "Absolute Legend!", msg: "10/10?! Stop it. Are you human?? Shivani wants to hire YOU. Please reach out immediately. NASA called btw. 🌌" },
];

function EmojiExplosion({ emojis, correct }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {emojis.map((emoji, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 1, y: 0, x: Math.random() * 300 - 150, scale: 0.5 }}
          animate={{
            opacity: 0,
            y: correct ? -200 : 150,
            x: Math.random() * 400 - 200,
            scale: correct ? 1.5 : 0.3,
            rotate: Math.random() * 360,
          }}
          transition={{ duration: 1.2, delay: i * 0.08, ease: 'easeOut' }}
          className="absolute top-1/2 left-1/2 text-3xl"
        >
          {emoji}
        </motion.div>
      ))}
    </div>
  );
}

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
  const result = resultTiers.find(r => score >= r.min && score <= r.max);

  const handleSelect = (i) => {
    if (selected !== null) return;
    setSelected(i);
    setShowFact(true);
    const correct = i === q.answer;

    if (correct) {
      setScore(s => s + 1);
      const d = correctDialogues[Math.floor(Math.random() * correctDialogues.length)];
      setDialogue({ ...d, correct: true });
      setExplosionEmojis(['⭐', '✨', '🎉', '🌟', '💫', '🎊', '🏆', '🔥'].sort(() => Math.random() - 0.5).slice(0, 8));
    } else {
      const d = wrongDialogues[Math.floor(Math.random() * wrongDialogues.length)];
      setDialogue({ ...d, correct: false });
      setExplosionEmojis(['😂', '💀', '🤡', '😭', '🫠', '👻', '😬', '🙈'].sort(() => Math.random() - 0.5).slice(0, 8));
    }
    setShowExplosion(true);
    setTimeout(() => setShowExplosion(false), 1400);

    setAnswers(prev => [...prev, { correct, selected: i, answer: q.answer }]);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent(c => c + 1);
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

  const categoryColors = { 'About Me': '#667eea', 'GK': '#43e97b', 'Tech': '#f093fb' };

  return (
    <section id="quiz" className="py-24 px-6 bg-gray-50 overflow-hidden">
      <div className="max-w-2xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-violet-500 tracking-widest uppercase">Fun Zone 🎮</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Think You're Smart? 🧠</h2>
          <p className="text-gray-400 mt-3">About Shivani + GK + Tech trivia. No Googling. Emoji reactions guaranteed.</p>
        </motion.div>

        <AnimatePresence mode="wait">

          {/* Start screen */}
          {!started && !finished && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                className="text-8xl mb-6 block"
              >
                🎯
              </motion.div>

              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {[
                  { icon: "🧑‍💻", label: "About Shivani", color: "#667eea" },
                  { icon: "🌍", label: "GK Questions", color: "#43e97b" },
                  { icon: "⚛️", label: "Tech Trivia", color: "#f093fb" },
                ].map(t => (
                  <motion.div
                    key={t.label}
                    whileHover={{ scale: 1.05, y: -3 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border"
                    style={{ background: `${t.color}15`, borderColor: `${t.color}40`, color: t.color }}
                  >
                    {t.icon} {t.label}
                  </motion.div>
                ))}
              </div>

              <p className="text-gray-500 mb-8 leading-relaxed max-w-md mx-auto">
                10 questions across 3 categories. Answer correctly and get roasted with love. Answer wrong and... also get roasted. It's a vibe. 😌
              </p>

              <div className="flex justify-center gap-6 mb-10">
                {[{ icon: "❓", label: "10 Questions" }, { icon: "😂", label: "Emoji Reactions" }, { icon: "🏆", label: "4 Result Tiers" }].map(item => (
                  <div key={item.label} className="flex flex-col items-center gap-1">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-xs text-gray-400 font-medium">{item.label}</span>
                  </div>
                ))}
              </div>

              <motion.button
                onClick={() => setStarted(true)}
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(102,126,234,0.35)' }}
                whileTap={{ scale: 0.97 }}
                className="px-10 py-4 rounded-full text-white font-bold text-lg"
                style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
              >
                I'm Ready, Let's Go! 🚀
              </motion.button>
            </motion.div>
          )}

          {/* Question screen */}
          {started && !finished && (
            <motion.div
              key={`q-${current}`}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.35 }}
              className="relative"
            >
              {showExplosion && <EmojiExplosion emojis={explosionEmojis} correct={selected === q.answer} />}

              {/* Progress */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-400 font-medium">Question {current + 1} of {questions.length}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2.5 py-1 rounded-full font-semibold"
                    style={{ background: `${categoryColors[q.category]}20`, color: categoryColors[q.category] }}>
                    {q.category}
                  </span>
                  <span className="text-sm font-bold text-violet-500">{score} pts</span>
                </div>
              </div>
              <div className="h-2 bg-gray-100 rounded-full mb-8 overflow-hidden">
                <motion.div
                  initial={{ width: `${(current / questions.length) * 100}%` }}
                  animate={{ width: `${((current + 1) / questions.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full rounded-full"
                  style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                />
              </div>

              {/* Question box */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-6 mb-6 border border-gray-100 shadow-sm"
              >
                <p className="text-xl font-bold text-gray-900 leading-snug">{q.q}</p>
              </motion.div>

              {/* Options */}
              <div className="flex flex-col gap-3 mb-5">
                {q.options.map((opt, i) => {
                  let cls = 'bg-white border-gray-200 text-gray-700 hover:border-violet-300 hover:shadow-md';
                  if (selected !== null) {
                    if (i === q.answer) cls = 'bg-green-50 border-green-400 text-green-700';
                    else if (i === selected && selected !== q.answer) cls = 'bg-red-50 border-red-400 text-red-600';
                    else cls = 'bg-white border-gray-100 text-gray-400 opacity-60';
                  }
                  return (
                    <motion.button
                      key={i}
                      onClick={() => handleSelect(i)}
                      whileHover={selected === null ? { scale: 1.02, x: 5 } : {}}
                      whileTap={selected === null ? { scale: 0.98 } : {}}
                      className={`w-full text-left px-5 py-4 rounded-xl border-2 font-medium text-sm transition-all flex items-center gap-3 ${cls}`}
                    >
                      <span className="w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ borderColor: 'currentColor' }}>
                        {['A', 'B', 'C', 'D'][i]}
                      </span>
                      {opt}
                      {selected !== null && i === q.answer && <span className="ml-auto text-lg">✅</span>}
                      {selected !== null && i === selected && selected !== q.answer && <span className="ml-auto text-lg">❌</span>}
                    </motion.button>
                  );
                })}
              </div>

              {/* Dialogue sticker */}
              <AnimatePresence>
                {dialogue && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', bounce: 0.5 }}
                    className={`rounded-2xl p-4 mb-4 border-2 flex items-center gap-3 ${
                      dialogue.correct
                        ? 'bg-green-50 border-green-200'
                        : 'bg-orange-50 border-orange-200'
                    }`}
                  >
                    <motion.span
                      animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.3, 1] }}
                      transition={{ duration: 0.6 }}
                      className="text-3xl flex-shrink-0"
                    >
                      {dialogue.emoji}
                    </motion.span>
                    <p className={`font-bold text-sm ${dialogue.correct ? 'text-green-700' : 'text-orange-700'}`}>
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
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-violet-50 border border-violet-100 rounded-xl p-4 mb-5"
                  >
                    <p className="text-sm text-violet-700 leading-relaxed">💡 <strong>Did you know?</strong> {q.fact}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Next */}
              {selected !== null && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <motion.button
                    onClick={handleNext}
                    whileHover={{ scale: 1.03, boxShadow: '0 15px 30px rgba(102,126,234,0.3)' }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-4 rounded-xl text-white font-bold"
                    style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                  >
                    {current + 1 >= questions.length ? 'See My Results 🎉' : 'Next Question →'}
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Results screen */}
          {finished && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', bounce: 0.4 }}
              className="text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-8xl mb-4 block"
              >
                {result.emoji}
              </motion.div>

              <h3 className="text-3xl font-black text-gray-900 mb-2">{result.title}</h3>

              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="text-6xl font-black text-transparent bg-clip-text"
                  style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                  {score}
                </span>
                <span className="text-2xl text-gray-300">/ {questions.length}</span>
              </div>

              <p className="text-gray-500 leading-relaxed mb-8 max-w-md mx-auto text-base">{result.msg}</p>

              {/* Answer dots */}
              <div className="flex justify-center gap-2 mb-8 flex-wrap">
                {answers.map((a, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.07, type: 'spring', bounce: 0.5 }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white ${a.correct ? 'bg-green-400' : 'bg-red-400'}`}
                  >
                    {a.correct ? '✓' : '✗'}
                  </motion.div>
                ))}
              </div>

              <div className="flex gap-3 justify-center flex-wrap">
                <motion.button
                  onClick={reset}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-3 rounded-full text-white font-semibold"
                  style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                >
                  Try Again 🔄
                </motion.button>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-3 rounded-full text-gray-600 font-semibold border border-gray-200 hover:border-violet-300 transition-all"
                >
                  Contact Shivani 👋
                </motion.a>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </section>
  );
}