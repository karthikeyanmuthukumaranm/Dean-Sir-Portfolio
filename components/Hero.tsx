"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/profile";
import {
  AnimatedCounter,
  InteractiveTiltCard,
  StochasticLatticeBg,
} from "./MotionPrimitives";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const metrics = [
    { value: 115, suffix: "+", label: "Articles Published" },
    { value: 30, suffix: "+", label: "Years Research" },
    { value: 25, suffix: "+", label: "Years Teaching" },
    { value: 16, suffix: "", label: "Ph.D. (12 Aw. + 4 Enr.)" },
    { value: 10, suffix: "", label: "M.Phil. Awarded" },
    { value: 1, suffix: "", label: "Granted Patent" },
  ];

  return (
    <section
      id="home"
      className="bg-hero-academic relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800"
    >
      <StochasticLatticeBg />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-18 lg:px-8 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Introduction Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 lg:col-span-7"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#0b1e3d] shadow-xs backdrop-blur-xs dark:border-sky-800/80 dark:bg-slate-900/85 dark:text-sky-300"
            >
              <GraduationCap className="h-3.5 w-3.5 text-[#1e3a8a] dark:text-sky-400" />
              <span>{profile.credentials}</span>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <span className="text-[#1e3a8a] dark:text-sky-400">
                Academic Council Member, TU
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="mt-4 font-serif-academic text-4xl font-bold tracking-tight text-[#0b1e3d] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-white"
            >
              {profile.name}
            </motion.h1>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-3 space-y-2"
            >
              <p className="text-lg font-bold text-[#1e3a8a] sm:text-xl dark:text-sky-300">
                {profile.designation}
              </p>

              {/* Current + Former Dual Institution Ribbon */}
              <div className="flex flex-col gap-1.5 text-sm text-slate-700 dark:text-slate-200">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-medium">
                  <Building2 className="h-4 w-4 shrink-0 text-[#1e3a8a] dark:text-sky-400" />
                  <span>{profile.department}</span>
                  <span className="text-slate-400" aria-hidden="true">·</span>
                  <span className="font-bold text-[#0b1e3d] dark:text-white">
                    {profile.university}
                  </span>
                  <span className="rounded-md border border-amber-300/70 bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/60 dark:text-amber-300">
                    Current
                  </span>
                </p>
                <p className="flex items-center gap-2 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1e3a8a] dark:text-sky-400" />
                  <span>Ongur, Tindivanam, Tamil Nadu · {profile.previousAffiliation}</span>
                </p>
              </div>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-300"
            >
              {profile.shortIntro}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.01 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href="#publications"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0b1e3d] to-[#1e3a8a] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#0b1e3d]/20 transition-shadow hover:shadow-lg dark:from-sky-600 dark:to-blue-600"
              >
                <BookOpen className="h-4 w-4" />
                <span>View Publications</span>
                <ArrowRight className="h-4 w-4" />
              </motion.a>

              <motion.a
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href="/documents/Dr-K-Seetharaman-Academic-CV.pdf"
                download="Dr-K-Seetharaman-Academic-CV.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-[#0b1e3d]/25 bg-white px-5 py-3 text-sm font-semibold text-[#0b1e3d] shadow-xs transition-colors hover:border-[#0b1e3d]/60 hover:bg-blue-50/50 dark:border-slate-700 dark:bg-[#0b1a33] dark:text-white dark:hover:border-sky-400"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </motion.a>

              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/85 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <FileText className="h-4 w-4" />
                <span>Printable CV</span>
              </Link>

              <motion.a
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </motion.a>
            </motion.div>

            {/* Verified Academic Profile Links */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="mt-8 border-t border-slate-200/80 pt-5 dark:border-slate-800"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                Verified Academic &amp; Institutional Profiles
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {profile.socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0b1e3d] transition-all hover:-translate-y-0.5 hover:border-[#1e3a8a]/40 hover:text-[#1e3a8a] hover:shadow-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                ))}
                <span
                  title="ORCID was not listed on kseetharaman.in"
                  className="inline-flex items-center rounded-lg border border-dashed border-slate-300 px-2.5 py-1.5 text-[11px] text-slate-500 dark:border-slate-700 dark:text-slate-400"
                >
                  ORCID: Pending verification
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right 3D Interactive Portrait Frame */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[375px] sm:max-w-[405px]">
              {!prefersReducedMotion && (
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 360 360"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] opacity-45 dark:opacity-30"
                >
                  <circle
                    cx="180"
                    cy="180"
                    r="170"
                    fill="none"
                    stroke="#1e3a8a"
                    strokeWidth="1"
                    strokeDasharray="6 10"
                  />
                </motion.svg>
              )}

              <div
                aria-hidden="true"
                className="absolute -inset-2 rotate-3 rounded-3xl bg-gradient-to-br from-[#0b1e3d]/18 via-blue-200/70 to-sky-100/80 dark:from-sky-500/20 dark:via-blue-900/35 dark:to-slate-900"
              />

              <InteractiveTiltCard
                maxTilt={5}
                className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-2xl shadow-[#0b1e3d]/15 dark:border-slate-700 dark:bg-[#0b1a33]"
              >
                <div className="overflow-hidden rounded-xl bg-gradient-to-b from-blue-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
                  <img
                    src={profile.portraitImage}
                    alt="Dr. K. Seetharaman, Professor and Dean at Takshashila University"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xl bg-[#0b1e3d] px-4 py-3 text-white dark:bg-[#071225]">
                  <div>
                    <p className="font-serif-academic text-sm font-bold">{profile.name}</p>
                    <p className="text-[11px] text-blue-200">
                      Dean (R &amp; A) · Takshashila University
                    </p>
                  </div>
                  <span className="rounded-md bg-white/12 px-2 py-1 font-mono-academic text-[10px] font-semibold text-amber-300">
                    TU · AU
                  </span>
                </div>
              </InteractiveTiltCard>

              <div className="relative z-10 mt-4 hidden justify-center sm:flex">
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white/95 px-4 py-2 shadow-md backdrop-blur-xs dark:border-sky-800 dark:bg-[#0e2142]/95"
                >
                  <Award className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <p className="text-[11px] font-bold text-[#0b1e3d] dark:text-white">
                    Fellow – IETE · Elsevier Best Reviewer
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Architectural Hairline KPI Ledger */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="mt-14 grid grid-cols-2 gap-y-4 border-y border-slate-200/90 py-5 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-slate-200/90 dark:border-slate-800 dark:lg:divide-slate-800"
        >
          {metrics.map((m) => (
            <div key={m.label} className="px-3 first:pl-0 sm:px-5 lg:py-1">
              <p className="font-serif-academic text-2xl font-bold text-[#0b1e3d] sm:text-3xl dark:text-sky-300">
                <AnimatedCounter to={m.value} suffix={m.suffix} />
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {m.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
