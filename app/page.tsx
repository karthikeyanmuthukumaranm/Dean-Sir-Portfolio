import { About } from "@/components/About";
import { AcademicActivities } from "@/components/AcademicActivities";
import { Achievements } from "@/components/Achievements";
import { BackToTop } from "@/components/BackToTop";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { FloatingContactDock } from "@/components/FloatingContactDock";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Publications } from "@/components/Publications";
import { Research } from "@/components/Research";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Research />
        <Education />
        <Publications />
        <Projects />
        <Achievements />
        <AcademicActivities />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingContactDock />
      <BackToTop />
    </div>
  );
}
