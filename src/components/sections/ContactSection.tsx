"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, ArrowRight, Copy, CheckCheck } from "lucide-react";
import { useState } from "react";
import { Section, FadeIn, StaggerContainer, staggerItem } from "@/components/animations";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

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
      {copied ? <CheckCheck className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

const contactCards = [
  {
    id: "contact-email",
    icon: Mail,
    label: "Email",
    value: "dalinalkuwatli09@gmail.com",
    href: "mailto:dalinalkuwatli09@gmail.com",
    color: "#2563EB",
    bgColor: "bg-blue-50 dark:bg-blue-950/40",
    copyable: true,
  },
  {
    id: "contact-linkedin",
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "dalin-alkuwatli",
    href: "https://www.linkedin.com/in/dalin-alkuwatli-5bbb2526a",
    color: "#0a66c2",
    bgColor: "bg-blue-50 dark:bg-blue-950/40",
    copyable: false,
  },
  {
    id: "contact-github",
    icon: GithubIcon,
    label: "GitHub",
    value: "Dalinalkuwatli1",
    href: "https://github.com/Dalinalkuwatli1",
    color: "#6b7280",
    bgColor: "bg-gray-100 dark:bg-white/5",
    copyable: false,
  },
  {
    id: "contact-location",
    icon: MapPin,
    label: "Location",
    value: "Istanbul, Turkey",
    href: null,
    color: "#059669",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/40",
    copyable: false,
  },
];

export function ContactSection() {
  return (
    <Section
      id="contact"
      className="py-24 sm:py-32 bg-gray-50/50 dark:bg-white/2 relative"
    >
      <div className="absolute inset-0 grid-bg opacity-25" aria-hidden="true" />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-500/8 dark:bg-blue-500/6 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest text-[#2563EB] uppercase mb-4">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Let&apos;s work together
          </h2>
          <p className="max-w-xl mx-auto text-gray-500 dark:text-gray-400 text-base mb-4">
            Have a project in mind or just want to say hello? Reach out through any of the channels below.
          </p>
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-green-50 dark:bg-green-950/30 text-xs font-medium text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/50">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Usually replies within 24 hours
          </div>
        </FadeIn>

        {/* Contact Cards Grid */}
        <StaggerContainer className="grid sm:grid-cols-2 gap-4 mb-10" staggerDelay={0.08}>
          {contactCards.map((card) => (
            <motion.div
              key={card.id}
              id={card.id}
              variants={staggerItem}
              className="flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-white/3 border border-gray-100 dark:border-white/8 hover:border-gray-200 dark:hover:border-white/14 hover:shadow-md transition-all duration-300 group"
            >
              <div className={`w-11 h-11 rounded-xl ${card.bgColor} flex items-center justify-center shrink-0`}>
                <card.icon
                  className="w-5 h-5"
                  style={{ color: card.color } as React.CSSProperties}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400 dark:text-gray-600 mb-0.5">{card.label}</p>
                {card.href ? (
                  <a
                    href={card.href}
                    target={card.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={card.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="text-sm font-medium text-gray-900 dark:text-white hover:text-[#2563EB] transition-colors truncate block"
                  >
                    {card.value}
                  </a>
                ) : (
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{card.value}</p>
                )}
              </div>
              {card.copyable && <CopyButton text={card.value} />}
              {card.href && !card.copyable && (
                <ArrowRight className="w-4 h-4 text-gray-300 dark:text-gray-700 group-hover:text-[#2563EB] group-hover:translate-x-1 transition-all duration-200 shrink-0" />
              )}
            </motion.div>
          ))}
        </StaggerContainer>

        {/* Availability badge */}
        <FadeIn delay={0.3} className="text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50/50 dark:from-blue-950/30 dark:to-cyan-950/20 border border-blue-200/50 dark:border-blue-800/30">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              Available for new opportunities
            </span>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
