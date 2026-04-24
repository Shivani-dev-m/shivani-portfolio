"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPinIcon,
  EnvelopeIcon,
  CodeBracketIcon,
  CheckCircleIcon,
  PaperAirplaneIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { saveMessage } from "@/app/actions/contact";
import { useTheme } from "./ThemeProvider";

const socials = [
  {
    label: "GitHub",
    icon: CodeBracketIcon,
    href: "https://github.com/ShivaniRIL",
  },
  {
    label: "LinkedIn",
    icon: CheckCircleIcon,
    href: "https://www.linkedin.com/in/shivani1630",
  },
  {
    label: "Email",
    icon: EnvelopeIcon,
    href: "mailto:shivanichourasiya53@gmail.com",
  },
];

const infoCards = [
  {
    icon: MapPinIcon,
    label: "Location",
    value: "Mumbai, India • Remote / PAN India",
  },
  {
    icon: EnvelopeIcon,
    label: "Email",
    value: "shivanichourasiya53@gmail.com",
  },
  {
    icon: CodeBracketIcon,
    label: "Current Stack",
    value: "React · TypeScript · Next.js",
  },
  {
    icon: CheckCircleIcon,
    label: "Status",
    value: "Open to opportunities",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null); // null | loading | success | error
  const [errors, setErrors] = useState({});
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = async () => {
    if (status === "loading") return;

    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }

    setErrors({});
    setStatus("loading");

    try {
      const result = await saveMessage(form);
      if (!result.success) throw new Error();

      setStatus("success");
      setForm({ name: "", email: "", message: "" });

      // auto reset
      setTimeout(() => {
        setStatus(null);
      }, 3000);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 overflow-hidden"
      style={{ background: isDark ? "#0f0d1a" : "#f8f7ff" }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-violet-500 tracking-widest uppercase">
            Let's Talk
          </span>

          <h2 className="text-4xl font-bold mt-2 tracking-tight text-gray-900 dark:text-white">
            Get In Touch
          </h2>

          <p className="mt-3 max-w-xl mx-auto text-sm leading-relaxed text-gray-500 dark:text-white/60">
            Open to new opportunities, freelance projects, or just a good tech
            conversation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* LEFT */}
          <div className="flex flex-col gap-6">
            {infoCards.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-4 p-4 rounded-xl border transition-all
                    bg-white/80 dark:bg-white/[0.03]
                    border-gray-200 dark:border-white/[0.06]
                    hover:border-violet-400 dark:hover:border-violet-500
                    backdrop-blur-md"
                >
                  <Icon className="w-5 h-5 text-violet-500" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-gray-400 dark:text-white/40">
                      {c.label}
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-white/80">
                      {c.value}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            {/* Socials */}
            <div>
              <p className="text-sm font-semibold mb-3 text-gray-600 dark:text-white/70">
                Find me on
              </p>

              <div className="flex gap-3 flex-wrap">
                {socials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition
                        bg-white dark:bg-white/[0.03]
                        text-gray-700 dark:text-white/70
                        border border-gray-200 dark:border-white/[0.06]
                        hover:border-violet-400 dark:hover:border-violet-500
                        hover:bg-violet-50 dark:hover:bg-violet-500/10"
                    >
                      <Icon className="w-4 h-4" />
                      {s.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* FORM */}
          <div
            className="p-8 rounded-2xl border backdrop-blur-xl
              bg-white/90 dark:bg-white/[0.04]
              border-gray-200 dark:border-white/[0.06]"
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <div className="text-center py-10">
                  <SparklesIcon className="w-14 h-14 text-violet-500 mx-auto" />
                  <h3 className="text-xl font-semibold mt-3 text-gray-900 dark:text-white">
                    Message Sent!
                  </h3>
                  <p className="text-sm mt-2 text-gray-500 dark:text-white/60">
                    I’ll get back to you soon.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  {/* ERROR */}
                  {status === "error" && (
                    <p className="text-sm text-red-500 text-center">
                      Something went wrong. Try again.
                    </p>
                  )}

                  {/* NAME */}
                  <div>
                    <input
                      placeholder="Your Name"
                      value={form.name}
                      disabled={status === "loading"}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition
                        bg-white dark:bg-white/[0.03]
                        border-gray-300 dark:border-white/[0.08]
                        text-gray-900 dark:text-white
                        focus:border-violet-400 focus:ring-2 focus:ring-violet-200 dark:focus:ring-violet-500/30"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* EMAIL */}
                  <div>
                    <input
                      placeholder="Email"
                      value={form.email}
                      disabled={status === "loading"}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition
                        bg-white dark:bg-white/[0.03]
                        border-gray-300 dark:border-white/[0.08]
                        text-gray-900 dark:text-white
                        focus:border-violet-400 focus:ring-2 focus:ring-violet-200 dark:focus:ring-violet-500/30"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* MESSAGE */}
                  <div>
                    <textarea
                      rows={4}
                      placeholder="Your message..."
                      value={form.message}
                      disabled={status === "loading"}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition resize-none
                        bg-white dark:bg-white/[0.03]
                        border-gray-300 dark:border-white/[0.08]
                        text-gray-900 dark:text-white
                        focus:border-violet-400 focus:ring-2 focus:ring-violet-200 dark:focus:ring-violet-500/30"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* BUTTON */}
                  <button
                    onClick={handleSubmit}
                    disabled={status === "loading"}
                    className="w-full py-3.5 rounded-lg text-white font-semibold bg-gradient-to-r from-violet-500 to-indigo-500 disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {status === "loading" ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <PaperAirplaneIcon className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
