"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}
import { Section, FadeIn, StaggerContainer, staggerItem } from "@/components/animations";

const projects = [
  {
    id: "project-dreamhomes",
    title: "DreamHomes",
    category: "Real Estate",
    subtitle: "Real Estate Platform",
    description:
      "Modern real estate platform with authentication, favorites, filtering, responsive UI and REST API integration. Built for a seamless property discovery experience.",
    techs: ["React.js", "Next.js", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://dream-homes-hazel.vercel.app",
    githubUrl: "https://github.com/Dalinalkuwatli1",
    featured: true,
    gradient: "from-blue-500/20 to-cyan-500/10",
    accentColor: "#2563EB",
    tag: "Full-Stack",
  },
  {
    id: "project-car-rental",
    title: "Car Rental Platform",
    category: "E-commerce",
    subtitle: "Vehicle Booking App",
    description:
      "Responsive car rental website with dynamic listings, search functionality, and a premium user interface designed for maximum conversion.",
    techs: ["Next.js", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://car-7its.vercel.app",
    githubUrl: "https://github.com/Dalinalkuwatli1",
    featured: true,
    gradient: "from-violet-500/20 to-purple-500/10",
    accentColor: "#7c3aed",
    tag: "Frontend",
  },
  {
    id: "project-lux-dental",
    title: "Lux Dental",
    category: "Healthcare",
    subtitle: "Dental Clinic Website",
    description:
      "Professional dental clinic website focused on responsive layouts, modern UI, and exceptional user experience for healthcare digital presence.",
    techs: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://lux-dental-website.vercel.app",
    githubUrl: "https://github.com/Dalinalkuwatli1",
    featured: false,
    gradient: "from-emerald-500/20 to-teal-500/10",
    accentColor: "#059669",
    tag: "TypeScript",
  },
];

const filterOptions = ["All", "Real Estate", "E-commerce", "Healthcare"];

interface ProjectCardProps {
  project: (typeof projects)[0];
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      variants={staggerItem}
      id={project.id}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group relative flex flex-col rounded-2xl bg-white dark:bg-white/3 border border-gray-100 dark:border-white/8 overflow-hidden hover:border-gray-200 dark:hover:border-white/12 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/20 transition-all duration-300"
    >
      {/* Top gradient bar */}
      <div
        className={`h-1 w-full bg-gradient-to-r ${project.gradient} opacity-70`}
        style={{ background: `linear-gradient(90deg, ${project.accentColor}, transparent)` }}
      />

      {/* Card header */}
      <div className={`relative p-6 pb-0 bg-gradient-to-br ${project.gradient}`}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <span
              className="inline-block px-2.5 py-0.5 text-xs font-medium rounded-full mb-2"
              style={{
                background: `${project.accentColor}18`,
                color: project.accentColor,
              }}
            >
              {project.tag}
            </span>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              {project.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              {project.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.title}`}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-900 dark:hover:text-white bg-white/60 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 transition-all duration-200"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo for ${project.title}`}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-900 dark:hover:text-white bg-white/60 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 transition-all duration-200"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-6">
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.techs.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/8"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          id={`${project.id}-live`}
          className="inline-flex items-center gap-1.5 text-sm font-medium transition-all duration-200 group/link"
          style={{ color: project.accentColor }}
        >
          View Live Demo
          <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform duration-200" />
        </a>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <Section
      id="projects"
      className="py-24 sm:py-32 relative"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest text-[#2563EB] uppercase mb-4">
            Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Work
          </h2>
          <p className="max-w-xl mx-auto text-gray-500 dark:text-gray-400 text-base">
            A selection of projects showcasing my skills in building modern,
            production-ready web applications.
          </p>
        </FadeIn>

        {/* Filter Tabs */}
        <FadeIn delay={0.1} className="flex justify-center mb-10">
          <div
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/8"
            role="tablist"
            aria-label="Project filter"
          >
            {filterOptions.map((opt) => (
              <button
                key={opt}
                id={`filter-${opt.toLowerCase().replace(/\s/g, "-")}`}
                role="tab"
                aria-selected={activeFilter === opt}
                onClick={() => setActiveFilter(opt)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activeFilter === opt
                    ? "text-white"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {activeFilter === opt && (
                  <motion.div
                    layoutId="active-filter"
                    className="absolute inset-0 bg-[#2563EB] rounded-lg shadow-md shadow-blue-500/30"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{opt}</span>
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <StaggerContainer
            key={activeFilter}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            staggerDelay={0.1}
          >
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </StaggerContainer>
        </AnimatePresence>

        {/* GitHub CTA */}
        <FadeIn delay={0.2} className="text-center mt-12">
          <a
            href="https://github.com/Dalinalkuwatli1"
            target="_blank"
            rel="noopener noreferrer"
            id="projects-github-all"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-xl border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <GithubIcon className="w-4 h-4" />
            View All on GitHub
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </FadeIn>
      </div>
    </Section>
  );
}
