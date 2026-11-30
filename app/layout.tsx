import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/source-serif-4";
import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL("https://kseetharaman.in"),
  title:
    "Dr. K. Seetharaman | Professor & Dean, Takshashila University · Former Professor, Annamalai University",
  description:
    "Academic portfolio of Dr. K. Seetharaman (M.Sc., M.S., Ph.D.), Professor & Dean (Ranking & Accreditation), School of Computational Engineering, Takshashila University, and former Professor at Annamalai University. Research in Statistical Pattern Recognition, Computer Vision, Machine Learning, and Big Data Analytics.",
  keywords: [
    "Dr. K. Seetharaman",
    "Takshashila University",
    "Dean Ranking and Accreditation",
    "Annamalai University",
    "Computer and Information Science",
    "Statistical Pattern Recognition",
    "Computer Vision",
    "Machine Learning",
    "FRGMRF",
    "ICACIKDDA 2025",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: "Dr. K. Seetharaman | Professor & Dean, Takshashila University",
    description: profile.shortIntro,
    type: "profile",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.designation,
    affiliation: [
      {
        "@type": "Organization",
        name: `${profile.department}, ${profile.university}`,
      },
      {
        "@type": "Organization",
        name: "Department of Computer and Information Science, Annamalai University",
      },
    ],
    email: profile.emails.map((e) => `mailto:${e}`),
    telephone: profile.mobile,
    url: "https://kseetharaman.in/",
    sameAs: profile.socialLinks.map((s) => s.url),
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white text-slate-800 antialiased transition-colors duration-300 dark:bg-[#060f1e] dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
