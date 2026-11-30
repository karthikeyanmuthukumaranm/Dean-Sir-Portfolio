import type { Metadata } from "next";
import { BackToTop } from "@/components/BackToTop";
import { FloatingContactDock } from "@/components/FloatingContactDock";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Publications } from "@/components/Publications";

export const metadata: Metadata = {
  title: "Publications | Dr. K. Seetharaman",
  description:
    "Complete archive of 111 International & National Journal articles, Conference papers, Books, and Book Chapters by Dr. K. Seetharaman.",
};

export default function PublicationsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Publications standalone />
      </main>
      <Footer />
      <FloatingContactDock />
      <BackToTop />
    </div>
  );
}
