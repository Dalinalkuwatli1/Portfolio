"use client";

import { Briefcase, CheckCircle2, TrendingUp } from "lucide-react";
import { Section, FadeIn } from "@/components/animations";
import { motion } from "framer-motion";

const stats = [
  { value: "6", label: "Production Projects" },
  { value: "70+", label: "Reusable Components" },
  { value: "12", label: "REST APIs" },
  { value: "95+", label: "Lighthouse" },
];

const responsibilities = [
  "Developed 6+ production-ready web applications across e-commerce, logistics, healthcare, SaaS dashboards, and real estate industries using React.js, Next.js, and TypeScript.",
  "Built 60+ reusable React components from Figma designs, ensuring pixel-perfect implementation and clean, maintainable code.",
  "Integrated 5+ REST APIs connecting frontend interfaces with backend services efficiently.",
  "Improved application performance through code splitting, lazy loading, and Lighthouse optimization — achieving 90+ scores.",
  "Deployed applications using Vercel and collaborated with Git/GitHub workflows to maintain scalable, production-ready codebases.",
];

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      className="py-24 sm:py-32 bg-gray-50/50 dark:bg-white/2 relative"
    >
      <div className="absolute inset-0 grid-bg opacity-25" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest text-[#2563EB] uppercase mb-4">
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Work Experience
          </h2>
        </FadeIn>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.04, y: -3 }}
              transition={{ duration: 0.2 }}
              className="p-5 rounded-2xl bg-white dark:bg-white/3 border border-gray-100 dark:border-white/8 hover:border-blue-200/60 dark:hover:border-blue-800/40 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 text-center"
            >
              <p className="text-2xl font-bold gradient-text-blue mb-1">{stat.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          <div
            className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-blue-300 to-transparent dark:from-blue-600 dark:via-blue-800 hidden sm:block"
            aria-hidden="true"
          />

          <FadeIn delay={0.1}>
            <article id="experience-frontend" className="relative sm:pl-16">
              <div
                className="absolute left-3.5 top-6 w-5 h-5 rounded-full bg-[#2563EB] border-4 border-gray-50 dark:border-[#0a0a0a] shadow-md shadow-blue-500/30 hidden sm:block"
                aria-hidden="true"
              />

              <div className="bg-white dark:bg-white/3 rounded-2xl border border-gray-100 dark:border-white/8 p-6 sm:p-8 hover:border-blue-200/60 dark:hover:border-blue-800/40 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 group">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center shrink-0 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40 transition-colors">
                      <Briefcase className="w-5 h-5 text-[#2563EB]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        Front-End Engineer
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Freelance / Self-Employed
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                      Active
                    </span>
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-white/8">
                      Istanbul, Turkey
                    </span>
                  </div>
                </div>

                <ul className="space-y-3" role="list">
                  {responsibilities.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-gray-100 dark:border-white/6">
                  {["React.js", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs", "Git"].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/8"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
