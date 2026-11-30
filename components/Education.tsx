"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, GraduationCap } from "lucide-react";
import { educationTimeline } from "@/data/education";
import { SectionHeader } from "./MotionPrimitives";

export function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="bg-white py-16 sm:py-22 dark:bg-[#060f1e]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="03"
          eyebrow="Academic Qualifications"
          title="Degrees & Education Ledger"
          description="Academic degrees preserved from Dr. K. Seetharaman's portfolio (M.Sc., M.S., Ph.D.). Details unavailable on the source site are clearly marked for verification."
        />

        {/* Open Chronological Stem Ledger (Zero Cards) */}
        <div className="relative border-t border-slate-200 dark:border-slate-800">
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {educationTimeline.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group grid grid-cols-1 gap-4 py-8 transition-colors md:grid-cols-12 md:items-start md:gap-8"
              >
                {/* Left Degree Display Column */}
                <div className="flex items-center gap-3.5 md:col-span-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0b1e3d]/20 bg-blue-50/70 text-[#0b1e3d] transition-colors group-hover:bg-[#0b1e3d] group-hover:text-white dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300 dark:group-hover:bg-sky-500 dark:group-hover:text-white">
                    <GraduationCap className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="font-serif-academic text-2xl font-bold text-[#0b1e3d] sm:text-3xl dark:text-sky-300">
                      {edu.degree}
                    </span>
                    <p className="font-mono-academic text-xs text-slate-500 dark:text-slate-400">
                      {edu.year}
                    </p>
                  </div>
                </div>

                {/* Center Qualification Title & Specialization */}
                <div className="md:col-span-6">
                  <h3 className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-white">
                    {edu.fullTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-[#1e40af] dark:text-sky-400">
                      Specialization:{" "}
                    </span>
                    {edu.specialization}
                  </p>
                  {edu.verifiedDetailsNote ? (
                    <p className="mt-2 inline-flex items-start gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                      <span>{edu.verifiedDetailsNote}</span>
                    </p>
                  ) : null}
                </div>

                {/* Right Institution Column */}
                <div className="md:col-span-3 md:text-right">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Awarding Institution
                  </span>
                  <span className="mt-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    {edu.institution}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
