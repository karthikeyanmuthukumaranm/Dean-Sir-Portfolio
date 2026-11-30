"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  FileDown,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { useRef, useState } from "react";
import { profile } from "@/data/profile";
import { FadeIn, SectionHeader } from "./MotionPrimitives";

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedUni, setSelectedUni] = useState<string>(profile.careerAppointments[0].id);
  const expRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: expRef,
    offset: ["start end", "end start"],
  });
  const scrollShift = useTransform(scrollYProgress, [0, 1], [-36, 36]);

  const activeAppointment =
    profile.careerAppointments.find((c) => c.id === selectedUni) ??
    profile.careerAppointments[0];

  return (
    <section id="about" className="bg-white py-16 sm:py-22 dark:bg-[#060f1e]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="01"
          eyebrow="Academic Profile"
          title="Biography & Leadership"
          description="Professor & Dean (Ranking & Accreditation) at Takshashila University and former Professor of Computer & Information Science at Annamalai University."
        />

        {/* Editorial Split Layout: Open Monograph Prose + Right Book Pedestal */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 8 Columns: Open Prose + Underline Appointment Switcher + Hairline Metrics Strip */}
          <div className="space-y-10 lg:col-span-8">
            <FadeIn className="border-l-2 border-[#0b1e3d]/25 pl-5 sm:pl-7 dark:border-sky-500/40">
              <div className="space-y-4 text-[15.5px] leading-[1.82] text-slate-700 dark:text-slate-300">
                {profile.aboutParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif-academic first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-[#0b1e3d] dark:first-letter:text-sky-300"
                        : ""
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
            </FadeIn>

            {/* Open Architectural University Appointments Switcher */}
            <FadeIn>
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-0 dark:border-slate-800">
                <span className="pb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#1e40af] dark:text-sky-400">
                  University Appointments
                </span>
                <div className="flex flex-wrap gap-6" role="tablist" aria-label="University Appointments">
                  {profile.careerAppointments.map((app) => {
                    const active = app.id === selectedUni;
                    return (
                      <button
                        key={app.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedUni(app.id)}
                        className={`relative pb-3 text-xs font-bold tracking-wide transition-colors sm:text-sm ${
                          active
                            ? "text-[#0b1e3d] dark:text-white"
                            : "text-slate-500 hover:text-[#0b1e3d] dark:text-slate-400 dark:hover:text-slate-200"
                        }`}
                      >
                        {app.institution}
                        {active && (
                          <motion.span
                            layoutId="about-uni-underline"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-x-0 -bottom-px h-0.5 bg-[#0b1e3d] dark:bg-sky-400"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAppointment.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                          activeAppointment.status === "Current"
                            ? "border border-amber-300/80 bg-amber-50 text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/60 dark:text-amber-300"
                            : "bg-blue-50 text-[#1e3a8a] dark:bg-sky-950/60 dark:text-sky-300"
                        }`}
                      >
                        <Building2 className="h-3 w-3" />
                        {activeAppointment.status} Appointment
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono-academic text-xs text-slate-500 dark:text-slate-400">
                        <Calendar className="h-3.5 w-3.5" />
                        {activeAppointment.period}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif-academic text-xl font-bold text-[#0b1e3d] sm:text-2xl dark:text-white">
                      {activeAppointment.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#1e40af] dark:text-sky-400">
                      {activeAppointment.unit}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5" />
                      {activeAppointment.location}
                    </p>

                    <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700 sm:grid-cols-2 dark:border-slate-800/80 dark:text-slate-300">
                      {activeAppointment.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1e40af] dark:text-sky-400" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </FadeIn>

          </div>

          {/* Right 4 Columns: Architectural Side Column (Vertical Hairline Divider) */}
          <div className="space-y-10 border-t border-slate-200 pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 dark:border-slate-800">
            <FadeIn delay={0.1}>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1e40af] dark:text-sky-400">
                Featured Research Monograph
              </p>

              <motion.div
                whileHover={prefersReducedMotion ? undefined : { rotateY: -6, rotateX: 3, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="mt-5 flex justify-start"
                style={{ perspective: 900 }}
              >
                <img
                  src={profile.bookCoverImage}
                  alt="Image Processing: Stochastic Model Based Approach"
                  className="h-60 w-auto rounded-lg border border-slate-300 shadow-2xl shadow-[#0b1e3d]/20 dark:border-slate-700"
                />
              </motion.div>

              <h3 className="mt-5 font-serif-academic text-xl font-bold leading-snug text-[#0b1e3d] dark:text-white">
                Image Processing: Stochastic Model Based Approach
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                LAMBERT Academic Publishing, Saarbrucken, Germany · 2014
              </p>
              <p className="mt-1 font-mono-academic text-xs text-slate-500 dark:text-slate-400">
                ISBN: 978-3-659-53215-3
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={profile.bookPreviewPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0b1e3d] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#173568] dark:bg-sky-600 dark:hover:bg-sky-500"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Read Book Excerpt (PDF)</span>
                </a>
                <a
                  href="#publications"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1e40af] underline-offset-4 hover:underline dark:text-sky-400"
                >
                  <span>Browse Books &amp; Chapters</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.16} className="border-t border-slate-200 pt-7 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0b1e3d] dark:text-sky-300">
                <ShieldCheck className="h-4 w-4 text-[#1e40af] dark:text-sky-400" />
                <span>Verified Distinctions</span>
              </div>
              <ul className="mt-4 divide-y divide-slate-200/80 text-xs leading-relaxed text-slate-600 sm:text-sm dark:divide-slate-800 dark:text-slate-300">
                <li className="py-2.5">
                  Dean (R &amp; A) &amp; Academic Council Member, Takshashila University
                </li>
                <li className="py-2.5">
                  Former Professor &amp; BoS Chair, Annamalai University
                </li>
                <li className="py-2.5">Fellow – IETE (F503942) &amp; Life Member, ISTE</li>
                <li className="py-2.5">Best Reviewer (5 Elsevier Journals)</li>
                <li className="py-2.5">UK Faculty Exchange &amp; MoU (Ulster University, 2022)</li>
              </ul>
            </FadeIn>
          </div>
        </div>

        {/* Full-Width Horizontal Scroll Animated Experience Stream */}
        <div ref={expRef} className="mt-14 border-t border-slate-200 pt-10 dark:border-slate-800">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 overflow-hidden">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1e40af] dark:text-sky-400">
              Experience &amp; Service Timeline
            </span>
            <motion.div
              style={prefersReducedMotion ? undefined : { x: scrollShift }}
              className="hidden items-center gap-2 font-mono-academic text-[11px] font-semibold tracking-wider text-slate-400 sm:flex dark:text-slate-500"
            >
              <span>1992</span>
              <span className="h-px w-10 bg-slate-300 dark:bg-slate-700" />
              <span>Annamalai University</span>
              <span className="h-px w-10 bg-slate-300 dark:bg-slate-700" />
              <span className="text-[#0b1e3d] dark:text-sky-300">Takshashila University · Present</span>
            </motion.div>
          </div>

          <div className="experience-marquee-wrapper relative overflow-hidden border-y border-slate-200 py-5 dark:border-slate-800">
            {/* Soft Edge Fade Gradients */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-16 dark:from-[#060f1e]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-16 dark:from-[#060f1e]"
            />

            <div className="experience-marquee-track">
              {[...profile.experienceMetrics, ...profile.experienceMetrics].map((metric, idx) => (
                <div
                  key={`${metric.label}-${idx}`}
                  aria-hidden={idx >= profile.experienceMetrics.length ? true : undefined}
                  className="group flex min-w-[235px] shrink-0 flex-col justify-between border-r border-slate-200 px-6 py-2 transition-colors hover:bg-blue-50/40 sm:min-w-[270px] sm:px-8 dark:border-slate-800 dark:hover:bg-[#0b1a33]/60"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1e40af] dark:text-sky-400">
                      {metric.label}
                    </span>
                    <span className="font-mono-academic text-[10px] text-slate-400">
                      0{(idx % profile.experienceMetrics.length) + 1}
                    </span>
                  </div>
                  <p className="mt-2 font-serif-academic text-2xl font-bold text-[#0b1e3d] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl dark:text-white">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
