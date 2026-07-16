"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Database,
  GitBranch,
  Globe,
  Smartphone,
  Zap,
  ShieldCheck,
  Layers,
  PenTool,
  Terminal,
  Box,
} from "lucide-react";
import { Section, FadeIn, StaggerContainer, staggerItem } from "@/components/animations";

const skillCategories = [
  {
    label: "Languages",
    id: "cat-languages",
    skills: [
      { name: "HTML5", icon: Globe, level: 95, color: "#e34f26" },
      { name: "CSS3", icon: Palette, level: 92, color: "#1572b6" },
      { name: "JavaScript", icon: Code2, level: 90, color: "#f7df1e" },
      { name: "TypeScript", icon: Code2, level: 85, color: "#3178c6" },
    ],
  },
  {
    label: "Frameworks & Libraries",
    id: "cat-frameworks",
    skills: [
      { name: "React.js", icon: Zap, level: 92, color: "#61dafb" },
      { name: "Next.js", icon: Globe, level: 88, color: "#000000" },
      { name: "Tailwind CSS", icon: Palette, level: 93, color: "#06b6d4" },
      { name: "Bootstrap", icon: Layers, level: 82, color: "#7952b3" },
    ],
  },
  {
    label: "Tools & Others",
    id: "cat-tools",
    skills: [
      { name: "REST APIs", icon: Database, level: 87, color: "#2563eb" },
      { name: "Git", icon: GitBranch, level: 88, color: "#f05032" },
      { name: "GitHub", icon: Box, level: 88, color: "#181717" },
      { name: "Figma", icon: PenTool, level: 78, color: "#f24e1e" },
    ],
  },
  {
    label: "Best Practices",
    id: "cat-practices",
    skills: [
      { name: "Postman", icon: Terminal, level: 80, color: "#ff6c37" },
      { name: "Responsive Design", icon: Smartphone, level: 95, color: "#2563eb" },
      { name: "Accessibility", icon: ShieldCheck, level: 85, color: "#16a34a" },
      { name: "Performance", icon: Zap, level: 87, color: "#d97706" },
    ],
  },
];

interface SkillCardProps {
  name: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  level: number;
  color: string;
  delay: number;
}

function SkillCard({ name, icon: Icon, level, color, delay }: SkillCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={staggerItem}
      id={`skill-${name.toLowerCase().replace(/[\s.]/g, "-")}`}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.04, y: -4 }}
      className="group relative p-4 rounded-xl bg-white dark:bg-white/3 border border-gray-100 dark:border-white/8 hover:border-blue-200/60 dark:hover:border-blue-800/40 transition-all duration-300 overflow-hidden cursor-default hover:shadow-lg hover:shadow-blue-500/5"
    >
      {/* Background glow on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${color}12, transparent 70%)`,
        }}
      />

      <div className="relative flex items-center gap-3 mb-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: `${color}18` }}
        >
          <Icon className="w-4 h-4" style={{ color }} />
        </div>
        <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
          {name}
        </span>
        <span className="ml-auto text-xs font-semibold text-gray-400 dark:text-gray-500">
          {level}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="relative h-1 rounded-full bg-gray-100 dark:bg-white/8 overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: 1, delay: delay + 0.3, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  return (
    <Section
      id="skills"
      className="py-24 sm:py-32 bg-gray-50/50 dark:bg-white/2 relative"
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-30" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest text-[#2563EB] uppercase mb-4">
            Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Technologies I work with
          </h2>
          <p className="max-w-xl mx-auto text-gray-500 dark:text-gray-400 text-base">
            A curated set of modern tools and technologies I use to build fast, accessible, and beautiful web experiences.
          </p>
        </FadeIn>

        <div className="grid gap-8 md:gap-10">
          {skillCategories.map((cat, catIdx) => (
            <div key={cat.id} id={cat.id}>
              <FadeIn delay={catIdx * 0.05}>
                <h3 className="text-xs font-semibold tracking-widest text-gray-400 dark:text-gray-600 uppercase mb-4">
                  {cat.label}
                </h3>
              </FadeIn>
              <StaggerContainer
                className="grid grid-cols-2 sm:grid-cols-4 gap-3"
                staggerDelay={0.06}
              >
                {cat.skills.map((skill, i) => (
                  <SkillCard
                    key={skill.name}
                    {...skill}
                    delay={catIdx * 0.1 + i * 0.05}
                  />
                ))}
              </StaggerContainer>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
