import Link from "next/link";
import { ArrowLeft, BookOpen, CalendarDays, FileText, ImageIcon } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#060f1e]">
      <Navbar />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="border-l-2 border-[#0b1e3d] pl-6 sm:pl-8 dark:border-sky-400">
          <p className="font-mono-academic text-xs font-bold uppercase tracking-[0.22em] text-[#1e40af] dark:text-sky-400">
            Error 404 · Page Not Found
          </p>
          <h1 className="mt-3 font-serif-academic text-4xl font-bold tracking-tight text-[#0b1e3d] sm:text-5xl dark:text-white">
            Requested academic record could not be located.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            The URL may have moved or is no longer active. Navigate back to Dr. K. Seetharaman’s
            main portfolio or open one of the verified academic archive sections below.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0b1e3d] to-[#1d4ed8] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:shadow-md dark:from-sky-600 dark:to-blue-600"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Portfolio Home</span>
            </Link>

            <Link
              href="/publications"
              className="inline-flex items-center gap-2 border-b-2 border-[#0b1e3d]/30 pb-1 text-sm font-semibold text-[#0b1e3d] hover:border-[#0b1e3d] dark:border-sky-500/40 dark:text-sky-300"
            >
              <BookOpen className="h-4 w-4" />
              <span>111 Publications Archive</span>
            </Link>

            <Link
              href="/activities"
              className="inline-flex items-center gap-2 border-b-2 border-[#0b1e3d]/30 pb-1 text-sm font-semibold text-[#0b1e3d] hover:border-[#0b1e3d] dark:border-sky-500/40 dark:text-sky-300"
            >
              <CalendarDays className="h-4 w-4" />
              <span>Academic Activities</span>
            </Link>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 border-b-2 border-[#0b1e3d]/30 pb-1 text-sm font-semibold text-[#0b1e3d] hover:border-[#0b1e3d] dark:border-sky-500/40 dark:text-sky-300"
            >
              <ImageIcon className="h-4 w-4" />
              <span>Gallery</span>
            </Link>

            <Link
              href="/cv"
              className="inline-flex items-center gap-2 border-b-2 border-[#0b1e3d]/30 pb-1 text-sm font-semibold text-[#0b1e3d] hover:border-[#0b1e3d] dark:border-sky-500/40 dark:text-sky-300"
            >
              <FileText className="h-4 w-4" />
              <span>Printable CV</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
