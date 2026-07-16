"use client";

import { GraduationCap, Award, BookOpen } from "lucide-react";
import { Section, FadeIn, StaggerContainer, staggerItem } from "@/components/animations";
import { motion } from "framer-motion";

const education = [
  {
    id: "edu-university",
    institution: "Istanbul Gelisim University",
    degree: "Software Engineering",
    period: "2021 – Present",
    description:
      "Studying Software Engineering with a focus on web technologies, algorithms, data structures, and software development methodologies.",
    icon: GraduationCap,
    color: "#2563EB",
    bgColor: "bg-blue-50 dark:bg-blue-950/40",
    borderColor: "border-blue-200/60 dark:border-blue-800/40",
  },
];

const certificates = [
  {
    id: "cert-frontend",
    title: "Front-End Development",
    issuer: "Mister Bit",
    icon: Award,
    color: "#7c3aed",
    bgColor: "bg-violet-50 dark:bg-violet-950/40",
  },
  {
    id: "cert-icdl",
    title: "ICDL",
    issuer: "International Computer Driving Licence",
    icon: BookOpen,
    color: "#059669",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/40",
  },
  {
    id: "cert-maintenance",
    title: "Computer Maintenance",
    issuer: "Technical Certification",
    icon: Award,
    color: "#d97706",
    bgColor: "bg-amber-50 dark:bg-amber-950/40",
  },
];

export function EducationSection() {
  return (
    <Section
      id="education"
      className="py-24 sm:py-32 relative"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest text-[#2563EB] uppercase mb-4">
            Education & Certificates
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Academic Background
          </h2>
        </FadeIn>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Education - wider */}
          <div className="lg:col-span-3">
            <FadeIn delay={0.05}>
              <h3 className="text-xs font-semibold tracking-widest text-gray-400 dark:text-gray-600 uppercase mb-5">
                Education
              </h3>
            </FadeIn>
            <StaggerContainer>
              {education.map((edu) => (
                <motion.article
                  key={edu.id}
                  id={edu.id}
                  variants={staggerItem}
                  whileHover={{ scale: 1.02 }}
                  className="p-6 rounded-2xl bg-white dark:bg-white/3 border border-gray-100 dark:border-white/8 hover:border-blue-200/60 dark:hover:border-blue-800/40 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl ${edu.bgColor} flex items-center justify-center shrink-0`}>
                      <edu.icon className="w-6 h-6" style={{ color: edu.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
                        <div>
                          <h4 className="text-base font-bold text-gray-900 dark:text-white">
                            {edu.institution}
                          </h4>
                          <p className="text-sm font-medium" style={{ color: edu.color }}>
                            {edu.degree}
                          </p>
                        </div>
                        <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-white/8 shrink-0">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </StaggerContainer>
          </div>

          {/* Certificates */}
          <div className="lg:col-span-2">
            <FadeIn delay={0.1}>
              <h3 className="text-xs font-semibold tracking-widest text-gray-400 dark:text-gray-600 uppercase mb-5">
                Certificates
              </h3>
            </FadeIn>
            <StaggerContainer className="flex flex-col gap-3" staggerDelay={0.08}>
              {certificates.map((cert) => (
                <motion.div
                  key={cert.id}
                  id={cert.id}
                  variants={staggerItem}
                  whileHover={{ scale: 1.03, x: 4 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-white/3 border border-gray-100 dark:border-white/8 hover:border-gray-200 dark:hover:border-white/12 hover:shadow-md transition-all duration-300 group cursor-default"
                >
                  <div className={`w-10 h-10 rounded-xl ${cert.bgColor} flex items-center justify-center shrink-0`}>
                    <cert.icon className="w-5 h-5" style={{ color: cert.color }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                      {cert.title}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 truncate">
                      {cert.issuer}
                    </p>
                  </div>
                  <div
                    className="ml-auto w-1.5 h-8 rounded-full shrink-0"
                    style={{ background: cert.color }}
                    aria-hidden="true"
                  />
                </motion.div>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </Section>
  );
}
