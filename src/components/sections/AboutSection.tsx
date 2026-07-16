"use client";

import { motion } from "framer-motion";
import { Code2, Layers, Zap, Users } from "lucide-react";
import { Section, FadeIn, StaggerContainer, staggerItem } from "@/components/animations";

const highlights = [
  {
    icon: Code2,
    label: "Clean Code",
    desc: "Semantic, maintainable, and well-documented",
  },
  {
    icon: Zap,
    label: "Performance",
    desc: "Lighthouse 95+ optimized applications",
  },
  {
    icon: Layers,
    label: "Modern Stack",
    desc: "React, Next.js, TypeScript & more",
  },
  {
    icon: Users,
    label: "Accessibility",
    desc: "WCAG compliant, inclusive experiences",
  },
];

export function AboutSection() {
  return (
    <Section
      id="about"
      className="py-24 sm:py-32 relative"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <FadeIn direction="right">
            <div>
              <div className="mb-4">
                <span className="inline-block text-xs font-semibold tracking-widest text-[#2563EB] uppercase mb-4">
                  About Me
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                  Crafting digital experiences{" "}
                  <span className="gradient-text-blue">with precision</span>
                </h2>
              </div>

              <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  I&apos;m a <strong className="text-gray-900 dark:text-white font-semibold">Front-End Developer</strong> passionate about creating modern, accessible, and responsive web applications. I bring designs to life with clean code and a keen eye for detail.
                </p>
                <p>
                  My focus lies in building interfaces that are not just visually stunning but also performant, inclusive, and delightful to use. I believe that great user experience starts with thoughtful code architecture and ends with pixel-perfect execution.
                </p>
                <p>
                  When I&apos;m not coding, I&apos;m exploring the latest in web technologies, contributing to open source, and continuously refining my craft to deliver the highest quality digital products.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  id="about-view-work"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2563EB] text-white font-medium text-sm rounded-lg hover:bg-[#1d4ed8] transition-all duration-200 shadow-md shadow-blue-500/20 hover:-translate-y-0.5"
                >
                  View My Work
                </a>
                <a
                  href="#contact"
                  id="about-get-in-touch"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-gray-700 dark:text-gray-300 font-medium text-sm rounded-lg border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 transition-all duration-200 hover:-translate-y-0.5"
                >
                  Get In Touch
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Right: Highlights Grid */}
          <FadeIn direction="left" delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, label, desc }, i) => (
                <motion.div
                  key={label}
                  id={`about-highlight-${label.toLowerCase().replace(/\s/g, "-")}`}
                  whileHover={{ scale: 1.03, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group p-5 rounded-2xl bg-white dark:bg-white/3 border border-gray-100 dark:border-white/8 hover:border-blue-200 dark:hover:border-blue-800/60 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center mb-3 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 transition-colors">
                    <Icon className="w-4.5 h-4.5 text-[#2563EB]" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                    {label}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-500 leading-relaxed">
                    {desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
