"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, MessageSquare, ArrowRight, Copy, CheckCheck } from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}
import { Section, FadeIn, StaggerContainer, staggerItem } from "@/components/animations";

const contactInfo = [
  {
    id: "contact-email",
    icon: Mail,
    label: "Email",
    value: "dalinalkuwatli09@gmail.com",
    href: "mailto:dalinalkuwatli09@gmail.com",
    color: "#2563EB",
    bgColor: "bg-blue-50 dark:bg-blue-950/40",
  },
  {
    id: "contact-location",
    icon: MapPin,
    label: "Location",
    value: "Istanbul, Turkey",
    href: null,
    color: "#059669",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/40",
  },
  {
    id: "contact-github",
    icon: GithubIcon,
    label: "GitHub",
    value: "Dalinalkuwatli1",
    href: "https://github.com/Dalinalkuwatli1",
    color: "#6b7280",
    bgColor: "bg-gray-100 dark:bg-white/5",
  },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      aria-label="Copy to clipboard"
      className="p-1.5 rounded-md text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-150"
    >
      {copied ? (
        <CheckCheck className="w-3.5 h-3.5 text-green-500" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </button>
  );
}

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = formState;
    const mailto = `mailto:dalinalkuwatli09@gmail.com?subject=${encodeURIComponent(subject || `Message from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailto;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <Section
      id="contact"
      className="py-24 sm:py-32 bg-gray-50/50 dark:bg-white/2 relative"
    >
      <div className="absolute inset-0 grid-bg opacity-25" aria-hidden="true" />

      {/* Blue glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-500/8 dark:bg-blue-500/6 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest text-[#2563EB] uppercase mb-4">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Let&apos;s work together
          </h2>
          <p className="max-w-xl mx-auto text-gray-500 dark:text-gray-400 text-base">
            Have a project in mind or just want to say hello? I&apos;d love to hear from you. Drop me a message and I&apos;ll get back to you as soon as possible.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <StaggerContainer className="flex flex-col gap-4" staggerDelay={0.08}>
              {contactInfo.map((info) => (
                <motion.div
                  key={info.id}
                  id={info.id}
                  variants={staggerItem}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-white/3 border border-gray-100 dark:border-white/8 group hover:border-gray-200 dark:hover:border-white/12 transition-all duration-300"
                >
                  <div className={`w-10 h-10 rounded-xl ${info.bgColor} flex items-center justify-center shrink-0`}>
                    <info.icon className="w-4.5 h-4.5" style={{ color: info.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-400 dark:text-gray-600 mb-0.5">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith("mailto") ? undefined : "_blank"}
                        rel={info.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                        className="text-sm font-medium text-gray-900 dark:text-white hover:text-[#2563EB] transition-colors truncate block"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {info.value}
                      </p>
                    )}
                  </div>
                  {info.href && info.href.startsWith("mailto") && (
                    <CopyButton text={info.value} />
                  )}
                </motion.div>
              ))}

              {/* Availability card */}
              <motion.div
                variants={staggerItem}
                className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50/50 dark:from-blue-950/30 dark:to-cyan-950/20 border border-blue-200/50 dark:border-blue-800/30"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                  </span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">Available for work</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  Open to full-time positions, freelance projects, and exciting collaborations.
                </p>
              </motion.div>
            </StaggerContainer>
          </div>

          {/* Contact Form */}
          <FadeIn delay={0.2} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              id="contact-form"
              aria-label="Contact form"
              className="bg-white dark:bg-white/3 rounded-2xl border border-gray-100 dark:border-white/8 p-6 sm:p-8 hover:border-gray-200 dark:hover:border-white/12 transition-colors duration-300"
            >
              <div className="flex items-center gap-2 mb-6">
                <MessageSquare className="w-4.5 h-4.5 text-[#2563EB]" />
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                  Send a message
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all duration-200"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email-input" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact-email-input"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all duration-200"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="contact-subject" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  placeholder="Project collaboration..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all duration-200"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="contact-message" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about your project or just say hello..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all duration-200 resize-none"
                />
              </div>

              <motion.button
                type="submit"
                id="contact-submit"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#2563EB] text-white font-medium text-sm rounded-lg hover:bg-[#1d4ed8] transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30"
              >
                {submitted ? (
                  <>
                    <CheckCheck className="w-4 h-4" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </form>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
