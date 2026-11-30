"use client";

import { Building2, Calendar, CheckCircle2, IndianRupee, UserCheck } from "lucide-react";
import { projects } from "@/data/projects";
import { FadeIn } from "./MotionPrimitives";

export function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-gradient-to-br from-[#071429] via-[#0b1e3d] to-[#112a54] py-20 text-white sm:py-24"
    >
      {/* Subtle Background Lattice Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Dark-Band Architectural Section Header */}
        <FadeIn className="mb-12 border-b border-white/15 pb-8">
          <div className="flex items-center gap-3">
            <span className="font-mono-academic text-xs font-bold tracking-[0.2em] text-amber-300">
              05
            </span>
            <span className="h-px w-8 bg-white/30" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
              Sponsored Research
            </span>
          </div>
          <h2 className="mt-3 font-serif-academic text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Research &amp; Development Projects
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-blue-100/80">
            Major sponsored R&amp;D project led as Principal Investigator in stochastic
            multi-spectral remote-sensing image retrieval.
          </p>
        </FadeIn>

        {/* Full-Width Open Case Study Split (No Inner Card Wrapper) */}
        <div className="divide-y divide-white/15">
          {projects.map((project, index) => (
            <FadeIn
              key={project.id}
              delay={index * 0.08}
              className="grid grid-cols-1 gap-10 py-4 lg:grid-cols-12 lg:gap-12"
            >
              {/* Left 7 Columns: Research Narrative & Outcomes */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{project.status} Major Research Project</span>
                </div>

                <h3 className="mt-3 font-serif-academic text-2xl font-bold leading-snug text-white sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-blue-100/85">
                  {project.description}
                </p>

                <div className="mt-8 border-t border-white/15 pt-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-300">
                    Key Deliverables &amp; Outcomes
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-blue-50/90">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right 5 Columns: Architectural Grant Specification Ledger */}
              <div className="border-t border-white/15 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <div className="divide-y divide-white/15">
                  <div className="pb-6">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
                      <IndianRupee className="h-3.5 w-3.5" />
                      <span>Sanctioned Grant Amount</span>
                    </p>
                    <p className="mt-2 font-serif-academic text-4xl font-bold text-amber-300 sm:text-5xl">
                      {project.fundingAmount}
                    </p>
                  </div>

                  <div className="py-5">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-200/80">
                      <Building2 className="h-3.5 w-3.5 text-sky-300" />
                      <span>Funding Agency</span>
                    </p>
                    <p className="mt-1.5 text-base font-semibold text-white">
                      {project.fundingAgency}
                    </p>
                  </div>

                  <div className="py-5">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-200/80">
                      <Calendar className="h-3.5 w-3.5 text-sky-300" />
                      <span>Project Duration</span>
                    </p>
                    <p className="mt-1.5 font-mono-academic text-sm font-semibold text-white">
                      {project.duration}
                    </p>
                  </div>

                  <div className="pt-5">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-200/80">
                      <UserCheck className="h-3.5 w-3.5 text-sky-300" />
                      <span>Project Role</span>
                    </p>
                    <p className="mt-1.5 text-base font-semibold text-white">{project.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
