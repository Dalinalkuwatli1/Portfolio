"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/animations";

const featuredTechs = [
  "Next.js",
  "React.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Prisma",
  "Express.js",
  "REST APIs",
  "Supabase",
  "Git",
  "GitHub",
  "Vercel",
  "Render",
];

export function FeaturedTechSection() {
  return (
    <Section id="featured-tech" className="py-12 border-y border-gray-100 dark:border-white/8 bg-white dark:bg-[#0a0a0a] overflow-hidden">
      <div className="relative flex flex-col items-center">
        <h3 className="text-xs font-bold tracking-widest text-gray-400 dark:text-gray-500 uppercase mb-8">
          Featured Technologies
        </h3>

        {/* Marquee Wrapper */}
        <div 
          className="flex w-full relative overflow-hidden"
          style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}
        >
          <motion.div
            className="flex gap-8 whitespace-nowrap min-w-full"
            animate={{ x: [0, -1035] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 20,
            }}
          >
            {[...featuredTechs, ...featuredTechs, ...featuredTechs].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="text-lg md:text-xl font-extrabold text-gray-300 dark:text-white/10 hover:text-gray-800 dark:hover:text-white/80 transition-colors duration-300 cursor-default"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
