import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AcademicActivities } from "@/components/AcademicActivities";
import { BackToTop } from "@/components/BackToTop";
import { FloatingContactDock } from "@/components/FloatingContactDock";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Academic Activities & Service | Dr. K. Seetharaman",
  description:
    "Editorial boards, journal reviewer honors, Ph.D. & M.Phil. guidance, teaching activities, invited talks, seminars, and international visits.",
};

export default function ActivitiesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e40af] hover:underline dark:text-sky-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio Overview</span>
          </Link>
        </div>
        <AcademicActivities />
      </main>
      <Footer />
      <FloatingContactDock />
      <BackToTop />
    </div>
  );
}
