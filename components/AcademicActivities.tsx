"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Award,
  BookOpenCheck,
  Building,
  CalendarDays,
  Globe,
  GraduationCap,
  Landmark,
  Mic,
  Presentation,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  advisoryCommittees,
  boardOfStudies,
  doctoralCommitteeUniversities,
  editorialBoard,
  internationalVisits,
  professionalSocieties,
  reviewerJournals,
  seminarsAttended,
  seminarsConducted,
  supervisedScholars,
  talksAndLectures,
  teachingData,
  thesisEvaluationUniversities,
} from "@/data/activities";
import { FadeIn, SectionHeader } from "./MotionPrimitives";

type TabId =
  | "editorial"
  | "governance"
  | "societies"
  | "supervision"
  | "teaching"
  | "talks"
  | "seminars"
  | "visits";

const tabs: Array<{ id: TabId; label: string; icon: typeof BookOpenCheck }> = [
  { id: "editorial", label: "Editorial & Reviewers", icon: BookOpenCheck },
  { id: "governance", label: "Committees & BoS", icon: Landmark },
  { id: "societies", label: "Professional Societies", icon: Users },
  { id: "supervision", label: "Ph.D. & M.Phil. Guidance", icon: GraduationCap },
  { id: "teaching", label: "Teaching & Curriculum", icon: Presentation },
  { id: "talks", label: "Keynotes & Invited Talks", icon: Mic },
  { id: "seminars", label: "Seminars & Workshops", icon: CalendarDays },
  { id: "visits", label: "International Visits", icon: Globe },
];

