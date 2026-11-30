"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Mic,
  ScrollText,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { patents } from "@/data/achievements";
import { supervisedScholars, talksAndLectures } from "@/data/activities";
import { profile } from "@/data/profile";
import { publications } from "@/data/publications";

interface SearchHit {
  id: string;
  type: "Publication" | "Scholar" | "Research" | "Talk" | "Patent" | "Section";
  title: string;
  subtitle: string;
  href: string;
  keywords?: string;
}

export function CommandSearch() {
  const prefersReducedMotion = useReducedMotion();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const searchIndex = useMemo<SearchHit[]>(() => {
    const hits: SearchHit[] = [
      {
        id: "nav-pub",
        type: "Section",
        title: "Publications Archive (111 Works)",
        subtitle: "Search journals, conferences, books, chapters & BibTeX export",
        href: "/publications",
      },
      {
        id: "nav-act",
        type: "Section",
        title: "Academic Activities & Ph.D. Guidance",
        subtitle: "Editorial boards, Academic Council (TU), BoS, and 26 scholars",
        href: "/activities",
      },
      {
        id: "nav-cv",
        type: "Section",
        title: "Printable Academic CV",
        subtitle: "Complete curriculum vitae formatted for PDF printing",
        href: "/cv",
      },
    ];

    for (const pat of patents) {
      hits.push({
        id: pat.id,
        type: "Patent",
        title: pat.title,
        subtitle: `Grant No. ${pat.grantNumber} · ${pat.patentee} (${pat.dateGranted})`,
        href: "/#achievements",
      });
    }

    for (const dom of profile.researchDomains) {
      hits.push({
        id: dom.id,
        type: "Research",
        title: dom.title,
        subtitle: `${dom.articleBadge} · ${dom.topics.slice(0, 3).join(", ")}`,
        href: "/#research",
        keywords: `${dom.description} ${dom.topics.join(" ")}`,
      });
    }

    for (const sch of supervisedScholars) {
      hits.push({
        id: `sch-${sch.scholar}`,
        type: "Scholar",
        title: `${sch.scholar} (${sch.degree} ${sch.status})`,
        subtitle: `${sch.university} · ${sch.thesisTitle}`,
        href: "/#activities",
        keywords: sch.registrationNo ?? "",
      });
    }

    for (const pub of publications) {
      hits.push({
        id: pub.id,
        type: "Publication",
        title: pub.title,
        subtitle: `${pub.authors} · ${pub.venue} (${pub.year ?? "N/A"})`,
        href: pub.url ?? "/publications",
        keywords: `${pub.citation} ${pub.abstract ?? ""}`,
      });
    }

    for (const talk of talksAndLectures) {
      hits.push({
        id: `talk-${talk.title}-${talk.date}`,
        type: "Talk",
        title: talk.title,
        subtitle: `${talk.category} · ${talk.venue} (${talk.date})`,
        href: "/#activities",
        keywords: talk.event,
      });
    }

    return hits;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 8);
    return searchIndex
      .filter((item) =>
        `${item.title} ${item.subtitle} ${item.type} ${item.keywords ?? ""}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 14);
  }, [query, searchIndex]);

  const navigateTo = (href: string) => {
    setOpen(false);
    setQuery("");
    if (href.startsWith("http")) {
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      router.push(href);
    }
  };

  const iconFor = (type: SearchHit["type"]) => {
    switch (type) {
      case "Publication":
        return BookOpen;
      case "Scholar":
        return GraduationCap;
      case "Research":
        return Sparkles;
      case "Talk":
        return Mic;
      case "Patent":
        return ScrollText;
      default:
        return Compass;
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open global portfolio search"
        title="Search portfolio (Ctrl+K / Cmd+K)"
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-[#0b1e3d]/30 hover:text-[#0b1e3d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e3a8a] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-white"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="hidden sm:inline xl:hidden min-[1380px]:inline">Search</span>
        <kbd className="hidden rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono-academic text-[10px] text-slate-400 md:inline xl:hidden min-[1380px]:inline dark:border-slate-700 dark:bg-slate-800">
          ⌘K
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Global Academic Search"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-20 backdrop-blur-xs"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#0b1a33]"
            >
              <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                <Search className="h-4 w-4 text-[#1e3a8a] dark:text-sky-400" />
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 111 publications, 26 Ph.D./M.Phil. scholars, talks, patents..."
                  className="flex-1 bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close search"
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[60vh] divide-y divide-slate-100 overflow-y-auto p-2 dark:divide-slate-800">
                {results.length === 0 ? (
                  <p className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                    No matching academic records found for &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  results.map((hit) => {
                    const Icon = iconFor(hit.type);
                    return (
                      <button
                        key={hit.id}
                        type="button"
                        onClick={() => navigateTo(hit.href)}
                        className="flex w-full items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#edf3fc] dark:hover:bg-slate-800/70"
                      >
                        <div className="flex min-w-0 items-start gap-3">
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0b1e3d]/10 text-[#0b1e3d] dark:bg-sky-500/15 dark:text-sky-300">
                            <Icon className="h-3.5 w-3.5" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#0b1e3d] dark:text-white">
                              {hit.title}
                            </p>
                            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                              {hit.subtitle}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {hit.type}
                          <ArrowRight className="h-2.5 w-2.5" />
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
