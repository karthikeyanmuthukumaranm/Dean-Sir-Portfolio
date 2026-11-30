import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";

const footerLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Research", href: "/#research" },
  { label: "Qualifications", href: "/#education" },
  { label: "Publications", href: "/publications" },
  { label: "Projects", href: "/#projects" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Activities", href: "/activities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Printable CV", href: "/cv" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#07152b] text-slate-300 dark:border-slate-800 dark:bg-[#040a14] print:hidden">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h3 className="font-serif-academic text-xl font-bold text-white">{profile.name}</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-sky-300">
              {profile.designation} · {profile.credentials}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
              {profile.department}, {profile.university}, Ongur, Tindivanam. Previously Professor of
              Computer &amp; Information Science at Annamalai University (2007–2025).
            </p>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-300">
              Navigation
            </h4>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-300">
              Current Office
            </h4>
            <div className="mt-3 space-y-2 text-xs">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                <span>
                  Takshashila University, Ongur, Tindivanam Taluk – 604 305, Tamil Nadu, India
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                <a href={`tel:${profile.mobile}`} className="hover:text-white">
                  {profile.mobile}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                <a href={`mailto:${profile.emails[1]}`} className="hover:text-white">
                  {profile.emails[1]}
                </a>
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {profile.socialLinks.slice(0, 3).map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border border-slate-700 px-2.5 py-1 text-[11px] text-slate-200 hover:border-sky-400 hover:text-white"
                >
                  <span>{link.name}</span>
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name} · Takshashila University. Verified from{" "}
            <a
              href="https://kseetharaman.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-300 hover:underline"
            >
              kseetharaman.in
            </a>{" "}
            &amp;{" "}
            <a
              href="https://takshashilauniv.ac.in/academic-council/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-300 hover:underline"
            >
              takshashilauniv.ac.in
            </a>
            .
          </p>
          <p>School of Computational Engineering</p>
        </div>
      </div>
    </footer>
  );
}
