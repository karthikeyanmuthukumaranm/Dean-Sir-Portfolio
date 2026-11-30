"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";

function WhatsAppBubbleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-6 w-6"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function FloatingContactDock() {
  const prefersReducedMotion = useReducedMotion();
  const digits = profile.mobile.replace(/[^0-9]/g, "");

  return (
    <aside
      aria-label="Quick Contact Actions"
      className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3 sm:right-6 print:hidden"
    >
      {/* WhatsApp Circular Button */}
      <motion.a
        href={`https://wa.me/${digits}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp (${profile.mobile})`}
        title={`WhatsApp: ${profile.mobile}`}
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.09 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-600/30 transition-shadow hover:shadow-xl hover:shadow-emerald-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-lg bg-[#0b1e3d] px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block dark:bg-slate-900">
          WhatsApp
        </span>
        <WhatsAppBubbleIcon />
      </motion.a>

      {/* Phone Call Outlined Circular Button */}
      <motion.a
        href={`tel:${profile.mobile}`}
        aria-label={`Call ${profile.mobile}`}
        title={`Call: ${profile.mobile}`}
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.18 }}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.09 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#65a30d] bg-white/95 text-[#4d7c0f] shadow-lg backdrop-blur-xs transition-colors hover:bg-[#65a30d] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] dark:border-[#a3e635] dark:bg-[#071529]/90 dark:text-[#bef264] dark:hover:bg-[#84cc16] dark:hover:text-[#071529]"
      >
        <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-lg bg-[#0b1e3d] px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block dark:bg-slate-900">
          {profile.mobile}
        </span>
        <Phone className="h-5 w-5" />
      </motion.a>

      {/* Mail Circular Button */}
      <motion.a
        href={`mailto:${profile.emails[1]}`}
        aria-label={`Email ${profile.emails[1]}`}
        title={`Email: ${profile.emails[1]}`}
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.26 }}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.09 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#1e40af] bg-[#0b1e3d] text-white shadow-lg shadow-[#0b1e3d]/30 transition-colors hover:bg-[#1e40af] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:border-sky-400 dark:bg-sky-600 dark:hover:bg-sky-500"
      >
        <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-lg bg-[#0b1e3d] px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block dark:bg-slate-900">
          Email {profile.emails[1]}
        </span>
        <Mail className="h-5 w-5" />
      </motion.a>
    </aside>
  );
}
