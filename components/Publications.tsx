"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Search,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { publications, type PublicationCategory } from "@/data/publications";
import { exportAllBibTeX, toBibTeX } from "@/lib/bibtex";
import { FadeIn, SectionHeader } from "./MotionPrimitives";

const categoryOptions: Array<"All" | PublicationCategory> = [
  "All",
  "International Journal",
  "National Journal",
  "International Conference",
  "National Conference",
  "Book",
  "Book Chapter",
];

const indexingOptions = [
  "All",
  "SCI Indexed",
  "Scopus Indexed",
  "IEEE Xplore",
  "UGC Listed",
];

const ITEMS_PER_PAGE = 10;

export function Publications({ standalone = false }: { standalone?: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | PublicationCategory>("All");
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [selectedIndexing, setSelectedIndexing] = useState<string>("All");
  const [expandedAbstracts, setExpandedAbstracts] = useState<Record<string, boolean>>({});
  const [copiedState, setCopiedState] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [viewAll, setViewAll] = useState(standalone);
  const [showChart, setShowChart] = useState(true);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: publications.length };
    for (const p of publications) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const availableYears = useMemo(() => {
    const years = Array.from(
      new Set(publications.map((p) => p.year).filter((y): y is number => y !== null && y > 0))
    );
    return years.sort((a, b) => b - a);
  }, []);

  const yearlyAnalytics = useMemo(() => {
    const map = new Map<number, { year: number; journals: number; others: number; total: number }>();
    for (const pub of publications) {
      if (!pub.year || pub.year <= 0) continue;
      const cur = map.get(pub.year) ?? { year: pub.year, journals: 0, others: 0, total: 0 };
      if (pub.category === "International Journal" || pub.category === "National Journal") {
        cur.journals += 1;
      } else {
        cur.others += 1;
      }
      cur.total += 1;
      map.set(pub.year, cur);
    }
    const list = Array.from(map.values()).sort((a, b) => a.year - b.year);
    const maxTotal = Math.max(1, ...list.map((d) => d.total));
    return { list, maxTotal };
  }, []);

  const filteredPublications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publications.filter((pub) => {
      if (selectedCategory !== "All" && pub.category !== selectedCategory) return false;
      if (selectedYear !== "All" && String(pub.year ?? "") !== selectedYear) return false;
      if (selectedIndexing !== "All" && !pub.indexing.includes(selectedIndexing)) return false;
      if (q) {
        const hay = `${pub.title} ${pub.authors} ${pub.venue} ${pub.citation} ${pub.doi ?? ""} ${pub.identifier ?? ""} ${pub.abstract ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, selectedCategory, selectedYear, selectedIndexing]);

  const totalPages = Math.max(1, Math.ceil(filteredPublications.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);

  const displayedPublications = useMemo(() => {
    if (viewAll) return filteredPublications;
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredPublications.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredPublications, safePage, viewAll]);

  const toggleAbstract = (id: string) => {
    setExpandedAbstracts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyValue = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedState(key);
      setTimeout(() => setCopiedState((cur) => (cur === key ? null : cur)), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const downloadFilteredBib = () => {
    const content = exportAllBibTeX(filteredPublications);
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dr-k-seetharaman-publications.bib";
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedYear("All");
    setSelectedIndexing("All");
    setPage(1);
    setViewAll(standalone);
  };

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedYear !== "All" ||
    selectedIndexing !== "All";

  return (
    <section
      id="publications"
      className="bg-section-tint border-y border-slate-200/80 py-16 sm:py-22 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {standalone && (
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e40af] hover:underline dark:text-sky-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Portfolio Overview</span>
            </Link>
          </div>
        )}

        <SectionHeader
          number="04"
          eyebrow="Scholarly Bibliography"
          title="Research Publications"
          description="Searchable bibliography of 111 listed works across International & National Journals, Conference Proceedings, Books, and Book Chapters."
        />

        {/* Open Analytics Strip (Hairline Top & Bottom — No Heavy Card Box) */}
        <FadeIn className="mb-8 border-y border-slate-200/90 py-5 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <BarChart3 className="h-4.5 w-4.5 text-[#1e40af] dark:text-sky-400" />
              <div>
                <h3 className="text-sm font-bold text-[#0b1e3d] dark:text-white">
                  Publication Output by Year (Verified Portfolio Records)
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Click any year bar to filter publications from that year
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#0b1e3d] dark:bg-sky-400" />
                Journals (67)
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span className="h-2.5 w-2.5 rounded-xs bg-sky-400 dark:bg-blue-600" />
                Conferences / Books / Chapters (44)
              </span>
              <button
                type="button"
                onClick={() => setShowChart((s) => !s)}
                className="text-xs font-semibold text-[#1e40af] underline-offset-4 hover:underline dark:text-sky-400"
              >
                {showChart ? "Hide Chart" : "Show Chart"}
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {showChart && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="mt-4 flex items-end gap-2 overflow-x-auto pb-1 pt-3">
                  {yearlyAnalytics.list.map((d) => {
                    const isYearSelected = selectedYear === String(d.year);
                    const totalHeightPct = Math.max(12, Math.round((d.total / yearlyAnalytics.maxTotal) * 100));
                    const journalSharePct = d.total > 0 ? Math.round((d.journals / d.total) * 100) : 0;
                    const otherSharePct = 100 - journalSharePct;

                    return (
                      <button
                        key={d.year}
                        type="button"
                        onClick={() => {
                          setSelectedYear(isYearSelected ? "All" : String(d.year));
                          setPage(1);
                        }}
                        title={`${d.year}: ${d.total} total (${d.journals} Journals, ${d.others} Conferences/Books/Chapters)`}
                        className={`group flex min-w-[38px] flex-1 flex-col items-center rounded-lg p-1.5 transition-colors ${
                          isYearSelected
                            ? "bg-blue-100/80 ring-1 ring-[#1e40af] dark:bg-sky-950/70 dark:ring-sky-400"
                            : "hover:bg-white/70 dark:hover:bg-slate-900/60"
                        }`}
                      >
                        <span className="mb-1 font-mono-academic text-[10px] font-bold text-[#0b1e3d] opacity-80 group-hover:opacity-100 dark:text-sky-300">
                          {d.total}
                        </span>
                        <div className="flex h-24 w-full max-w-[22px] flex-col justify-end overflow-hidden rounded-t-sm bg-slate-200/70 dark:bg-slate-800/70">
                          <motion.div
                            initial={prefersReducedMotion ? false : { height: 0 }}
                            whileInView={{ height: `${totalHeightPct}%` }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="flex w-full flex-col overflow-hidden rounded-t-sm"
                          >
                            {otherSharePct > 0 && (
                              <div
                                style={{ height: `${otherSharePct}%` }}
                                className="w-full bg-sky-400 dark:bg-blue-500"
                              />
                            )}
                            {journalSharePct > 0 && (
                              <div
                                style={{ height: `${journalSharePct}%` }}
                                className="w-full bg-[#0b1e3d] dark:bg-sky-300"
                              />
                            )}
                          </motion.div>
                        </div>
                        <span className="mt-1.5 font-mono-academic text-[10px] font-semibold text-slate-600 dark:text-slate-400">
                          {d.year}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </FadeIn>

        {/* Underline Category Navigation Strip (Instead of Row of Card Pills) */}
        <FadeIn className="mb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="-mb-px flex flex-wrap gap-x-6 gap-y-2">
            {categoryOptions.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setPage(1);
                  }}
                  className={`relative pb-3 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "text-[#0b1e3d] dark:text-white"
                      : "text-slate-500 hover:text-[#0b1e3d] dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <span>
                    {cat}{" "}
                    <span className="ml-0.5 font-mono-academic text-[11px] text-slate-400">
                      ({categoryCounts[cat] ?? 0})
                    </span>
                  </span>
                  {active && (
                    <motion.span
                      layoutId={`pub-cat-underline-${standalone ? "page" : "home"}`}
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0b1e3d] dark:bg-sky-400"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Inline Open Search & Controls Toolbar */}
        <FadeIn className="mb-4 pb-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-6">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search title, co-authors, journal, conference, or DOI..."
                aria-label="Search publications"
                className="w-full rounded-xl border border-slate-300/80 bg-white/90 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#1e40af] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1e40af]/15 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:focus:border-sky-400"
              />
            </div>

            <div className="md:col-span-3">
              <label htmlFor="pub-year-filter" className="sr-only">
                Filter by year
              </label>
              <select
                id="pub-year-filter"
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-300/80 bg-white/90 px-3 py-2.5 text-sm text-slate-700 focus:border-[#1e40af] focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
              >
                <option value="All">All Publication Years</option>
                {availableYears.map((yr) => (
                  <option key={yr} value={String(yr)}>
                    Year: {yr}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="pub-index-filter" className="sr-only">
                Filter by indexing
              </label>
              <select
                id="pub-index-filter"
                value={selectedIndexing}
                onChange={(e) => {
                  setSelectedIndexing(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-300/80 bg-white/90 px-3 py-2.5 text-sm text-slate-700 focus:border-[#1e40af] focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
              >
                {indexingOptions.map((idx) => (
                  <option key={idx} value={idx}>
                    {idx === "All" ? "All Indexing Tiers" : idx}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              Showing{" "}
              <strong className="text-[#0b1e3d] dark:text-white">
                {displayedPublications.length}
              </strong>{" "}
              of{" "}
              <strong className="text-[#0b1e3d] dark:text-white">
                {filteredPublications.length}
              </strong>{" "}
              matching publications
              {selectedCategory === "National Journal" &&
                " · Indian/institutional journals grouped from the original Journals list"}
            </span>
            <div className="flex flex-wrap items-center gap-4">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 font-semibold text-[#1e40af] hover:underline dark:text-sky-400"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear Filters
                </button>
              )}
              {filteredPublications.length > 0 && (
                <button
                  type="button"
                  onClick={downloadFilteredBib}
                  className="inline-flex items-center gap-1 font-semibold text-[#0b1e3d] underline-offset-4 hover:underline dark:text-sky-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export .bib ({filteredPublications.length})
                </button>
              )}
              {filteredPublications.length > ITEMS_PER_PAGE && (
                <button
                  type="button"
                  onClick={() => {
                    setViewAll((v) => !v);
                    setPage(1);
                  }}
                  className="font-semibold text-[#0b1e3d] underline-offset-4 hover:underline dark:text-sky-300"
                >
                  {viewAll ? "Paginate (10/page)" : `View All (${filteredPublications.length})`}
                </button>
              )}
              {!standalone && (
                <Link
                  href="/publications"
                  className="inline-flex items-center gap-1 font-semibold text-[#1e40af] hover:underline dark:text-sky-400"
                >
                  <span>Full Archive Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </FadeIn>

        {/* Classic Academic Journal Index List (Clean Hairline Rows — Zero Cards) */}
        {displayedPublications.length === 0 ? (
          <div className="border-y border-dashed border-slate-300 py-14 text-center dark:border-slate-700">
            <BookOpen className="mx-auto h-9 w-9 text-slate-400" />
            <h3 className="mt-3 font-serif-academic text-lg font-semibold text-[#0b1e3d] dark:text-white">
              No matching publications found
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Try adjusting your search keywords or clearing active filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-[#0b1e3d] px-4 py-2 text-xs font-semibold text-white hover:bg-[#153161] dark:bg-sky-600"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200/90 border-y border-slate-200/90 dark:divide-slate-800 dark:border-slate-800">
            {displayedPublications.map((pub, idx) => {
              const globalNum = viewAll ? idx + 1 : (safePage - 1) * ITEMS_PER_PAGE + idx + 1;
              const isExpanded = !!expandedAbstracts[pub.id];

              return (
                <motion.article
                  key={pub.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: Math.min(idx * 0.02, 0.16) }}
                  className="group -mx-3 rounded-xl px-3 py-6 transition-colors hover:bg-white/80 sm:-mx-4 sm:px-4 dark:hover:bg-[#0b1a33]/65"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
                    {/* Left Index & Year Rail */}
                    <div className="flex shrink-0 items-baseline gap-3 sm:w-20 sm:flex-col sm:gap-0.5">
                      <span className="font-mono-academic text-xs font-bold text-slate-400 dark:text-slate-500">
                        [{String(globalNum).padStart(2, "0")}]
                      </span>
                      {pub.year ? (
                        <span className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-sky-300">
                          {pub.year}
                        </span>
                      ) : null}
                    </div>

                    {/* Right Citation Entry */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]">
                        <span className="font-bold uppercase tracking-wider text-[#1e40af] dark:text-sky-400">
                          {pub.category}
                        </span>
                        {pub.indexing.map((idxTag) => (
                          <span
                            key={idxTag}
                            className={`rounded-sm px-1.5 py-0.5 font-semibold ${
                              idxTag === "Best Paper Award"
                                ? "bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300"
                                : "bg-blue-100/70 text-[#0b1e3d] dark:bg-sky-950/70 dark:text-sky-300"
                            }`}
                          >
                            {idxTag}
                          </span>
                        ))}
                        {pub.identifier && (
                          <span className="ml-auto font-mono-academic text-[11px] text-slate-400">
                            {pub.identifier}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1.5 font-serif-academic text-lg font-bold leading-snug text-[#0b1e3d] sm:text-[19px] dark:text-white">
                        {pub.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                        {pub.authors}
                      </p>

                      <p className="mt-0.5 text-sm font-medium italic text-[#1e40af] dark:text-sky-400">
                        {pub.venue}
                      </p>

                      <AnimatePresence initial={false}>
                        {isExpanded && pub.abstract && (
                          <motion.div
                            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 border-l-2 border-[#1e40af] pl-4 text-xs leading-relaxed text-slate-600 dark:border-sky-400 dark:text-slate-300">
                              <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1e40af] dark:text-sky-400">
                                Abstract
                              </p>
                              <p>{pub.abstract}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Clean Inline Bibliographic Action Links */}
                      <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                        {pub.url && (
                          <a
                            href={pub.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-bold text-[#0b1e3d] underline-offset-4 hover:text-[#1e40af] hover:underline dark:text-sky-300"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{pub.doi ? `DOI: ${pub.doi}` : "Open Document"}</span>
                          </a>
                        )}

                        {pub.abstract && (
                          <button
                            type="button"
                            onClick={() => toggleAbstract(pub.id)}
                            className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-[#0b1e3d] dark:text-slate-300 dark:hover:text-white"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            <span>{isExpanded ? "Hide Abstract" : "Abstract"}</span>
                            {isExpanded ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => copyValue(`cit-${pub.id}`, pub.citation)}
                          className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-[#0b1e3d] dark:text-slate-300 dark:hover:text-white"
                        >
                          {copiedState === `cit-${pub.id}` ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                              <span className="text-emerald-700 dark:text-emerald-400">
                                Citation Copied
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Citation</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => copyValue(`bib-${pub.id}`, toBibTeX(pub))}
                          className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-[#0b1e3d] dark:text-slate-300 dark:hover:text-white"
                        >
                          {copiedState === `bib-${pub.id}` ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                              <span className="text-emerald-700 dark:text-emerald-400">
                                BibTeX Copied
                              </span>
                            </>
                          ) : (
                            <>
                              <Code2 className="h-3.5 w-3.5" />
                              <span>Copy BibTeX</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Minimal Borderless Pagination Footer */}
        {!viewAll && filteredPublications.length > ITEMS_PER_PAGE && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Page <strong className="text-[#0b1e3d] dark:text-white">{safePage}</strong> of{" "}
              <strong className="text-[#0b1e3d] dark:text-white">{totalPages}</strong>
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0b1e3d] transition-colors hover:bg-white disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0b1e3d] transition-colors hover:bg-white disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
