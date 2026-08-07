"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowRight, X, Layers, AlertCircle, CheckCircle2, Cpu } from "lucide-react";
import { Section, FadeIn, StaggerContainer, staggerItem } from "@/components/animations";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

const projects = [
  {
    id: "project-taskflow-dashboard",
    title: "SaaS Admin Dashboard",
    category: "Dashboard",
    subtitle: "Admin Dashboard & Analytics",
    image: "/images/project_taskflow_dashboard.png",
    description:
      "Modern SaaS dashboard featuring analytics, charts, user management, authentication-ready architecture, responsive tables, dark mode, and scalable UI components.",
    techs: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://d-saa-s-admin-dashboard-dlhl.vercel.app",
    githubUrl: "https://github.com/Dalinalkuwatli1",
    featured: true,
    gradient: "from-indigo-500/20 to-blue-500/10",
    accentColor: "#4f46e5",
    tag: "Frontend",
    caseStudy: {
      overview: "A professional, production-grade enterprise SaaS admin dashboard featuring sophisticated UI components, comprehensive data visualization, and advanced interactive features.",
      problem: "Enterprise dashboards often struggle with complex state management, unintuitive navigation for deep hierarchical data, and inconsistent theme rendering.",
      solution: "Integrated a Command Palette for quick actions, global breadcrumbs for contextual navigation, and ensured high-performance standards through comprehensive loading skeletons.",
      challenges: "Implementing a persistent theme, handling complex interactive filtering and export capabilities for Activity Logs while keeping the UI responsive.",
    }
  },
  {
    id: "project-dalin-store",
    title: "Dalin Store",
    category: "E-commerce",
    subtitle: "Fashion E-commerce Platform",
    image: "/images/project_dalin_store.png",
    description:
      "Modern fashion e-commerce platform featuring product catalogs, category filtering, product details, shopping cart, responsive layouts, and a premium shopping experience.",
    techs: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://dalin1-store.vercel.app",
    githubUrl: "https://github.com/Dalinalkuwatli1",
    featured: true,
    gradient: "from-amber-500/20 to-orange-500/10",
    accentColor: "#d97706",
    tag: "Frontend",
    caseStudy: {
      overview: "A premium, editorial-grade e-commerce platform for fashion, focusing on a clean, clutter-free shopping experience with high-end luxury branding.",
      problem: "Many fashion platforms suffer from cluttered UIs, inconsistent imagery, and poor hierarchical structure, leading to a suboptimal shopping experience.",
      solution: "Streamlined the UI by removing unnecessary sections, refined the product catalog, and implemented a structural consistency for a professional, editorial look.",
      challenges: "Maintaining a luxury aesthetic while ensuring fast loading times for high-quality product images and maintaining responsive design across all devices.",
    }
  },
  {
    id: "project-dreamhomes",
    title: "DreamHomes",
    category: "Real Estate",
    subtitle: "Real Estate Platform",
    image: "/images/project_dreamhomes.png",
    description:
      "Modern real estate platform with authentication, favorites, filtering, responsive UI and REST API integration. Built for a seamless property discovery experience.",
    techs: ["React.js", "Next.js", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://dream-homes-hazel.vercel.app",
    githubUrl: "https://github.com/Dalinalkuwatli1",
    featured: true,
    gradient: "from-blue-500/20 to-cyan-500/10",
    accentColor: "#2563EB",
    tag: "Full-Stack",
    caseStudy: {
      overview: "DreamHomes is a high-performance real estate discovery application that simplifies search, filtering, and saving homes. Designed to offer a premium, glassmorphic layout optimized for fast content loads.",
      problem: "Traditional real estate platforms suffer from slow dynamic content switching, confusing filters, and laggy interactive state transitions, creating friction for users searching for properties.",
      solution: "Implemented client-side caching, optimized Next.js route prefetching, and engineered state-synchronized dynamic filter controls for zero-latency content filtering.",
      challenges: "Handling real-time synchronization between regional search queries, filters, and user favorite lists without causing unnecessary component re-renders.",
    }
  },
  {
    id: "project-car-rental",
    title: "Car Rental Platform",
    category: "E-commerce",
    subtitle: "Vehicle Booking App",
    image: "/images/project_car_rental.png",
    description:
      "Responsive car rental website with dynamic listings, search functionality, and a premium user interface designed for maximum conversion.",
    techs: ["Next.js", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://car-7its.vercel.app",
    githubUrl: "https://github.com/Dalinalkuwatli1",
    featured: true,
    gradient: "from-violet-500/20 to-purple-500/10",
    accentColor: "#7c3aed",
    tag: "Frontend",
    caseStudy: {
      overview: "A sleek car renting portal featuring high-quality automotive graphics, detailed category filters, dynamic pricing calculators, and responsive layout structures.",
      problem: "Automotive rental apps often overload users with tabular details, lacking visual cues or a clear hierarchy to guide them towards bookings.",
      solution: "Crafted a visually immersive service grid, built an intuitive inline booking calculator, and streamlined the layout to drive conversions.",
      challenges: "Developing fluid animations for image carousels and pricing switchers that maintain 60 FPS on lower-end mobile devices.",
    }
  },
  {
    id: "project-lux-dental",
    title: "Lux Dental",
    category: "Healthcare",
    subtitle: "Dental Clinic Website",
    image: "/images/project_lux_dental.png",
    description:
      "Professional dental clinic website focused on responsive layouts, modern UI, and exceptional user experience for healthcare digital presence.",
    techs: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://lux-dental-website.vercel.app",
    githubUrl: "https://github.com/Dalinalkuwatli1",
    featured: false,
    gradient: "from-emerald-500/20 to-teal-500/10",
    accentColor: "#059669",
    tag: "TypeScript",
    caseStudy: {
      overview: "A clean, trustworthy digital platform for a premium dental clinic. Includes online booking requests, doctor directories, and interactive treatment overviews.",
      problem: "Healthcare sites are often cluttered, hard to navigate on mobile, and fail to establish trust with prospective patients.",
      solution: "Applied a clean minimalist grid with calming brand colors, responsive booking forms, and simple, interactive FAQ modules.",
      challenges: "Ensuring high accessibility compliance (WCAG AA standards) across light backgrounds and forms.",
    }
  },
  {
    id: "project-dashboard",
    title: "Analytics Dashboard",
    category: "Dashboard",
    subtitle: "Admin Panel & Analytics",
    image: "/images/project_dashboard.png",
    description:
      "Full-featured admin dashboard with data visualization, user management, dynamic charts, and a responsive dark-mode interface built for real-world SaaS use cases.",
    techs: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://github.com/Dalinalkuwatli1",
    githubUrl: "https://github.com/Dalinalkuwatli1",
    featured: false,
    gradient: "from-orange-500/20 to-rose-500/10",
    accentColor: "#f97316",
    tag: "Dashboard",
    caseStudy: {
      overview: "A premium admin control center supporting charts, mock transaction lists, real-time widgets, and granular user roles management.",
      problem: "Complex dashboards quickly turn unreadable, slow down when rendering hundreds of active data nodes, and break on tablet screens.",
      solution: "Built a responsive grid, optimized heavy chart computations using React.memo/useMemo, and implemented standard mobile Drawer navigations.",
      challenges: "Integrating canvas-based charting libraries with the Tailwind color variables in a light/dark system switch.",
    }
  },
];

const filterOptions = ["All", "Real Estate", "E-commerce", "Healthcare", "Dashboard"];

interface ProjectCardProps {
  project: (typeof projects)[0];
  onOpenCaseStudy: (project: (typeof projects)[0]) => void;
}

function ProjectCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  return (
    <motion.article
      variants={staggerItem}
      id={project.id}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="group relative flex flex-col rounded-2xl bg-white dark:bg-[#141414] border border-gray-100 dark:border-white/8 overflow-visible hover:border-gray-200 dark:hover:border-white/16 transition-all duration-300"
      style={{ boxShadow: "0 4px 24px 0 rgba(0,0,0,0.07)" }}
    >
      {/* Browser Mockup — overlaps top of card */}
      <div
        className="relative mx-4 -mt-5 z-10 rounded-xl overflow-hidden transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        style={{
          boxShadow: "0 8px 40px 0 rgba(0,0,0,0.28), 0 1px 3px 0 rgba(0,0,0,0.12)",
        }}
      >
        {/* Browser chrome bar */}
        <div className="flex items-center gap-1.5 px-3 h-8 bg-[#1e1e1e] border-b border-white/8 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <div className="ml-3 flex-1 h-4 rounded bg-white/10 flex items-center px-2">
            <span className="text-[9px] text-white/40 truncate">{project.liveUrl.replace("https://", "")}</span>
          </div>
        </div>
        {/* Screenshot */}
        <div className="overflow-hidden bg-[#111]" style={{ height: "200px" }}>
          <img
            src={project.image}
            alt={`${project.title} Preview`}
            className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
            style={{ objectFit: "cover", objectPosition: "top" }}
          />
        </div>
      </div>

      {/* Card body — 40% */}
      <div className="flex flex-col flex-1 px-5 pt-5 pb-5">
        {/* Tag + Links */}
        <div className="flex items-center justify-between mb-2.5">
          <span
            className="inline-block px-2.5 py-0.5 text-[10px] font-semibold rounded-full tracking-wide"
            style={{ background: `${project.accentColor}18`, color: project.accentColor }}
          >
            {project.tag}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub for ${project.title}`}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-900 dark:hover:text-white bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo for ${project.title}`}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-900 dark:hover:text-white bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <h3 className="text-base font-bold text-gray-900 dark:text-white mb-0.5 leading-snug">
          {project.title}
        </h3>
        <p className="text-[11px] text-gray-400 mb-2">{project.subtitle}</p>

        <p
          className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-3"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techs.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-[10px] font-medium rounded bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/8"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/8 flex items-center justify-between">
          <button
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors group/btn"
          >
            Case Study
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <Section id="projects" className="py-24 sm:py-32 relative">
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-7"
            staggerDelay={0.08}
          >
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={(p) => setSelectedProject(p)}
              />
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

      {/* Case Study Detailed Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
            role="dialog"
            aria-modal="true"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0c0c0c] border border-gray-100 dark:border-white/10 shadow-2xl z-10 flex flex-col"
            >
              {/* Header with image */}
              <div className="relative aspect-[21/9] w-full overflow-hidden bg-gray-100 dark:bg-zinc-900 border-b border-gray-100 dark:border-white/6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                
                {/* Close button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
                  aria-label="Close Case Study"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs font-semibold uppercase tracking-widest text-blue-400 mb-2 inline-block">
                    {selectedProject.tag}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold">{selectedProject.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-300 mt-1">{selectedProject.subtitle}</p>
                </div>
              </div>

              {/* Case study contents */}
              <div className="p-6 sm:p-8 space-y-6">
                {/* Overview */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-gray-400 dark:text-gray-600 uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    Overview & Scope
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {selectedProject.caseStudy.overview}
                  </p>
                </div>

                {/* Problem & Solution */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-red-500 uppercase tracking-wider flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      The Problem
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {selectedProject.caseStudy.problem}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-green-500 uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      The Solution
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {selectedProject.caseStudy.solution}
                    </p>
                  </div>
                </div>

                {/* Engineering Challenges */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-blue-500 uppercase tracking-wider flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5" />
                    Engineering Challenges
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {selectedProject.caseStudy.challenges}
                  </p>
                </div>

                {/* Tech Stack used */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-gray-400 dark:text-gray-600 uppercase tracking-wider">
                    Technologies Employed
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techs.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium rounded-lg bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-white/8"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex items-center gap-3 pt-6 border-t border-gray-100 dark:border-white/6">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2563EB] text-white text-xs font-semibold rounded-xl hover:bg-[#1d4ed8] transition-all shadow-md shadow-blue-500/20"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-white/10 transition-all border border-gray-200 dark:border-white/8"
                  >
                    <GithubIcon className="w-4 h-4" />
                    Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
}
