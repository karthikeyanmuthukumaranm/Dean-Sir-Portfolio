"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, BadgeCheck, FlaskConical, Landmark, ScrollText, Sparkles } from "lucide-react";
import { useState } from "react";
import { achievements, patents, type AchievementItem } from "@/data/achievements";
import { FadeIn, InteractiveTiltCard, SectionHeader } from "./MotionPrimitives";

const categoryMeta: Record<
  AchievementItem["category"],
  { label: string; icon: typeof Award; textClass: string }
> = {
  Award: {
    label: "Awards",
    icon: Award,
    textClass: "text-amber-700 dark:text-amber-300",
  },
  Recognition: {
    label: "Recognitions",
    icon: BadgeCheck,
    textClass: "text-[#1e40af] dark:text-sky-300",
  },
  Research: {
    label: "Research Achievements",
    icon: FlaskConical,
    textClass: "text-indigo-700 dark:text-indigo-300",
  },
  Professional: {
    label: "Professional Accomplishments",
    icon: Sparkles,
    textClass: "text-[#0b1e3d] dark:text-sky-200",
  },
};

export function Achievements() {
  const [filter, setFilter] = useState<"All" | AchievementItem["category"]>("All");
  const prefersReducedMotion = useReducedMotion();

  const filtered =
    filter === "All" ? achievements : achievements.filter((a) => a.category === filter);

  return (
    <section
      id="achievements"
      className="bg-section-tint border-y border-slate-200/80 py-16 sm:py-22 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="06"
          eyebrow="Patents & Distinctions"
          title="Patents, Awards & Achievements"
          description="Granted intellectual property, international conference awards, Elsevier reviewer recognitions, and scholarly milestones."
        />

        {/* Centerpiece Patent Plaque (Focal Interactive Feature) */}
        <FadeIn className="mb-14">
          {patents.map((patent) => (
            <InteractiveTiltCard
              key={patent.id}
              maxTilt={3}
              className="relative overflow-hidden rounded-2xl border border-amber-400/40 bg-gradient-to-br from-[#0b1e3d] via-[#102952] to-[#08152b] p-6 text-white shadow-xl shadow-[#0b1e3d]/15 sm:p-9"
            >
              <div
                aria-hidden="true"
                className="animate-shimmer-soft pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-amber-400/10 blur-3xl"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                  <ScrollText className="h-4 w-4" />
                  <span>Granted Indian Patent · {patent.status}</span>
                </span>
                <span className="font-mono-academic text-xs text-sky-200">
                  Date Granted: {patent.dateGranted}
                </span>
              </div>

              <h3 className="relative mt-5 font-serif-academic text-2xl font-bold sm:text-3xl">
                {patent.title}
              </h3>

              <div className="relative mt-7 grid grid-cols-1 divide-y divide-white/15 border-t border-white/15 pt-5 text-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="py-2 sm:pr-6 sm:py-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-blue-200/80">
                    Application Number
                  </span>
                  <span className="mt-1 block font-mono-academic text-base font-bold text-white">
                    {patent.applicationNumber}
                  </span>
                </div>
                <div className="py-2 sm:px-6 sm:py-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-blue-200/80">
                    Grant Number
                  </span>
                  <span className="mt-1 block font-mono-academic text-base font-bold text-amber-300">
                    {patent.grantNumber}
                  </span>
                </div>
                <div className="py-2 sm:pl-6 sm:py-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-blue-200/80">
                    Patentee
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-base font-bold text-white">
                    <Landmark className="h-4 w-4 text-sky-300" />
                    {patent.patentee}
                  </span>
                </div>
              </div>
            </InteractiveTiltCard>
          ))}
        </FadeIn>

        {/* Underline Filter Bar */}
        <div className="mb-2 border-b border-slate-200 dark:border-slate-800">
          <div className="-mb-px flex flex-wrap gap-6">
            {(["All", "Award", "Recognition", "Research", "Professional"] as const).map((tab) => {
              const active = filter === tab;
              const label = tab === "All" ? "All Distinctions" : categoryMeta[tab].label;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`relative pb-3 text-xs font-bold tracking-wide transition-colors sm:text-sm ${
                    active
                      ? "text-[#0b1e3d] dark:text-white"
                      : "text-slate-500 hover:text-[#0b1e3d] dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <span>{label}</span>
                  {active && (
                    <motion.span
                      layoutId="ach-filter-underline"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0b1e3d] dark:bg-sky-400"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Chronological Honours Register Rows (Zero Cards) */}
        <motion.div
          layout
          className="divide-y divide-slate-200/90 border-b border-slate-200/90 dark:divide-slate-800 dark:border-slate-800"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const meta = categoryMeta[item.category];
              const Icon = meta.icon;
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="-mx-3 grid grid-cols-1 gap-3 rounded-xl px-3 py-5 transition-colors hover:bg-white/75 md:grid-cols-12 md:items-baseline md:gap-6 sm:-mx-4 sm:px-4 dark:hover:bg-[#0b1a33]/65"
                >
                  <div className="flex items-center gap-3 md:col-span-3">
                    <span className="font-mono-academic text-xs font-bold text-slate-400">
                      {item.year}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${meta.textClass}`}>
                      <Icon className="h-3.5 w-3.5" />
                      <span>{meta.label}</span>
                    </span>
                  </div>

                  <div className="md:col-span-5">
                    <h4 className="font-serif-academic text-lg font-bold text-[#0b1e3d] dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs font-semibold text-[#1e40af] dark:text-sky-400">
                      {item.organization}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 md:col-span-4 dark:text-slate-300">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
