export interface PatentItem {
  id: string;
  title: string;
  applicationNumber: string;
  grantNumber: string;
  dateGranted: string;
  patentee: string;
  status: string;
}

export interface AchievementItem {
  id: string;
  category: "Award" | "Recognition" | "Research" | "Professional";
  title: string;
  organization: string;
  year: string;
  description: string;
}

export const patents: PatentItem[] = [
  {
    id: "patent-418134",
    title: "A Method of Retrieving Satellite Image",
    applicationNumber: "202241031679",
    grantNumber: "418134",
    dateGranted: "16/01/2023",
    patentee: "Annamalai University",
    status: "Granted",
  },
];

export const achievements: AchievementItem[] = [
  {
    id: "dean-takshashila-2025",
    category: "Professional",
    title: "Dean (Ranking & Accreditation) & Academic Council Member",
    organization: "Takshashila University, Ongur, Tindivanam, Tamil Nadu",
    year: "2025 – Present",
    description:
      "Appointed Professor in the School of Computational Engineering and Dean (R & A), serving on the Academic Council and leading ICACIKDDA’2025 as Organizing Secretary & Guest Editor.",
  },
  {
    id: "best-paper-iciss-2017",
    category: "Award",
    title: "Best Paper Award — ICISS 2017",
    organization:
      "International Conference on Intelligent Sustainable Systems (ICISS'17), SCAD Institute of Technology",
    year: "2017",
    description:
      'Awarded Best Paper for "Colour Image Retrieval Based on Mean Vector and Covariance Tests" (K. Seetharaman and B. Sathiyaprasad), pp. 627–632.',
  },
  {
    id: "elsevier-best-reviewer",
    category: "Recognition",
    title: "Elsevier Best Reviewer Recognition & Meritorious Certificates",
    organization: "Elsevier Editorial System",
    year: "Ongoing",
    description:
      "Recognized and appreciated as Best Reviewer with meritorious certificates across leading Elsevier journals including Pattern Recognition, Knowledge-Based Systems, Swarm and Evolutionary Computation, Computers and Electronics in Agriculture, and Engineering Applications of Artificial Intelligence.",
  },
  {
    id: "iete-fellowship",
    category: "Recognition",
    title: "Fellow of IETE (F503942)",
    organization: "The Institution of Electronics and Telecommunication Engineers (IETE), India",
    year: "Lifetime",
    description:
      "Conferred Fellow grade (Fellowship No. F503942) in recognition of sustained contributions to Computer Science, Signal/Image Processing, and engineering education.",
  },
  {
    id: "ulster-mou-2022",
    category: "Professional",
    title: "UK Faculty Exchange & International MoU with Ulster University",
    organization: "Ulster University, Northern Ireland, United Kingdom",
    year: "2022",
    description:
      "Visited the United Kingdom (08–18 July 2022) under the Faculty Exchange Programme and signed a Memorandum of Understanding (MoU) with Ulster University.",
  },
  {
    id: "frgmrf-stochastic-contribution",
    category: "Research",
    title: "Pioneered FRGMRF Stochastic Model & Texspectrum Descriptors",
    organization: "International Monograph & Elsevier/Springer Journals",
    year: "2007 – Present",
    description:
      "Formulated the Full Range Gaussian Markov Random Field (FRGMRF) and Full Range Autoregressive (FRAR) models with 4-parameter representation and 201-component texnum/texspectrum descriptors for texture analysis, edge detection, compression, and restoration.",
  },
  {
    id: "doctoral-mentorship",
    category: "Research",
    title: "12 Ph.D. & 10 M.Phil. Awarded (AU) + 4 Ph.D. Enrolled (TU)",
    organization: "Annamalai University & Takshashila University",
    year: "2008 – Present",
    description:
      "Guided 12 Ph.D. and 10 M.Phil. scholars to degree completion at Annamalai University, and currently supervising 4 enrolled Ph.D. scholars at Takshashila University across deep neuro-fuzzy healthcare AI, IoT intrusion detection, and blockchain cloud systems.",
  },
  {
    id: "first-data-mining-india",
    category: "Professional",
    title: "First University Data Mining Distance Programme in India",
    organization: "Directorate of Distance Education, Annamalai University",
    year: "2015 – 2016",
    description:
      "Designed and developed curricula for 15+ UG, PG, and PG Diploma programmes—including the P.G. Diploma in Data Mining, noted as the first university in India to offer Data Mining via distance education.",
  },
  {
    id: "air-broadcasts",
    category: "Professional",
    title: "All India Radio Expert Broadcasts",
    organization: "All India Radio, Pondicherry",
    year: "2006 – 2007",
    description:
      "Delivered public science radio talks on Digital Image Compression (14 May 2006) and Digital Image Processing (26 May 2007).",
  },
];