export function AcademicActivities() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<TabId>("editorial");
  const [scholarFilter, setScholarFilter] = useState<
    "All" | "Ph.D. Enrolled (TU)" | "Ph.D. Awarded" | "M.Phil. Awarded"
  >("All");
  const [talkFilter, setTalkFilter] = useState<string>("All");

  const filteredScholars = supervisedScholars.filter((s) => {
    if (scholarFilter === "All") return true;
    if (scholarFilter === "Ph.D. Enrolled (TU)") return s.status === "Enrolled";
    if (scholarFilter === "Ph.D. Awarded") return s.degree === "Ph.D." && s.status === "Awarded";
    return s.degree === "M.Phil.";
  });

  const talkCategories = [
    "All",
    "Keynote Address",
    "Session Chair",
    "Invited Talk",
    "Special Lecture",
    "All India Radio",
    "Public Outreach",
  ];

  const filteredTalks =
    talkFilter === "All"
      ? talksAndLectures
      : talksAndLectures.filter((t) => t.category === talkFilter);

  return (
    <section id="activities" className="bg-white py-16 sm:py-22 dark:bg-[#060f1e]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="07"
          eyebrow="Academic Leadership"
          title="Academic & Professional Activities"
          description="Editorial service, journal reviewing, Academic Council & doctoral committees, research supervision across Takshashila University and Annamalai University, teaching, talks, and international delegations."
        />

        {/* Open Horizontal Underline Tab Bar (Zero Outer Enclosure Card) */}
        <FadeIn className="border-b border-slate-200 dark:border-slate-800">
          <div
            role="tablist"
            aria-label="Academic Activity Categories"
            className="-mb-px flex flex-wrap gap-x-6 gap-y-2"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-2 pb-3.5 text-xs font-bold tracking-wide transition-colors sm:text-sm ${
                    active
                      ? "text-[#0b1e3d] dark:text-white"
                      : "text-slate-500 hover:text-[#0b1e3d] dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                  {active && (
                    <motion.span
                      layoutId="activity-tab-underline"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0b1e3d] dark:bg-sky-400"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Open Tab Content Stage */}
        <div className="pt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              {activeTab === "editorial" && (
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                  {/* Editorial Board Directory */}
                  <div className="lg:col-span-5">
                    <h3 className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-white">
                      Editorial Board &amp; Guest Editor Roles
                    </h3>
                    <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                      {editorialBoard.map((item, idx) => (
                        <div key={idx} className="py-4">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#1e40af] dark:text-sky-400">
                            {item.role}
                          </span>
                          <h4 className="mt-1 font-serif-academic text-base font-bold text-[#0b1e3d] dark:text-white">
                            {item.journal}
                          </h4>
                          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                            {item.publisher}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Journal Reviewer Directory */}
                  <div className="border-t border-slate-200 pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 dark:border-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-white">
                        Journal Reviewer Activities
                      </h3>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-300">
                        <Award className="h-4 w-4" />
                        Best Reviewer Certificates (Elsevier)
                      </span>
                    </div>
                    <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                      {reviewerJournals.map((rev) => (
                        <div
                          key={rev.journal}
                          className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                        >
                          <div>
                            <h4 className="font-semibold text-[#0b1e3d] dark:text-white">
                              {rev.journal}
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {rev.publisher}
                            </p>
                          </div>
                          {rev.recognition && (
                            <span className="shrink-0 text-[11px] font-semibold text-[#1e40af] dark:text-sky-400">
                              ★ {rev.recognition}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "governance" && (
                <div className="space-y-12">
                  <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
                    <div>
                      <h3 className="font-serif-academic text-lg font-bold text-[#0b1e3d] dark:text-white">
                        Academic Council &amp; Doctoral Committees
                      </h3>
                      <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                        {doctoralCommitteeUniversities.map((uni) => (
                          <li
                            key={uni}
                            className="flex items-center gap-3 py-3 text-sm text-slate-700 dark:text-slate-200"
                          >
                            <Building className="h-4 w-4 shrink-0 text-[#1e40af] dark:text-sky-400" />
                            <span>{uni}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-serif-academic text-lg font-bold text-[#0b1e3d] dark:text-white">
                        Ph.D. / M.Phil. Thesis Evaluation
                      </h3>
                      <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                        {thesisEvaluationUniversities.map((uni) => (
                          <li
                            key={uni}
                            className="flex items-center gap-3 py-3 text-sm text-slate-700 dark:text-slate-200"
                          >
                            <GraduationCap className="h-4 w-4 shrink-0 text-[#1e40af] dark:text-sky-400" />
                            <span>{uni}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif-academic text-lg font-bold text-[#0b1e3d] dark:text-white">
                      Academic Council &amp; Board of Studies
                    </h3>
                    <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                      {boardOfStudies.map((bos, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-12 sm:items-baseline"
                        >
                          <span className="text-xs font-bold text-[#1e40af] sm:col-span-4 dark:text-sky-400">
                            {bos.role}
                          </span>
                          <div className="sm:col-span-6">
                            <p className="text-sm font-medium text-[#0b1e3d] dark:text-white">
                              {bos.institution}
                            </p>
                            {bos.nomineeNote && (
                              <p className="text-xs text-slate-500">{bos.nomineeNote}</p>
                            )}
                          </div>
                          <span className="font-mono-academic text-xs text-slate-500 sm:col-span-2 sm:text-right">
                            {bos.period}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif-academic text-lg font-bold text-[#0b1e3d] dark:text-white">
                      Organizing / Advisory / Technical Committees
                    </h3>
                    <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                      {advisoryCommittees.map((c, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-12 sm:items-baseline"
                        >
                          <span className="text-xs font-bold text-[#1e40af] sm:col-span-3 dark:text-sky-400">
                            {c.role}
                          </span>
                          <div className="sm:col-span-7">
                            <h4 className="text-sm font-semibold text-[#0b1e3d] dark:text-white">
                              {c.event}
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {c.organizer} · {c.location}
                            </p>
                          </div>
                          <span className="font-mono-academic text-xs text-slate-500 sm:col-span-2 sm:text-right">
                            {c.date}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "societies" && (
                <div>
                  <h3 className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-white">
                    Professional Society Memberships
                  </h3>
                  <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                    {professionalSocieties.map((soc) => (
                      <div
                        key={soc.society}
                        className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-center"
                      >
                        <span className="text-xs font-bold uppercase tracking-wider text-[#1e40af] sm:col-span-2 dark:text-sky-400">
                          {soc.grade}
                        </span>
                        <h4 className="font-semibold text-[#0b1e3d] sm:col-span-6 dark:text-white">
                          {soc.society}
                        </h4>
                        <span className="font-mono-academic text-xs text-slate-600 sm:col-span-2 dark:text-slate-300">
                          {soc.membershipNo ? `#${soc.membershipNo}` : "—"}
                        </span>
                        <span className="text-xs text-slate-500 sm:col-span-2 sm:text-right">
                          {soc.region}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "supervision" && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
                    <div>
                      <h3 className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-white">
                        Ph.D. &amp; M.Phil. Supervision Register
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        4 enrolled Ph.D. scholars at Takshashila University + 12 Ph.D. and 10
                        M.Phil. degrees awarded at Annamalai University.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      {(
                        ["All", "Ph.D. Enrolled (TU)", "Ph.D. Awarded", "M.Phil. Awarded"] as const
                      ).map((deg) => (
                        <button
                          key={deg}
                          type="button"
                          onClick={() => setScholarFilter(deg)}
                          className={`border-b-2 pb-1 text-xs font-bold transition-colors ${
                            scholarFilter === deg
                              ? "border-[#0b1e3d] text-[#0b1e3d] dark:border-sky-400 dark:text-sky-300"
                              : "border-transparent text-slate-500 hover:text-[#0b1e3d] dark:text-slate-400 dark:hover:text-white"
                          }`}
                        >
                          {deg}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Clean Structured Academic Ledger Table */}
                  <div className="mt-2 overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:border-slate-800 dark:text-slate-500">
                          <th className="py-3 pr-4">Scholar &amp; Reg. No.</th>
                          <th className="py-3 pr-4">Status</th>
                          <th className="py-3 pr-4">Research Topic / Thesis Title</th>
                          <th className="py-3 text-right">University &amp; Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                        {filteredScholars.map((sch, idx) => (
                          <tr
                            key={`${sch.scholar}-${idx}`}
                            className="transition-colors hover:bg-blue-50/35 dark:hover:bg-[#0b1a33]/60"
                          >
                            <td className="py-4 pr-4 align-top font-semibold text-[#0b1e3d] dark:text-white">
                              <span className="block whitespace-nowrap">{sch.scholar}</span>
                              {sch.registrationNo && (
                                <span className="mt-0.5 block font-mono-academic text-xs font-normal text-slate-500">
                                  {sch.registrationNo}
                                </span>
                              )}
                            </td>
                            <td className="py-4 pr-4 align-top">
                              <span
                                className={`inline-block whitespace-nowrap rounded-sm px-2 py-0.5 text-[11px] font-bold uppercase ${
                                  sch.status === "Enrolled"
                                    ? "bg-amber-100/80 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300"
                                    : sch.degree === "Ph.D."
                                      ? "bg-[#0b1e3d] text-white dark:bg-sky-600"
                                      : "bg-blue-100 text-[#0b1e3d] dark:bg-sky-950 dark:text-sky-300"
                                }`}
                              >
                                {sch.degree} {sch.status}
                              </span>
                            </td>
                            <td className="min-w-[240px] py-4 pr-4 align-top text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                              {sch.thesisTitle}
                            </td>
                            <td className="py-4 align-top text-right">
                              <span className="block whitespace-nowrap text-xs font-semibold text-[#1e40af] dark:text-sky-400">
                                {sch.university}
                              </span>
                              <span className="mt-0.5 block whitespace-nowrap font-mono-academic text-xs text-slate-500">
                                {sch.date}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === "teaching" && (
                <div className="space-y-12">
                  <div>
                    <h3 className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-white">
                      Teaching Activities &amp; Courses Taught
                    </h3>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {teachingData.summary}
                    </p>
                    <div className="mt-6 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-slate-800 dark:border-slate-800">
                      {teachingData.levels.map((lvl) => (
                        <div key={lvl.level} className="py-5 md:px-6 md:first:pl-0 md:last:pr-0">
                          <h4 className="font-serif-academic text-base font-bold text-[#0b1e3d] dark:text-sky-300">
                            {lvl.level}
                          </h4>
                          <ul className="mt-3 space-y-1.5 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
                            {lvl.courses.map((c) => (
                              <li key={c}>• {c}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-white">
                      Curriculum Design &amp; Development (15+ Programmes)
                    </h3>
                    <div className="mt-5 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-slate-800 dark:border-slate-800">
                      {teachingData.curriculumDesigned.map((grp) => (
                        <div key={grp.group} className="py-5 md:px-6 md:first:pl-0 md:last:pr-0">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#1e40af] dark:text-sky-400">
                            {grp.group}
                          </h4>
                          <ul className="mt-3 space-y-1.5 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
                            {grp.programmes.map((p) => (
                              <li key={p}>• {p}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "talks" && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
                    <h3 className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-white">
                      Keynotes, Session Chair &amp; Invited Lectures
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {talkCategories.map((tc) => (
                        <button
                          key={tc}
                          type="button"
                          onClick={() => setTalkFilter(tc)}
                          className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                            talkFilter === tc
                              ? "border-[#0b1e3d] text-[#0b1e3d] dark:border-sky-400 dark:text-sky-300"
                              : "border-transparent text-slate-500 hover:text-[#0b1e3d] dark:text-slate-400 dark:hover:text-white"
                          }`}
                        >
                          {tc}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="divide-y divide-slate-200 border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                    {filteredTalks.map((talk, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
                      >
                        <span className="font-mono-academic text-xs text-slate-500 sm:col-span-2">
                          {talk.date}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#1e40af] sm:col-span-2 dark:text-sky-400">
                          {talk.category}
                        </span>
                        <div className="sm:col-span-8">
                          <h4 className="font-semibold text-[#0b1e3d] dark:text-white">
                            {talk.title}
                          </h4>
                          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                            {talk.event} · {talk.venue}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "seminars" && (
                <div className="space-y-10">
                  <div>
                    <h3 className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-white">
                      Conferences, Seminars &amp; Workshops Organized
                    </h3>
                    <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                      {seminarsConducted.map((sem) => (
                        <div
                          key={sem.title}
                          className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
                        >
                          <p className="font-mono-academic text-xs font-bold text-[#1e40af] sm:col-span-3 dark:text-sky-400">
                            {sem.date}
                          </p>
                          <div className="sm:col-span-9">
                            <h4 className="font-serif-academic text-base font-bold text-[#0b1e3d] dark:text-white">
                              {sem.title}
                            </h4>
                            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                              {sem.venue}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-white">
                      Conferences, Workshops &amp; Refresher Courses Attended (
                      {seminarsAttended.length})
                    </h3>
                    <ol className="mt-4 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                      {seminarsAttended.map((entry, idx) => (
                        <li
                          key={idx}
                          className="flex gap-4 py-3 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300"
                        >
                          <span className="font-mono-academic text-xs font-bold text-[#1e40af] dark:text-sky-400">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}

              {activeTab === "visits" && (
                <div>
                  <h3 className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-white">
                    International Academic Delegations &amp; Visits
                  </h3>
                  <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                    {internationalVisits.map((visit, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                      >
                        <div className="flex items-center gap-2 sm:col-span-3">
                          <Globe className="h-4 w-4 text-[#1e40af] dark:text-sky-400" />
                          <span className="font-serif-academic text-base font-bold text-[#0b1e3d] dark:text-white">
                            {visit.country}
                          </span>
                        </div>
                        <div className="sm:col-span-6">
                          <h4 className="text-sm font-bold text-[#0b1e3d] dark:text-white">
                            {visit.purpose}
                          </h4>
                          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                            {visit.host}
                          </p>
                        </div>
                        <span className="font-mono-academic text-xs font-semibold text-[#1e40af] sm:col-span-3 sm:text-right dark:text-sky-400">
                          {visit.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
