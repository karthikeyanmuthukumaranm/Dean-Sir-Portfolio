import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BackToTop } from "@/components/BackToTop";
import { FloatingContactDock } from "@/components/FloatingContactDock";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Academic Gallery | Dr. K. Seetharaman",
  description:
    "Photographs from international visits, conferences, workshops, university seminars, and invited talks.",
};

export default function GalleryPage() {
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
        <Gallery />
      </main>
      <Footer />
      <FloatingContactDock />
      <BackToTop />
    </div>
  );
}
