export interface SocialLink {
  name: string;
  label: string;
  url: string;
  handle?: string;
}

export interface ResearchDomain {
  id: string;
  title: string;
  iconName: "Eye" | "ScanSearch" | "Film" | "Database";
  articleBadge: string;
  description: string;
  topics: string[];
  venues: string[];
}

export interface ExperienceMetric {
  label: string;
  value: string;
  detail: string;
}

export interface CareerAppointment {
  id: string;
  institution: string;
  role: string;
  unit: string;
  period: string;
  location: string;
  status: "Current" | "Previous";
  highlights: string[];
}

export const profile = {
  name: "Dr. K. Seetharaman",
  fullNameWithInitial: "Dr. K. Seetharaman Krishnamoorthy",
  credentials: "M.Sc., M.S., Ph.D.",
  designation: "Professor & Dean (Ranking & Accreditation)",
  department: "School of Computational Engineering",
  university: "Takshashila University",
  previousAffiliation:
    "Former Professor, Dept. of Computer & Information Science, Annamalai University",
  addressLines: [
    "Office of the Dean (Ranking & Accreditation)",
    "School of Computational Engineering, Takshashila University",
    "Ongur, Tindivanam Taluk, Villupuram District – 604 305, Tamil Nadu, India",
  ],
  annamalaiAddressLines: [
    "Department of Computer & Information Science",
    "Annamalai University, Annamalai Nagar",
    "Chidambaram – 608 002, Tamil Nadu, India",
  ],
  mobile: "+91-9952654338",
  emails: ["kseethadde@yahoo.com", "kseethaddeau@gmail.com"],
  conferenceEmail: "intcon@takshashilauniv.ac.in",
  portraitImage: "/images/professor-portrait.jpg",
  bookCoverImage: "/images/book-cover.jpg",
  bookPreviewPdf: "/documents/Book-Preview.pdf",
  shortIntro:
    "Professor & Dean (Ranking & Accreditation) at Takshashila University and former Professor of Computer & Information Science at Annamalai University, with 30+ years of research in Statistical Pattern Recognition, Computer Vision, Machine Learning, and Big Data Analytics.",
  aboutParagraphs: [
    "Dr. K. Seetharaman currently serves as Professor in the School of Computational Engineering and Dean (Ranking & Accreditation / R & A) at Takshashila University, Ongur, Tindivanam, Tamil Nadu (joined February 2025), where he is also a Member of the Academic Council, Organizing Secretary and Guest Editor of ICACIKDDA’2025, and supervisor of enrolled doctoral researchers.",
    "Prior to his leadership role at Takshashila University, he served for over 17 years as Professor in the Department of Computer and Information Science at Annamalai University (from July 2007), where he guided 12 Ph.D. and 10 M.Phil. scholars to degree completion, led a UGC Major Research Project, designed 15+ university curriculums, and earned a granted Indian patent in satellite image retrieval.",
    "His primary research interests span Statistical Pattern Recognition, Scene Analysis, Computer Vision, Machine Learning, Artificial Intelligence, Big Data Analytics, Data Science, and Knowledge Discovery. He has published over 115 research articles across leading international journals and conference proceedings, seven international book chapters, and an international research monograph with LAMBERT Academic Publishing, Germany.",
    "He is recognized as a Best Reviewer by multiple Elsevier journals—including Pattern Recognition, Knowledge-Based Systems, Swarm and Evolutionary Computation, Computers and Electronics in Agriculture, and Engineering Applications of Artificial Intelligence—and is a Fellow of IETE, Life Member of ISTE, and active Member of IEEE, ACM, IAENG, CSI, and the Indian Science Congress Association.",
  ],
  careerAppointments: [
    {
      id: "takshashila",
      institution: "Takshashila University",
      role: "Professor & Dean (Ranking & Accreditation / R & A)",
      unit: "School of Computational Engineering · Member, Academic Council",
      period: "February 2025 – Present",
      location: "Ongur, Tindivanam Taluk, Villupuram – 604 305, Tamil Nadu, India",
      status: "Current",
      highlights: [
        "Member of the University Academic Council (takshashilauniv.ac.in/academic-council)",
        "Organizing Secretary & Guest Editor — ICACIKDDA’2025 International Conference (13–14 June 2025)",
        "Supervising 4 enrolled Ph.D. research scholars in Deep Neuro-Fuzzy Systems, IoT Edge Security, Blockchain Cloud Storage & Inclusive AI",
      ],
    },
    {
      id: "annamalai",
      institution: "Annamalai University",
      role: "Professor (Former Chairman, Board of Studies)",
      unit: "Department of Computer and Information Science",
      period: "July 2007 – 2025",
      location: "Annamalai Nagar, Chidambaram – 608 002, Tamil Nadu, India",
      status: "Previous",
      highlights: [
        "Guided 12 Ph.D. and 10 M.Phil. research scholars to degree completion (2008–2023)",
        "Principal Investigator for UGC Major Research Project (Rs. 10,40,800/-, 2013–2016) & Granted Indian Patent #418134",
        "Designed 15+ UG, PG, PG Diploma & Doctoral curriculums; signed international Faculty Exchange MoU with Ulster University, UK (2022)",
      ],
    },
  ] satisfies CareerAppointment[],
  experienceMetrics: [
    {
      label: "Research Experience",
      value: "30+ Years",
      detail: "Active research since 1992",
    },
    {
      label: "Teaching Experience",
      value: "25+ Years",
      detail: "UG, PG, M.Phil. & Ph.D. (25.6 yrs verified)",
    },
    {
      label: "Technical Experience",
      value: "7 Yrs 4 Mos",
      detail: "Systems & technical leadership",
    },
    {
      label: "Administrative Experience",
      value: "10+ Years",
      detail: "Dean R&A (TU) & BoS Chairman (AU)",
    },
    {
      label: "Curriculums Designed",
      value: "15+ Programmes",
      detail: "UG, PG, PG Diploma & Doctoral levels",
    },
  ] satisfies ExperienceMetric[],
  quickStats: [
    { label: "Articles Published", value: "115+" },
    { label: "Ph.D. Awarded + Enrolled", value: "12 + 4" },
    { label: "M.Phil. Scholars Guided", value: "10" },
    { label: "Granted Patent", value: "1" },
  ],
  socialLinks: [
    {
      name: "Google Scholar",
      label: "Google Scholar",
      url: "https://scholar.google.co.in/citations?user=_svuOL8AAAAJ&hl=en",
    },
    {
      name: "ResearchGate",
      label: "ResearchGate",
      url: "https://www.researchgate.net/profile/Dr_K_Seetharaman",
    },
    {
      name: "LinkedIn",
      label: "LinkedIn",
      url: "https://in.linkedin.com/pub/dr-k-seetharaman-krishnamoorthy/55/689/179",
    },
    {
      name: "YouTube",
      label: "YouTube",
      url: "https://www.youtube.com/channel/UC8HppK2fvLLCIHdPEUPA5DQ/feed",
    },
    {
      name: "Facebook",
      label: "Facebook",
      url: "https://www.facebook.com/pages/Dr-K-Seetharaman/1019692698058244",
    },
    {
      name: "Takshashila Academic Council",
      label: "Takshashila University Profile",
      url: "https://takshashilauniv.ac.in/academic-council/",
    },
  ] satisfies SocialLink[],
  orcidStatus: "Not published on source portfolio (pending verification)",
  researchDomains: [
    {
      id: "cv-ml",
      title: "Computer Vision & Machine Learning",
      iconName: "Eye",
      articleBadge: "20+ Articles",
      description:
        "Doctoral specialization in Digital Image Processing focusing on stochastic random field models, near-lossless compression, edge extraction, image restoration, and deep neural architectures.",
      topics: [
        "Image Compression",
        "Edge Detection",
        "Image Restoration & Inpainting",
        "Texture Analysis (FRGMRF / FRAR)",
        "Convolutional & Recurrent Neural Networks",
      ],
      venues: ["Elsevier", "Springer Nature", "Taylor & Francis"],
    },
    {
      id: "pattern-medical",
      title: "Pattern Recognition & Medical Image Analysis",
      iconName: "ScanSearch",
      articleBadge: "40+ Articles",
      description:
        "Statistical and deep-learning methods for feature extraction, clustering, biometric authentication, and clinical diagnostics including cancer, melanoma, COVID-19, croup cough neuro-fuzzy classification, and neuroimaging.",
      topics: [
        "Feature Extraction & Classification",
        "Iris & Face Biometrics",
        "Melanoma & Cancer Detection",
        "Alzheimer's & MRI-PET Fusion",
        "Deep Neuro-Fuzzy Healthcare AI",
      ],
      venues: ["ScienceDirect", "Springer Nature", "Elsevier"],
    },
    {
      id: "image-video-mining",
      title: "Image & Video Mining",
      iconName: "Film",
      articleBadge: "20+ Articles",
      description:
        "High-precision content-based image and video retrieval systems across general multimedia, medical surgical video, and multispectral remote-sensing satellite archives.",
      topics: [
        "Content-Based Image Retrieval (CBIR)",
        "Content-Based Video Retrieval (CBVR)",
        "Multispectral Satellite Imagery",
        "Image Ontology & Region-Based NN",
        "Likelihood Regression Segmentation",
      ],
      venues: ["ScienceDirect", "Springer", "IEEE Xplore"],
    },
    {
      id: "big-data-ai",
      title: "Big Data Analytics & Knowledge Discovery",
      iconName: "Database",
      articleBadge: "25+ Articles",
      description:
        "Statistical inference, data science, IoT-enabled agricultural intelligence, edge-IoT intrusion detection, blockchain cloud storage, and cyber-physical network security systems.",
      topics: [
        "Big Data Analytics & Data Mining",
        "Multivariate Statistical Hypothesis Tests",
        "IoT Crop Disease & Edge NIDS",
        "Blockchain Decentralized Cloud AI",
        "Cyber-Physical Time Synchronization",
      ],
      venues: ["SCI-Indexed Journals", "ScienceDirect", "Springer"],
    },
  ] satisfies ResearchDomain[],
};
