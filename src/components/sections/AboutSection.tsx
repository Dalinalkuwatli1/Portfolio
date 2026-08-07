"use client";

import { motion } from "framer-motion";
import { Zap, Smartphone, Accessibility, Blocks } from "lucide-react";
import { Section, FadeIn } from "@/components/animations";

const highlights = [
  { icon: Zap, label: "Performance Optimization", desc: "Optimized for speed" },
  { icon: Smartphone, label: "Responsive Development", desc: "Mobile-first approach" },
  { icon: Accessibility, label: "Accessibility (WCAG)", desc: "Inclusive web experiences" },
  { icon: Blocks, label: "Reusable Component Architecture", desc: "Modular React components" },
];

export function AboutSection() {
  return (
    <Section id="about" className="py-24 sm:py-32 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <FadeIn direction="right">
            <div>
              <span className="inline-block text-xs font-semibold tracking-widest text-[#2563EB] uppercase mb-4">
                About Me
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                Crafting digital experiences{" "}
                <span className="gradient-text-blue">with precision</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
                Front-End Developer specializing in{" "}
                <strong className="text-gray-900 dark:text-white font-semibold">React.js</strong>,{" "}
                <strong className="text-gray-900 dark:text-white font-semibold">Next.js</strong>, and{" "}
                <strong className="text-gray-900 dark:text-white font-semibold">TypeScript</strong> with a passion for building modern, responsive, and accessible web applications. Experienced in developing real-world projects across real estate, e-commerce, SaaS dashboards, logistics, healthcare, and car rental platforms. I enjoy transforming Figma designs into reusable components while delivering scalable, high-performance user experiences.
              </p>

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
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">What I Focus On</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, label, desc }) => (
                <motion.div
                  key={label}
                  id={`about-highlight-${label.toLowerCase().replace(/\s/g, "-")}`}
                  whileHover={{ scale: 1.03, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group p-5 rounded-2xl bg-white dark:bg-white/3 border border-gray-100 dark:border-white/8 hover:border-blue-200 dark:hover:border-blue-800/60 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center mb-3 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 transition-colors">
                    <Icon className="w-4 h-4 text-[#2563EB]" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">{label}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-500 leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
