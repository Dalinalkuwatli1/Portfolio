"use client";

import { motion } from "framer-motion";
import { Section, FadeIn, StaggerContainer, staggerItem } from "@/components/animations";

const skillGroups = [
  {
    label: "Languages",
    id: "cat-languages",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript"],
  },
  {
    label: "Frameworks & Libraries",
    id: "cat-frameworks",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "Framer Motion"],
  },
  {
    label: "State & Forms",
    id: "cat-state",
    skills: ["Zustand", "Redux Toolkit", "React Hook Form", "Zod", "TanStack Query"],
  },
  {
    label: "Tools & Platforms",
    id: "cat-tools",
    skills: ["Git", "GitHub", "Postman", "Figma", "Vercel", "Render"],
  },
  {
    label: "APIs & Backend",
    id: "cat-backend",
    skills: ["REST APIs", "Prisma", "Express.js", "Supabase", "Axios"],
  },
  {
    label: "Best Practices",
    id: "cat-practices",
    skills: ["Responsive Design", "Accessibility", "Performance Optimization", "Clean Code"],
  },
];

export function SkillsSection() {
  return (
    <Section
      id="skills"
      className="py-24 sm:py-32 bg-gray-50/50 dark:bg-white/2 relative"
    >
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {skillGroups.map((group, groupIdx) => (
            <FadeIn key={group.id} delay={groupIdx * 0.08}>
              <div
                id={group.id}
                className="p-5 rounded-2xl bg-white dark:bg-white/3 border border-gray-100 dark:border-white/8 hover:border-blue-200/60 dark:hover:border-blue-800/40 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 h-full"
              >
                <h3 className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase mb-4">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      id={`skill-${skill.toLowerCase().replace(/[\s.]/g, "-")}`}
                      whileHover={{ scale: 1.06, y: -2 }}
                      transition={{ duration: 0.15 }}
                      className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-lg bg-gray-100 dark:bg-white/6 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-white/10 hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-[#2563EB] hover:border-blue-200 dark:hover:border-blue-800/50 transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  );
}
