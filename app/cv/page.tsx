"use client";

import { ArrowLeft, Download, Printer } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/profile";
import { educationTimeline } from "@/data/education";
import { projects } from "@/data/projects";
import { patents } from "@/data/achievements";
import { publications } from "@/data/publications";
import {
  editorialBoard,
  internationalVisits,
  professionalSocieties,
  reviewerJournals,
  supervisedScholars,
} from "@/data/activities";

export default function PrintableCVPage() {
  const books = publications.filter((p) => p.category === "Book");
  const chapters = publications.filter((p) => p.category === "Book Chapter");
  const journals = publications.filter(
    (p) => p.category === "International Journal" || p.category === "National Journal"
  );
  const conferences = publications.filter(
    (p) => p.category === "International Conference" || p.category === "National Conference"
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-[#060f1e] print:bg-white">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 print:max-w-none print:p-0">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e40af] hover:underline dark:text-sky-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0b1e3d] px-4 py-2 text-xs font-semibold text-white hover:bg-[#153161] dark:bg-sky-600"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save as PDF</span>
            </button>
            <a
              href="/documents/Dr-K-Seetharaman-Academic-CV.pdf"
              download="Dr-K-Seetharaman-Academic-CV.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0b1e3d] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <article className="border border-slate-200 bg-white p-8 shadow-sm sm:p-12 dark:border-slate-800 dark:bg-[#0b1a33] print:border-0 print:p-4 print:shadow-none print:text-black">
          <header className="border-b-2 border-[#0b1e3d] pb-5 dark:border-sky-500">
            <h1 className="font-serif-academic text-3xl font-bold text-[#0b1e3d] dark:text-white print:text-black">
              {profile.name}, {profile.credentials}
            </h1>
            <p className="mt-1 text-base font-semibold text-[#1e40af] dark:text-sky-400">
              {profile.designation}, {profile.department}, {profile.university}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Ongur, Tindivanam Taluk, Villupuram District – 604 305, Tamil Nadu, India
            </p>
            <p className="mt-0.5 text-xs italic text-slate-500 dark:text-slate-400">
              {profile.previousAffiliation} (July 2007 – 2025)
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Mobile: {profile.mobile} · Email: {profile.emails.join(", ")} · Web: https://kseetharaman.in/
            </p>
          </header>

          <section className="mt-6">
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#0b1e3d] dark:border-slate-700 dark:text-sky-300">
              Academic Appointments &amp; Experience
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {profile.careerAppointments.map((app) => (
                <li key={app.id}>
                  <strong>{app.institution} ({app.period}):</strong> {app.role} — {app.unit}
                </li>
              ))}
              {profile.experienceMetrics.map((m) => (
                <li key={m.label}>
                  <strong>{m.label}:</strong> {m.value} ({m.detail})
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#0b1e3d] dark:border-slate-700 dark:text-sky-300">
              Academic Qualifications
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {educationTimeline.map((e) => (
                <li key={e.id}>
                  <strong>{e.degree}</strong> ({e.fullTitle}) — Specialization: {e.specialization} ·{" "}
                  <span className="text-slate-500">
                    {e.institution} / {e.year}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#0b1e3d] dark:border-slate-700 dark:text-sky-300">
              Granted Patents &amp; Sponsored Projects
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {patents.map((p) => (
                <li key={p.id}>
                  <strong>Patent ({p.status}):</strong> {p.title} · App No: {p.applicationNumber} ·
                  Grant No: {p.grantNumber} · Date Granted: {p.dateGranted} · Patentee: {p.patentee}
                </li>
              ))}
              {projects.map((pr) => (
                <li key={pr.id}>
                  <strong>R&amp;D Project ({pr.role}):</strong> {pr.title} — {pr.fundingAgency},{" "}
                  {pr.fundingAmount} ({pr.duration})
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#0b1e3d] dark:border-slate-700 dark:text-sky-300">
              Editorial, Reviewer &amp; Society Memberships
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              <li>
                <strong>Editorial Roles:</strong>{" "}
                {editorialBoard.map((e) => `${e.role}, ${e.journal}`).join("; ")}
              </li>
              <li>
                <strong>Reviewer Activities:</strong>{" "}
                {reviewerJournals.map((r) => r.journal).join(", ")}
              </li>
              <li>
                <strong>Professional Societies:</strong>{" "}
                {professionalSocieties
                  .map(
                    (s) =>
                      `${s.grade} – ${s.society}${s.membershipNo ? ` (${s.membershipNo})` : ""}`
                  )
                  .join("; ")}
              </li>
              <li>
                <strong>International Visits:</strong>{" "}
                {internationalVisits.map((v) => `${v.country} (${v.period})`).join("; ")}
              </li>
            </ul>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#0b1e3d] dark:border-slate-700 dark:text-sky-300">
              Research Supervision ({supervisedScholars.length} Scholars: 4 Enrolled at TU + 22 Awarded at AU)
            </h2>
            <ol className="mt-2.5 list-decimal space-y-1 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {supervisedScholars.map((s, i) => (
                <li key={i}>
                  <strong>
                    [{s.degree} {s.status}] {s.scholar}
                  </strong>{" "}
                  ({s.date}) — <em>{s.thesisTitle}</em>, {s.university}
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#0b1e3d] dark:border-slate-700 dark:text-sky-300">
              Books &amp; Book Chapters ({books.length} Books, {chapters.length} Chapters)
            </h2>
            <ol className="mt-2.5 list-decimal space-y-1 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {[...books, ...chapters].map((p) => (
                <li key={p.id}>{p.citation}</li>
              ))}
            </ol>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#0b1e3d] dark:border-slate-700 dark:text-sky-300">
              Journal Publications ({journals.length})
            </h2>
            <ol className="mt-2.5 list-decimal space-y-1 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {journals.map((p) => (
                <li key={p.id}>{p.citation}</li>
              ))}
            </ol>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#0b1e3d] dark:border-slate-700 dark:text-sky-300">
              Conference Publications ({conferences.length})
            </h2>
            <ol className="mt-2.5 list-decimal space-y-1 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {conferences.map((p) => (
                <li key={p.id}>{p.citation}</li>
              ))}
            </ol>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
