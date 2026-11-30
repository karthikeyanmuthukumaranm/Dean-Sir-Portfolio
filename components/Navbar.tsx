"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CommandSearch } from "./CommandSearch";
import { ScrollProgressBar } from "./MotionPrimitives";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { label: "Home", href: "/#home", route: "/" },
  { label: "About", href: "/#about" },
  { label: "Research", href: "/#research" },
  { label: "Publications", href: "/#publications", route: "/publications" },
  { label: "Projects", href: "/#projects" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Academic Activities", href: "/#activities", route: "/activities" },
  { label: "Gallery", href: "/#gallery", route: "/gallery" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    if (pathname === "/publications") {
      setActiveId("publications");
      return;
    }
    if (pathname === "/activities") {
      setActiveId("activities");
      return;
    }
    if (pathname === "/gallery") {
      setActiveId("gallery");
      return;
    }
    if (pathname === "/cv") {
      setActiveId("");
      return;
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const scrollPos = window.scrollY + 135;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const id = navItems[i].href.replace("/#", "");
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 print:hidden ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-[#060f1e]/90"
          : "border-b border-slate-200/60 bg-white/95 backdrop-blur-xs dark:border-slate-800/70 dark:bg-[#060f1e]/95"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e3a8a]"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0b1e3d] to-[#1e3a8a] text-xs font-bold tracking-wider text-white shadow-sm transition-transform duration-300 group-hover:scale-105 dark:from-sky-500 dark:to-blue-700">
            KS
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif-academic text-base font-bold tracking-tight text-[#0b1e3d] transition-colors group-hover:text-[#1e3a8a] sm:text-lg dark:text-white dark:group-hover:text-sky-300">
              Dr. K. Seetharaman
            </span>
            <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:block dark:text-slate-400">
              Prof. &amp; Dean · Takshashila University
            </span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden xl:flex xl:items-center xl:gap-0.5">
          {navItems.map((item) => {
            const id = item.href.replace("/#", "");
            const isActive = activeId === id;
            const targetHref = pathname === "/" ? `#${id}` : item.route ?? item.href;
            return (
              <Link
                key={item.href}
                href={targetHref}
                className={`relative rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-white dark:text-white"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-[#0b1e3d] dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-[#0b1e3d] to-[#1e3a8a] shadow-xs dark:from-sky-600 dark:to-blue-600"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <CommandSearch />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 xl:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <ScrollProgressBar />

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-slate-200 bg-white px-4 shadow-lg xl:hidden dark:border-slate-800 dark:bg-[#0b1a33]"
          >
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-2">
              {navItems.map((item) => {
                const id = item.href.replace("/#", "");
                const isActive = activeId === id;
                const targetHref = pathname === "/" ? `#${id}` : item.route ?? item.href;
                return (
                  <Link
                    key={item.href}
                    href={targetHref}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#0b1e3d] text-white dark:bg-sky-600"
                        : "text-slate-600 hover:bg-slate-100 hover:text-[#0b1e3d] dark:text-slate-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
