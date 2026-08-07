"use client";

import { motion } from "framer-motion";
import { Mail, ArrowDown, Download, ExternalLink } from "lucide-react";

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

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Dalinalkuwatli1",
    icon: GithubIcon,
    id: "hero-github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/dalin-alkuwatli-5bbb2526a",
    icon: LinkedinIcon,
    id: "hero-linkedin",
  },
  {
    label: "Email",
    href: "mailto:dalinalkuwatli09@gmail.com",
    icon: Mail,
    id: "hero-email",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] as const },
  },
};

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 grid-bg opacity-50" aria-hidden="true" />

      {/* Radial gradient overlays */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 dark:bg-blue-500/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-violet-500/8 dark:bg-violet-500/6 rounded-full blur-3xl" />
      </div>

      {/* Floating dots decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-blue-400/30 dark:bg-blue-400/20"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -16, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6 inline-flex">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium border border-blue-200 dark:border-blue-800/60 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gray-900 dark:text-white mb-4 leading-none"
          >
            <span className="block">Dalin</span>
            <span className="block gradient-text-blue">Alkuwatli</span>
          </motion.h1>

          {/* Title */}
          <motion.div variants={itemVariants} className="mb-5">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-500 dark:text-gray-400 tracking-wide">
              Front-End Engineer
            </h2>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl mx-auto text-base sm:text-lg text-gray-500 dark:text-gray-400 leading-relaxed mb-6"
          >
            Front-End Engineer building{" "}
            <span className="text-gray-900 dark:text-white font-medium">scalable, performant</span>{" "}
            web applications with{" "}
            <span className="text-gray-900 dark:text-white font-medium">React</span>,{" "}
            <span className="text-gray-900 dark:text-white font-medium">Next.js</span>{" "}
            &amp;{" "}
            <span className="text-gray-900 dark:text-white font-medium">TypeScript</span>{" "}
            — focused on modern UI, exceptional UX, and production-ready architecture.
          </motion.p>

          {/* Lighthouse Badges */}
          <motion.div
            variants={itemVariants}
            className="mb-10 inline-flex items-center gap-3.5 px-4.5 py-2 rounded-2xl bg-white/40 dark:bg-white/3 border border-gray-100 dark:border-white/8 backdrop-blur-md"
          >
            <div className="flex items-center gap-1.5 border-r border-gray-200 dark:border-white/10 pr-3">
              <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Lighthouse</span>
            </div>
            {[
              { label: "Perf", score: 98 },
              { label: "Access", score: 100 },
              { label: "Best Prac", score: 100 },
              { label: "SEO", score: 100 },
            ].map((metric) => (
              <div key={metric.label} className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-green-500/10 dark:bg-green-500/20 flex items-center justify-center border border-green-500/30">
                  <span className="text-[9px] font-bold text-green-600 dark:text-green-400">{metric.score}</span>
                </div>
                <span className="text-[9px] font-semibold text-gray-600 dark:text-gray-400">{metric.label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3 mb-12"
          >
            <a
              href="#projects"
              id="hero-view-projects"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-[#2563EB] text-white font-medium text-sm rounded-xl hover:bg-[#1d4ed8] transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5"
            >
              <ExternalLink className="w-4 h-4" />
              View Projects
            </a>
            <a
              href="/cv.pdf"
              id="hero-download-cv"
              download
              className="group inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-white/5 text-gray-900 dark:text-white font-medium text-sm rounded-xl border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
            <a
              href="#contact"
              id="hero-contact"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-transparent text-gray-600 dark:text-gray-400 font-medium text-sm rounded-xl border border-gray-200 dark:border-white/10 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-white/20 transition-all duration-200 hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-3"
          >
            {socialLinks.map(({ label, href, icon: Icon, id }) => (
              <a
                key={id}
                id={id}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:text-[#2563EB] hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <Icon className="w-4.5 h-4.5" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 dark:text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          aria-hidden="true"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
