'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const socials = [
  { label: "GitHub", icon: "🐙", href: "https://github.com/ShivaniRIL" },
  { label: "LinkedIn", icon: "💼", href: "https://linkedin.com/in/shivani-chourasiya" },
  { label: "Email", icon: "📧", href: "mailto:shivanichourasiya53@gmail.com" },
];

const infoCards = [
  { icon: "📍", label: "Location", value: "Mumbai, India • Remote / PAN India" },
  { icon: "📧", label: "Email", value: "shivanichourasiya53@gmail.com" },
  { icon: "⚛️", label: "Current Stack", value: "React · TypeScript · Next.js" },
  { icon: "✅", label: "Status", value: "Open to opportunities" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error' | 'timeout'
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setErrors({});
    setStatus('loading');
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 60000);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
        signal: controller.signal,
      });

      clearTimeout(timeout);
      if (!res.ok) throw new Error();
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      if (err.name === 'AbortError') {
        setStatus('timeout');
      } else {
        setStatus('error');
      }
    }
  };

  return (
    <>
      <section id="contact" className="py-24 px-6 bg-gray-50 overflow-hidden">
        <div className="max-w-5xl mx-auto">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-violet-500 tracking-widest uppercase">Let's Talk</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">Get In Touch</h2>
            <p className="text-gray-400 mt-3 max-w-xl mx-auto">
              Open to new opportunities, freelance projects, or just a good tech conversation!
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10">

            {/* Left — Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-6"
            >
              <div className="grid grid-cols-1 gap-4">
                {infoCards.map((c, i) => (
                  <motion.div
                    key={c.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-4 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
                  >
                    <span className="text-2xl">{c.icon}</span>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{c.label}</p>
                      <p className="text-sm text-gray-700 font-semibold">{c.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Socials */}
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-3">Find me on</p>
                <div className="flex gap-3">
                  {socials.map((s, i) => (
                    <motion.a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, type: 'spring', bounce: 0.5 }}
                      whileHover={{ y: -4, boxShadow: '0 10px 25px rgba(102,126,234,0.2)' }}
                      className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:border-violet-300 hover:text-violet-600 transition-colors"
                    >
                      <span>{s.icon}</span> {s.label}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right — Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm"
            >
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-full text-center py-10 gap-4"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 0.6 }}
                      className="text-6xl"
                    >
                      🎉
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-900">Message Sent!</h3>
                    <p className="text-gray-400 text-sm">Thanks for reaching out! Shivani will get back to you soon.</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setStatus(null)}
                      className="mt-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white"
                      style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                    >
                      Send Another
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <div className="flex flex-col gap-5">

                      {/* Name */}
                      <div>
                        <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">Your Name</label>
                        <motion.input
                          whileFocus={{ scale: 1.01 }}
                          type="text"
                          placeholder="John Doe"
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-100 ${errors.name ? 'border-red-300' : 'border-gray-200'}`}
                        />
                        {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">Email Address</label>
                        <motion.input
                          whileFocus={{ scale: 1.01 }}
                          type="email"
                          placeholder="john@example.com"
                          value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-100 ${errors.email ? 'border-red-300' : 'border-gray-200'}`}
                        />
                        {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                      </div>

                      {/* Message */}
                      <div>
                        <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">Message</label>
                        <motion.textarea
                          whileFocus={{ scale: 1.01 }}
                          rows={4}
                          placeholder="Hey Shivani, I'd love to work with you on..."
                          value={form.message}
                          onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-100 resize-none ${errors.message ? 'border-red-300' : 'border-gray-200'}`}
                        />
                        {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
                      </div>

                      {/* Error messages */}
                      {status === 'error' && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-sm text-red-500 text-center"
                        >
                          Something went wrong. Please try again or email directly!
                        </motion.p>
                      )}

                      {status === 'timeout' && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-sm text-orange-400 text-center"
                        >
                          ⏳ Server is waking up! Please wait 30 seconds and try again.
                        </motion.p>
                      )}

                      {/* Submit button */}
                      <motion.button
                        onClick={handleSubmit}
                        whileHover={{ scale: 1.02, boxShadow: '0 15px 30px rgba(102,126,234,0.3)' }}
                        whileTap={{ scale: 0.98 }}
                        disabled={status === 'loading' || status === 'timeout'}
                        className="w-full py-4 rounded-xl text-white font-bold transition-all disabled:opacity-70"
                        style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                      >
                        {status === 'loading' ? (
                          <span className="flex items-center justify-center gap-2">
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                              className="w-4 h-4 border-2 border-white border-t-transparent rounded-full inline-block"
                            />
                            Sending... (server may be waking up ⏳)
                          </span>
                        ) : status === 'timeout' ? '⏳ Try again in 30s' : 'Send Message 🚀'}
                      </motion.button>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-100 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400 ml-6">
            No designers were harmed in the making of this portfolio. Just one developer, too much coffee ☕, and a deep fear of Comic Sans.
          </p>
          <div className="flex gap-4">
            {socials.map(s => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -2, color: '#667eea' }}
                className="text-sm text-gray-400 hover:text-violet-500 transition-colors font-medium"
              >
                {s.label}
              </motion.a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}