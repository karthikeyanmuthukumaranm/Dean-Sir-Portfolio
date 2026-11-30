"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Building2, Check, Copy, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";
import { FadeIn, SectionHeader } from "./MotionPrimitives";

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
      className="h-5 w-5"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [campus, setCampus] = useState<"takshashila" | "annamalai">("takshashila");

  const digits = profile.mobile.replace(/[^0-9]/g, "");

  const copyText = async (val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedEmail(val);
      setTimeout(() => setCopiedEmail((c) => (c === val ? null : c)), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const mapConfig =
    campus === "takshashila"
      ? {
          label: "Takshashila University, Ongur, Tindivanam – 604 305",
          link: "https://maps.google.com/?q=Takshashila+University+Ongur+Tindivanam+604305",
          embed:
            "https://maps.google.com/maps?q=Takshashila%20University%2C%20Ongur%2C%20Tindivanam%20604305&t=&z=13&ie=UTF8&iwloc=&output=embed",
        }
      : {
          label: "Annamalai University, Chidambaram – 608 002",
          link: "https://maps.google.com/?q=Annamalai+University+Annamalai+Nagar+Chidambaram+608002",
          embed:
            "https://maps.google.com/maps?q=Annamalai%20University%2C%20Annamalai%20Nagar%2C%20Chidambaram%20608002&t=&z=14&ie=UTF8&iwloc=&output=embed",
        };

  return (
    <section id="contact" className="bg-white py-16 sm:py-22 dark:bg-[#060f1e]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="09"
          eyebrow="Correspondence"
          title="Contact & University Offices"
          description="Official contact details at Takshashila University (Current Dean Office) and Annamalai University affiliation, with instant WhatsApp, Phone, and Email access."
        />

        {/* Open Architectural Correspondence Split (Hairline Dividers — No Form) */}
        <div className="grid grid-cols-1 gap-12 border-t border-slate-200 pt-8 lg:grid-cols-12 dark:border-slate-800">
          {/* Left 6 Columns: Direct Office & Email Ledger */}
          <FadeIn className="divide-y divide-slate-200 lg:col-span-6 dark:divide-slate-800">
            <div className="pb-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <Building2 className="h-4.5 w-4.5 text-[#1e40af] dark:text-sky-400" />
                <h3 className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-white">
                  Current University Office
                </h3>
                <span className="rounded-sm bg-amber-100/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
                  Takshashila University
                </span>
              </div>
              <address className="mt-2.5 not-italic text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {profile.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div className="py-5 text-xs text-slate-600 dark:text-slate-400">
              <p className="font-bold uppercase tracking-wider text-[#1e40af] dark:text-sky-400">
                Previous University Affiliation
              </p>
              <p className="mt-1 text-sm">{profile.annamalaiAddressLines.join(", ")}</p>
            </div>

            <div className="flex items-center gap-3 py-4">
              <Phone className="h-4 w-4 text-[#1e40af] dark:text-sky-400" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Mobile &amp; WhatsApp
                </p>
                <a
                  href={`tel:${profile.mobile}`}
                  className="text-sm font-semibold text-[#0b1e3d] hover:underline dark:text-white"
                >
                  {profile.mobile}
                </a>
              </div>
            </div>

            {[...profile.emails, profile.conferenceEmail].map((email) => (
              <div key={email} className="flex items-center justify-between gap-3 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#1e40af] dark:text-sky-400" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {email === profile.conferenceEmail
                        ? "ICACIKDDA'2025 Conference Desk (TU)"
                        : "Official Email"}
                    </p>
                    <a
                      href={`mailto:${email}`}
                      className="block truncate text-sm font-semibold text-[#0b1e3d] hover:underline dark:text-white"
                    >
                      {email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(email)}
                  aria-label={`Copy ${email}`}
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#0b1e3d] dark:text-slate-400 dark:hover:text-white"
                >
                  {copiedEmail === email ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700 dark:text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            ))}

            <div className="pt-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Verified Academic &amp; Institutional Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {profile.socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0b1e3d] underline-offset-4 hover:text-[#1e40af] hover:underline dark:text-sky-300"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right 6 Columns: Direct Circular Channels + Campus Map Switcher */}
          <FadeIn
            delay={0.08}
            className="space-y-8 border-t border-slate-200 pt-8 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 dark:border-slate-800"
          >
            <div>
              <h3 className="font-serif-academic text-xl font-bold text-[#0b1e3d] dark:text-white">
                Direct Connect Channels
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Reach Dr. K. Seetharaman directly via WhatsApp, Telephone, or Official Email (also
                pinned at the bottom-right corner across the site).
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-6">
                <a
                  href={`https://wa.me/${digits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-sm font-semibold text-[#0b1e3d] dark:text-white"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md shadow-emerald-600/25 transition-transform group-hover:scale-105">
                    <WhatsAppBubbleIcon />
                  </span>
                  <span>WhatsApp</span>
                </a>

                <a
                  href={`tel:${profile.mobile}`}
                  className="group inline-flex items-center gap-3 text-sm font-semibold text-[#0b1e3d] dark:text-white"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#65a30d] bg-white text-[#4d7c0f] shadow-xs transition-transform group-hover:scale-105 dark:border-[#a3e635] dark:bg-transparent dark:text-[#bef264]">
                    <Phone className="h-4.5 w-4.5" />
                  </span>
                  <span>Call Office</span>
                </a>

                <a
                  href={`mailto:${profile.emails[1]}`}
                  className="group inline-flex items-center gap-3 text-sm font-semibold text-[#0b1e3d] dark:text-white"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#1e40af] bg-[#0b1e3d] text-white shadow-md shadow-[#0b1e3d]/20 transition-transform group-hover:scale-105 dark:border-sky-400 dark:bg-sky-600">
                    <Mail className="h-4.5 w-4.5" />
                  </span>
                  <span>Send Email</span>
                </a>
              </div>
            </div>

            {/* Campus Map with Underline Switcher */}
            <div className="border-t border-slate-200 pt-6 dark:border-slate-800">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setCampus("takshashila")}
                    className={`border-b-2 pb-1 text-xs font-bold transition-colors ${
                      campus === "takshashila"
                        ? "border-[#0b1e3d] text-[#0b1e3d] dark:border-sky-400 dark:text-sky-300"
                        : "border-transparent text-slate-500 hover:text-[#0b1e3d] dark:text-slate-400"
                    }`}
                  >
                    Takshashila University
                  </button>
                  <button
                    type="button"
                    onClick={() => setCampus("annamalai")}
                    className={`border-b-2 pb-1 text-xs font-bold transition-colors ${
                      campus === "annamalai"
                        ? "border-[#0b1e3d] text-[#0b1e3d] dark:border-sky-400 dark:text-sky-300"
                        : "border-transparent text-slate-500 hover:text-[#0b1e3d] dark:text-slate-400"
                    }`}
                  >
                    Annamalai University
                  </button>
                </div>

                <a
                  href={mapConfig.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e40af] hover:underline dark:text-sky-400"
                >
                  <MapPin className="h-3 w-3" />
                  <span>Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={campus}
                  initial={prefersReducedMotion ? false : { opacity: 0.5 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0.5 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
                >
                  <iframe
                    title={mapConfig.label}
                    src={mapConfig.embed}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-72 w-full border-0 sm:h-80"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
