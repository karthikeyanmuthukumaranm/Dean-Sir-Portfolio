"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Database, Eye, Film, ScanSearch } from "lucide-react";
import { useState } from "react";
import { profile, type ResearchDomain } from "@/data/profile";
import { FadeIn, SectionHeader } from "./MotionPrimitives";

const iconMap: Record<ResearchDomain["iconName"], typeof Eye> = {
  Eye,
  ScanSearch,
  Film,
  Database,
};

function DomainMotif({ id }: { id: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 120"
      className="pointer-events-none absolute right-0 top-0 h-28 w-44 text-[#1e40af] opacity-10 dark:text-sky-300 dark:opacity-15"
    >
      {id === "cv-ml" && (
        <g stroke="currentColor" fill="none" strokeWidth="1.5">
          <rect x="20" y="15" width="90" height="90" rx="8" />
          <path d="M20 45h90M20 75h90M50 15v90M80 15v90" />
          <circle cx="65" cy="60" r="18" className="fill-current/15" />
        </g>
      )}
      {id === "pattern-medical" && (
        <g stroke="currentColor" fill="none" strokeWidth="1.5">
          <circle cx="90" cy="60" r="42" />
          <circle cx="90" cy="60" r="26" strokeDasharray="4 4" />
          <path d="M35 60h110M90 10v100" />
        </g>
      )}
      {id === "image-video-mining" && (
        <g stroke="currentColor" fill="none" strokeWidth="1.5">
          <rect x="18" y="25" width="60" height="45" rx="6" />
          <rect x="48" y="40" width="60" height="45" rx="6" />
          <rect x="78" y="55" width="60" height="45" rx="6" />
        </g>
      )}
      {id === "big-data-ai" && (
        <g stroke="currentColor" fill="none" strokeWidth="1.5">
          <ellipse cx="90" cy="28" rx="45" ry="14" />
          <path d="M45 28v60c0 8 20 14 45 14s45-6 45-14V28" />
          <path d="M45 58c0 8 20 14 45 14s45-6 45-14" />
        </g>
      )}
    </svg>
  );
}

export function Research() {
  const [activeId, setActiveId] = useState<string>(profile.researchDomains[0].id);
  const prefersReducedMotion = useReducedMotion();
  const activeDomain =
    profile.researchDomains.find((d) => d.id === activeId) ?? profile.researchDomains[0];
  const ActiveIcon = iconMap[activeDomain.iconName];

  return (
    <section
      id="research"
      className="bg-section-tint border-y border-slate-200/80 py-16 sm:py-22 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="02"
          eyebrow="Research Interests"
          title="Core Research Domains"
          description="Interactive domain explorer uniting stochastic random field theory with computer vision, deep learning, and medical imaging."
        />

        {/* Open Two-Column Index-to-Stage Split (No Nested Card Boxes) */}
        <FadeIn className="grid grid-cols-1 border-y border-slate-200/90 lg:grid-cols-12 dark:border-slate-800">
          {/* Left 5 Columns: Hairline-Separated Typographic Domain Index */}
          <div className="divide-y divide-slate-200/90 lg:col-span-5 dark:divide-slate-800">
            {profile.researchDomains.map((domain, index) => {
              const Icon = iconMap[domain.iconName];
              const isSelected = domain.id === activeId;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setActiveId(domain.id)}
                  className={`group relative flex w-full items-center justify-between gap-4 py-6 pr-5 text-left transition-colors ${
                    isSelected
                      ? "pl-5 text-[#0b1e3d] dark:text-white"
                      : "pl-3 text-slate-600 hover:pl-4 hover:text-[#0b1e3d] dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="research-active-rail"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute bottom-2 left-0 top-2 w-1 rounded-full bg-[#0b1e3d] dark:bg-sky-400"
                    />
                  )}

                  <div className="flex items-start gap-4">
                    <span
                      className={`mt-1 font-mono-academic text-xs font-bold ${
                        isSelected
                          ? "text-[#1e40af] dark:text-sky-400"
                          : "text-slate-400 group-hover:text-[#1e40af]"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        <Icon className="h-3.5 w-3.5" />
                        {domain.articleBadge}
                      </span>
                      <h3
                        className={`mt-1 font-serif-academic text-lg font-bold leading-snug sm:text-xl ${
                          isSelected
                            ? "text-[#0b1e3d] dark:text-sky-200"
                            : "text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {domain.title}
                      </h3>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected
                        ? "translate-x-1 text-[#1e40af] dark:text-sky-400"
                        : "text-slate-400 opacity-50 group-hover:translate-x-0.5 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right 7 Columns: Open Stage Canvas Separated by Vertical Hairline */}
          <div className="border-t border-slate-200/90 py-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-12 lg:py-8 dark:border-slate-800">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-full flex-col justify-between text-[#0b1e3d] dark:text-white"
              >
                <DomainMotif id={activeDomain.id} />

                <div className="relative">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#1e40af] dark:text-sky-400">
                      <ActiveIcon className="h-4 w-4" />
                      <span>Research Specialization</span>
                    </span>
                    <span className="text-slate-300 dark:text-slate-700">/</span>
                    <span className="font-mono-academic text-xs font-bold text-[#0b1e3d] dark:text-sky-200">
                      {activeDomain.articleBadge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif-academic text-2xl font-bold sm:text-4xl">
                    {activeDomain.title}
                  </h3>

                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeDomain.description}
                  </p>

                  <div className="mt-8">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                      Key Investigation Topics
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeDomain.topics.map((topic, i) => (
                        <motion.span
                          key={topic}
                          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.22, delay: i * 0.03 }}
                          className="rounded-full border border-slate-300/90 bg-white/80 px-3.5 py-1 text-xs font-semibold text-[#0b1e3d] dark:border-slate-700 dark:bg-slate-900/60 dark:text-sky-200"
                        >
                          {topic}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      Key Venues:{" "}
                    </span>
                    {activeDomain.venues.join(" · ")}
                  </p>
                  <a
                    href="#publications"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1e40af] underline-offset-4 hover:underline dark:text-sky-400"
                  >
                    <span>Explore Publications</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
