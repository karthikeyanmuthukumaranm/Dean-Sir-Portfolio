"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Calendar, ChevronLeft, ChevronRight, ImageIcon, MapPin, X, ZoomIn } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { galleryPhotos, type GalleryCategory } from "@/data/gallery";
import { FadeIn, SectionHeader } from "./MotionPrimitives";

const categories: GalleryCategory[] = [
  "All",
  "International Visits",
  "Conferences",
  "Workshops & Seminars",
  "Guest Lectures",
  "University Events",
];

export function Gallery() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === "All") return galleryPhotos;
    return galleryPhotos.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const visiblePhotos = useMemo(() => {
    if (showAll || selectedCategory !== "All") return filteredPhotos;
    return filteredPhotos.slice(0, 9);
  }, [filteredPhotos, showAll, selectedCategory]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredPhotos.length));
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-section-tint border-y border-slate-200/80 py-16 sm:py-22 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="08"
          eyebrow="Photographic Archive"
          title="Academic Gallery"
          description="Photographs from international MoU delegations, IEEE conferences, university seminars, workshops, and keynote addresses."
        />

        {/* Underline Category Filter Bar */}
        <FadeIn className="mb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="-mb-px flex flex-wrap gap-6">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              const count =
                cat === "All"
                  ? galleryPhotos.length
                  : galleryPhotos.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`relative pb-3 text-xs font-bold tracking-wide transition-colors sm:text-sm ${
                    active
                      ? "text-[#0b1e3d] dark:text-white"
                      : "text-slate-500 hover:text-[#0b1e3d] dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <span>
                    {cat}{" "}
                    <span className="font-mono-academic text-[11px] font-normal text-slate-400">
                      ({count})
                    </span>
                  </span>
                  {active && (
                    <motion.span
                      layoutId="gallery-cat-underline"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0b1e3d] dark:bg-sky-400"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Borderless Photographic Exhibition Grid (No White Footer Boxes) */}
        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visiblePhotos.map((photo) => {
              const indexInFiltered = filteredPhotos.findIndex((p) => p.id === photo.id);
              return (
                <motion.button
                  layout
                  key={photo.id}
                  type="button"
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setLightboxIndex(indexInFiltered)}
                  className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e40af]"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Cinematic Bottom Vignette Scrim + Direct Photo Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050d1c]/95 via-[#07152c]/35 to-transparent transition-opacity duration-300" />

                  <span className="absolute left-3 top-3 rounded-sm bg-[#0b1e3d]/85 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-200 backdrop-blur-xs">
                    {photo.category}
                  </span>

                  <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#0b1e3d] opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <h3 className="font-serif-academic text-base font-bold leading-snug">
                      {photo.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-blue-200/90">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {photo.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {photo.location}
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {selectedCategory === "All" && filteredPhotos.length > 9 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 border-b-2 border-[#0b1e3d] pb-1 text-sm font-bold text-[#0b1e3d] transition-colors hover:border-[#1e40af] hover:text-[#1e40af] dark:border-sky-400 dark:text-sky-300"
            >
              <ImageIcon className="h-4 w-4" />
              <span>
                {showAll
                  ? "Show Curated 9 Photographs"
                  : `View Complete Archive (${filteredPhotos.length} Photographs)`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-700 bg-[#081326] text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
                <div>
                  <span className="font-mono-academic text-xs text-sky-400">
                    {activePhoto.category} · {lightboxIndex + 1} / {filteredPhotos.length}
                  </span>
                  <h4 className="font-serif-academic text-base font-bold sm:text-lg">
                    {activePhoto.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative flex max-h-[65vh] items-center justify-center bg-black">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.src}
                    src={activePhoto.src}
                    alt={activePhoto.title}
                    initial={prefersReducedMotion ? false : { opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0.4 }}
                    transition={{ duration: 0.2 }}
                    className="max-h-[63vh] w-auto max-w-full object-contain"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-slate-950/80 p-2.5 text-white transition-colors hover:bg-slate-900"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-slate-950/80 p-2.5 text-white transition-colors hover:bg-slate-900"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="border-t border-slate-800 px-5 py-3.5 text-sm text-slate-200">
                <p>{activePhoto.caption}</p>
                <p className="mt-1 font-mono-academic text-xs text-slate-400">
                  {activePhoto.date} · {activePhoto.location}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
