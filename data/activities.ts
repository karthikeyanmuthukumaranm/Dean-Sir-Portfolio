export interface EditorialRole {
  role: string;
  journal: string;
  publisher: string;
}

export interface ReviewerJournal {
  journal: string;
  publisher: string;
  recognition?: string;
}

export interface SocietyMembership {
  grade: string;
  society: string;
  membershipNo?: string;
  region: string;
}

export interface SupervisedScholar {
  degree: "Ph.D." | "M.Phil.";
  status: "Awarded" | "Enrolled";
  scholar: string;
  registrationNo?: string;
  thesisTitle: string;
  university: string;
  date: string;
}

export interface BoardOfStudiesRole {
  role: string;
  institution: string;
  period: string;
  nomineeNote?: string;
}

export interface CommitteeRole {
  role: string;
  event: string;
  organizer: string;
  date: string;
  location: string;
}

export interface TalkEntry {
  category:
    | "Keynote Address"
    | "Session Chair"
    | "Invited Talk"
    | "Special Lecture"
    | "All India Radio"
    | "Public Outreach";
  title: string;
  event: string;
  venue: string;
  date: string;
}

export interface InternationalVisit {
  country: string;
  period: string;
  purpose: string;
  host: string;
}

export const editorialBoard: EditorialRole[] = [
  {
    role: "Guest Editor (ICACIKDDA’2025)",
    journal:
      "International Conference on Advancements in Computational Intelligence for Knowledge Discovery & Diverse Applications (Springer Book Series / Ethics Press)",
    publisher: "Takshashila University, Tamil Nadu, India (June 13–14, 2025)",
  },
  {
    role: "Associate Editor",
    journal: "Aloy Journal of Soft Computing and Applications (AJSCA)",
    publisher: "Aloy Publishers, New Mexico, USA",
  },
  {
    role: "Editorial Board Member",
    journal: "International Journal of Information Technology and Management Sciences",
    publisher: "Intellect Research Publications, Chennai, Tamil Nadu, India",
  },
  {
    role: "Editorial Board Member",
    journal:
      "Scientific Board of Computer, Electrical & Electronic Engineers — International Conference on Emerging Trends in Engineering and Technology",
    publisher: "International Institute of Engineers (IIE), Thailand (December 7–8, 2013)",
  },
];

export const reviewerJournals: ReviewerJournal[] = [
  {
    journal: "Pattern Recognition",
    publisher: "Elsevier",
    recognition: "Best Reviewer & Meritorious Certificate",
  },
  {
    journal: "Swarm and Evolutionary Computation",
    publisher: "Elsevier",
    recognition: "Best Reviewer & Meritorious Certificate",
  },
  {
    journal: "Knowledge-Based Systems",
    publisher: "Elsevier",
    recognition: "Best Reviewer & Meritorious Certificate",
  },
  {
    journal: "Computers and Electronics in Agriculture",
    publisher: "Elsevier",
    recognition: "Best Reviewer & Meritorious Certificate",
  },
  {
    journal: "Engineering Applications of Artificial Intelligence",
    publisher: "Elsevier",
    recognition: "Best Reviewer & Meritorious Certificate",
  },
  {
    journal: "IEEE Transactions on Pattern Analysis and Machine Intelligence",
    publisher: "IEEE",
  },
  {
    journal: "IEEE Access",
    publisher: "IEEE",
  },
  {
    journal: "IET Image Processing",
    publisher: "IET",
  },
  {
    journal: "Journal of Signal and Information Processing",
    publisher: "Scientific Research Publishing",
  },
];

export const doctoralCommitteeUniversities: string[] = [
  "Takshashila University, Ongur, Tindivanam, Tamil Nadu (Academic Council & Research Supervision)",
  "Anna University – Chennai, Chennai, Tamil Nadu, India",
  "SASTRA University, Thanjavur, Tamil Nadu, India",
  "PRIST University, Thanjavur, Tamil Nadu, India",
  "Karpagam University, Coimbatore, Tamil Nadu, India",
  "VIT University, Vellore, Tamil Nadu, India",
];

export const thesisEvaluationUniversities: string[] = [
  "Pondicherry Central University, Pondicherry",
  "Yogi Vemana University, Andhra Pradesh",
  "Manonmaniam Sundaranar University, Tirunelveli",
  "Bharathiar University, Coimbatore",
  "Anna University, Chennai",
  "Madurai Kamaraj University, Madurai",
];

export const boardOfStudies: BoardOfStudiesRole[] = [
  {
    role: "Member – Academic Council & Dean (R & A)",
    institution: "Takshashila University, Ongur, Tindivanam Taluk, Villupuram District",
    period: "February 2025 – Present",
  },
  {
    role: "Chairman – Board of Studies",
    institution: "Department of Computer & Information Science, Annamalai University, Annamalai Nagar",
    period: "November 2021 – April 2023",
  },
  {
    role: "Member – Board of Studies",
    institution: "Department of Computer & Information Science, Annamalai University, Annamalai Nagar",
    period: "July 2017 – May 2021",
  },
  {
    role: "Member – Board of Studies",
    institution: "Department of Information Technology, Manonmaniam Sundaranar University, Tirunelveli",
    period: "August 2018 – July 2021",
  },
  {
    role: "Member – Board of Studies",
    institution: "SNR and Sons College of Arts and Science, Coimbatore",
    period: "July 2013 – June 2015",
    nomineeNote: "Bharathiar University Nominee",
  },
  {
    role: "Member – Board of Studies",
    institution: "St. Joseph's College of Arts & Science, Cuddalore",
    period: "July 2012 – June 2015",
    nomineeNote: "Thiruvalluvar University Nominee",
  },
  {
    role: "Convener – Board of Studies (Ad hoc)",
    institution: "P.G. Diploma Programmes in Engineering Discipline, Bharathidasan University, Tiruchirapalli",
    period: "2013",
  },
  {
    role: "Member – Board of Studies",
    institution: "Computer Science & Engineering, Annamalai University, Annamalai Nagar",
    period: "July 2007 – June 2015",
  },
  {
    role: "Member – Board of Studies",
    institution: "AVC College of Arts & Science, Mayiladuthurai",
    period: "July 2008 – June 2011",
    nomineeNote: "Bharathidasan University Nominee",
  },
];

export const advisoryCommittees: CommitteeRole[] = [
  {
    role: "Organizing Secretary",
    event:
      "International Conference on Advancements in Computational Intelligence for Knowledge Discovery & Diverse Applications (ICACIKDDA’2025)",
    organizer: "Takshashila University",
    date: "June 13–14, 2025",
    location: "Ongur, Tindivanam, Tamil Nadu, India",
  },
  {
    role: "Technical Committee",
    event: "International Workshop on Pattern Recognition",
    organizer: "SPIE",
    date: "May 11–13, 2016",
    location: "Tokyo, Japan",
  },
  {
    role: "Advisory Committee",
    event: "National Conference on Systems, Computation, Automation and Networking",
    organizer: "Manakula Vinayagar Institute of Technology",
    date: "March 6, 2015",
    location: "Puducherry, India",
  },
  {
    role: "Technical Committee",
    event: "Science One International Conference on Environmental Sciences (ICES-2014)",
    organizer: "Science Alert Conferences",
    date: "January 21–23, 2014",
    location: "Deira Dubai, UAE",
  },
  {
    role: "Advisory Committee",
    event: "UGC Sponsored National Conference on Advances in Computer Science and Information Technology",
    organizer: "Yashwantrao Mohite College, Bharati Vidyapeeth Deemed University",
    date: "September 27–28, 2013",
    location: "Pune, India",
  },
  {
    role: "Technical Committee",
    event: "International Conference on Computational Intelligence & Information Technology (ICCIIT-2012)",
    organizer: "Department of Computer Science & Engineering",
    date: "March 2–3, 2012",
    location: "Coimbatore, Tamil Nadu, India",
  },
  {
    role: "Committee Member",
    event: "International Conference on Emerging Technology Trends in Advanced Engineering Research",
    organizer: "Baselios Mathews II College of Engineering",
    date: "February 20–21, 2012",
    location: "Kollam, Kerala, India",
  },
];

export const professionalSocieties: SocietyMembership[] = [
  {
    grade: "Fellow",
    society: "The Institution of Electronics and Telecommunication Engineers (IETE)",
    membershipNo: "F503942",
    region: "India",
  },
  {
    grade: "Life Member",
    society: "Indian Society for Technical Education (ISTE)",
    membershipNo: "137657",
    region: "India",
  },
  {
    grade: "Member",
    society: "Institute of Electrical and Electronics Engineers (IEEE)",
    membershipNo: "90336508",
    region: "USA",
  },
  {
    grade: "Member",
    society: "Association for Computing Machinery (ACM)",
    membershipNo: "1826449",
    region: "USA",
  },
  {
    grade: "Member",
    society: "International Association of Engineers (IAENG)",
    membershipNo: "63749",
    region: "Japan",
  },
  {
    grade: "Member",
    society: "Indian Science Congress Association",
    region: "India",
  },
  {
    grade: "Active Member",
    society: "Computer Society of India (CSI)",
    region: "India",
  },
];

export const supervisedScholars: SupervisedScholar[] = [
  // Enrolled Ph.D. Scholars at Takshashila University (II Batch, verified from takshashilauniv.ac.in)
  {
    degree: "Ph.D.",
    status: "Enrolled",
    scholar: "Aswin A",
    registrationNo: "TU6D232009",
    thesisTitle:
      "An Updated Building Convolutional Neural Network Parameters using Deep Neuro – Fuzzy System for the Croup Cough Classification Problem",
    university: "Takshashila University",
    date: "Enrolled (Batch II)",
  },
  {
    degree: "Ph.D.",
    status: "Enrolled",
    scholar: "Latha K",
    registrationNo: "TU6D232013",
    thesisTitle:
      "Deep NIDS: A novel model for intrusion detection system in networks security by using deep learning technique (Intelligent Edge Computing Platform – IoT with Machine Learning)",
    university: "Takshashila University",
    date: "Enrolled (Batch II)",
  },
  {
    degree: "Ph.D.",
    status: "Enrolled",
    scholar: "Santhosh Kumar C",
    registrationNo: "TU6D232015",
    thesisTitle:
      "Artificial Intelligence and Block Chain Integration for Decentralized Cloud Storage with Secure Deduplication and Real-Time Load Balancing",
    university: "Takshashila University",
    date: "Enrolled (Batch II)",
  },
  {
    degree: "Ph.D.",
    status: "Enrolled",
    scholar: "Sujatha V",
    registrationNo: "TU6D232016",
    thesisTitle:
      "Artificial Intelligence in E-Learning Accessibility with Innovative Approaches on Assessment and Identify the Inclusivity for Disabled Learners",
    university: "Takshashila University",
    date: "Enrolled (Batch II)",
  },
  // Awarded Ph.D. Scholars at Annamalai University
  {
    degree: "Ph.D.",
    status: "Awarded",
    scholar: "Mr. T. Mahendran",
    thesisTitle:
      "A Study on Early Stage Detection of Disease on Banana Plant Using Statistical Methods Based Machine Learning",
    university: "Annamalai University",
    date: "May 2023",
  },
  {
    degree: "Ph.D.",
    status: "Awarded",
    scholar: "Mr. B. Sathiyaprasad",
    thesisTitle:
      "Certain Investigation of Image Ontology and Unsupervised Learning for Intelligent Automatic Video Retrieval",
    university: "Annamalai University",
    date: "April 2023",
  },
  {
    degree: "Ph.D.",
    status: "Awarded",
    scholar: "Mr. B. Satheeshkumar",
    thesisTitle: "A Framework for Video Retrieval Using Statistical Methods and Deep Learning",
    university: "Annamalai University",
    date: "April 2023",
  },
  {
    degree: "Ph.D.",
    status: "Awarded",
    scholar: "Ms. R. S. Amutha",
    thesisTitle:
      "Cyber Security Aspects of System for Time Synchronisation Across National Communication Networks Using Cyber Physical Framework",
    university: "Annamalai University",
    date: "January 2023",
  },
  {
    degree: "Ph.D.",
    status: "Awarded",
    scholar: "Mr. E. Christopher Siddharth",
    thesisTitle:
      "A Context and QoS Aware Middleware Framework Based on Ontology and Swarm Intelligence for Effective Web Service Discovery",
    university: "Annamalai University",
    date: "December 2022",
  },
  {
    degree: "Ph.D.",
    status: "Awarded",
    scholar: "Ms. M. Vasanthi",
    thesisTitle: "Face Recognition Using Statistical Method-based Texture and Shape Features",
    university: "Annamalai University",
    date: "July 2022",
  },
  {
    degree: "Ph.D.",
    status: "Awarded",
    scholar: "Mr. W. T. Chembian",
    thesisTitle:
      "Multispectral Satellite Image Retrieval Using Probabilistic Distribution-based Approach",
    university: "Annamalai University",
    date: "September 2020",
  },
  {
    degree: "Ph.D.",
    status: "Awarded",
    scholar: "Ms. M. Thillaikarasi",
    thesisTitle:
      "An Improved Model for Software Testing Efficiency Using Test Case Prioritization and Statistical Fault Tolerance",
    university: "Annamalai University",
    date: "February 2017",
  },
  {
    degree: "Ph.D.",
    status: "Awarded",
    scholar: "Mr. S. Sathiamoorthy",
    thesisTitle:
      "Color Image Retrieval based on Full Range Gaussian Markov Random Field Model with Bayesian Approach",
    university: "Annamalai University",
    date: "March 2016",
  },
  {
    degree: "Ph.D.",
    status: "Awarded",
    scholar: "Mr. M. Jeya Karthic",
    thesisTitle: "A Scheme for Color Image Retrieval Based on Distance Measure and Test of Hypothesis",
    university: "Annamalai University",
    date: "January 2016",
  },
  {
    degree: "Ph.D.",
    status: "Awarded",
    scholar: "Mr. M. Kamarasan",
    thesisTitle:
      "Content-Based Image Retrieval Based on Statistical Methods Using Multi-resolution Features",
    university: "Annamalai University",
    date: "March 2015",
  },
  {
    degree: "Ph.D.",
    status: "Awarded",
    scholar: "Mr. R. Ragupathy",
    thesisTitle:
      "Improving the Performance of Iris Pattern Recognition using LDPC Code for Security Applications",
    university: "Annamalai University",
    date: "March 2014",
  },
  // Awarded M.Phil. Scholars at Annamalai University
  {
    degree: "M.Phil.",
    status: "Awarded",
    scholar: "Ms. V. Lakshmi",
    thesisTitle: "Rice Classification and Quality Analysis Using Deep Neural Network",
    university: "Annamalai University",
    date: "January 2023",
  },
  {
    degree: "M.Phil.",
    status: "Awarded",
    scholar: "Ms. D. Nageswari",
    thesisTitle:
      "CNN Approach for Classification, Identification and Quality Analysis of Peanut Pods Variety",
    university: "Annamalai University",
    date: "April 2020",
  },
  {
    degree: "M.Phil.",
    status: "Awarded",
    scholar: "Ms. A. N. Tamil Selvi",
    thesisTitle: "Stage-wise Classification of Melanoma Image Based on Multivariate Analysis",
    university: "Annamalai University",
    date: "September 2018",
  },
  {
    degree: "M.Phil.",
    status: "Awarded",
    scholar: "Ms. D. Meena",
    thesisTitle: "Colour Image Retrieval Based on Structural Equation Model",
    university: "Annamalai University",
    date: "September 2018",
  },
  {
    degree: "M.Phil.",
    status: "Awarded",
    scholar: "Ms. S. Devi",
    thesisTitle: "Fast Character Recognition System Using Expert System",
    university: "Annamalai University",
    date: "September 2008",
  },
  {
    degree: "M.Phil.",
    status: "Awarded",
    scholar: "Ms. R. Manimegalai",
    thesisTitle: "Robust Algorithm for Text Detection in Color Images",
    university: "Annamalai University",
    date: "September 2008",
  },
  {
    degree: "M.Phil.",
    status: "Awarded",
    scholar: "Mr. T. Nagarathinam",
    thesisTitle: "A Survey on Visual Data Mining",
    university: "Annamalai University",
    date: "September 2008",
  },
  {
    degree: "M.Phil.",
    status: "Awarded",
    scholar: "Mr. M. Gogula Shankar",
    thesisTitle: "Adhoc Network Formation and Message Communication between Bluetooth Devices",
    university: "Annamalai University",
    date: "July 2008",
  },
  {
    degree: "M.Phil.",
    status: "Awarded",
    scholar: "Mrs. D. Gomathi",
    thesisTitle: "Concepts of Distributed Parallel Processing on Image Retrieval",
    university: "Annamalai University",
    date: "July 2008",
  },
  {
    degree: "M.Phil.",
    status: "Awarded",
    scholar: "Mr. R. Ganapathy Raja",
    thesisTitle: "Statistical Based Morphological Image Processing and Comparative Study",
    university: "Annamalai University",
    date: "March 2008",
  },
];

export const teachingData = {
  summary:
    "Over 25 years of university teaching experience across Undergraduate, Postgraduate (MCA, M.Sc. Computer Science / IT / Software Engineering), and Research (M.Phil.) programmes at Annamalai University and Takshashila University, alongside designing 15+ university curriculums and serving as Question Paper Setter / Chairman for Alagappa University, Pondicherry Central University, Anna University, Bharathiar University, and St. Joseph's College.",
  levels: [
    {
      level: "M.Phil. Programme",
      courses: ["Research Methodology", "Digital Image Processing", "Neural Network"],
    },
    {
      level: "Post-Graduate Level (MCA / M.Sc.)",
      courses: [
        "Digital Image Processing",
        "System Software and Operating System",
        "Web Services",
        "System Analysis and Design",
        "Data Structures and Algorithms",
        "System Simulation and Modeling",
        "Data Mining and Warehousing",
        "Software Engineering",
        "Software Project Management",
      ],
    },
    {
      level: "Graduate Level",
      courses: [
        "Data Structure",
        "Computer Graphics",
        "Database Management Systems",
        "Object Oriented Programming",
      ],
    },
  ],
  curriculumDesigned: [
    {
      group: "Department Programmes (2015–2016)",
      programmes: [
        "M.Phil. in Computer Science",
        "Ph.D. in Computer Science",
        "Ph.D. in Computer Applications",
      ],
    },
    {
      group: "Distance Mode PG Diplomas (DDE)",
      programmes: [
        "P.G. Diploma in Data Mining (First university in India)",
        "P.G. Diploma in Cyber Security",
        "P.G. Diploma in Internet Technology",
        "P.G. Diploma in Mobile Computing",
      ],
    },
    {
      group: "Multimedia & Visual Computing Programmes",
      programmes: [
        "B.Sc. Multimedia",
        "B.Sc. Digital Media",
        "M.Sc. Visual Communication",
        "M.Sc. Graphics and Animation",
        "M.Sc. Mobile Gaming and Information Technology",
        "P.G. Diploma in Multimedia",
        "P.G. Diploma in Visual Effect",
        "P.G. Diploma in Animation",
      ],
    },
  ],
};

export const seminarsConducted = [
  {
    title:
      "International Conference on Advancements in Computational Intelligence for Knowledge Discovery & Diverse Applications (ICACIKDDA’2025) — Organizing Secretary",
    date: "13 & 14 June, 2025",
    venue: "Multipurpose Hall, Takshashila University, Ongur, Tindivanam, Tamil Nadu, INDIA",
  },
  {
    title: "National Level Seminar on Empirical Research Methods on Pattern Analysis",
    date: "8 & 9 April, 2010",
    venue: "Annamalai University, Annamalainagar, Tamil Nadu, INDIA",
  },
  {
    title: "National Level Workshop on Data Mining and Its Applications",
    date: "21 & 22 March, 2008",
    venue: "Annamalai University, Annamalainagar, Tamil Nadu, INDIA",
  },
];

export const seminarsAttended: string[] = [
  "TEQIP-III Sponsored First International Conference on Innovations and Challenges in Computing, Analytics, and Security, Pondicherry Engineering College, Puducherry (29–30 July 2020)",
  "International Conference on Computing Informatics & Networks (ICCIN-2020), Bhagwan Parshuram Institute of Technology, New Delhi (29–30 July 2020)",
  "International Conference on Emerging Current Trends in Computing and Expert Technology (COMET 2020), Panimalar Engineering College, Chennai (6–7 March 2020)",
  "International Conference on Intelligent Sustainable Systems (ICISS'17), SCAD Institute of Technology, Tamil Nadu (7–8 December 2017)",
  "International Annual Research Meet (ARM 2017) & VIRA 2017 Award Ceremony, Venus International Foundation (11 November 2017)",
  "International Conference on Graphics and Signal Processing (ICGSP 2017), Nanyang Technological University, Singapore (24–27 June 2017)",
  "Extension Event: Dissemination and Social Diffusion (DSD) of Innovation for Business Development, Annamalai University (28–29 December 2016)",
  "International Symposium on Electronics and Smart Devices (ISESD 2016), IEEE Section, Bandung, Indonesia (29–30 November 2016)",
  "Staff Training Programme on Competency Building and Complacency Enhancing, Annamalai University (10 March 2015)",
  "International Conference on Data Mining (AIRCC), Bangalore (13–14 September 2014)",
  "International Conference on Advanced Computing and Communication Systems, Sri Eswari College of Engineering, Coimbatore (19–21 December 2013)",
  "International Conference on Emerging Trends in Engineering and Technology, IIE, Phuket, Thailand (7–8 December 2013)",
  "International Conference on Recent Trends on Computer Applications, Hindustan College of Arts & Science, Chennai (27–28 September 2013)",
  "International Conference on Emerging Technological Trends in Advanced Engineering Research, Kollam, Kerala (20–21 February 2012)",
  "International Conference on Computer Applications, Techno Forum Group, Pondicherry (27–31 January 2012)",
  "National Seminar on Self Learning Material Development, DDE, Annamalai University (20–21 May 2011)",
  "International Conference on Signal and Image Processing Applications, IEEE Signal Processing Society, Kuala Lumpur, Malaysia (17–18 November 2009)",
  "94th Indian Science Congress, Indian Science Congress Association, Annamalai University (3–7 January 2007)",
  "National Seminar on Emerging Trends in Communication and Networking, St. Joseph's College of Arts & Science, Cuddalore (5–6 March 2005)",
  "UGC Sponsored National Conference on Recent Trends in Digital Image Processing and Its Applications, Yadava College, Madurai (28–29 October 2004)",
  "Workshop on Business Intelligence, Dept. of CSE (DDE), Annamalai University (7 April 2004)",
  "UGC Sponsored Refresher Course on Applications of Statistics in Computer Science and Social Science Research, Annamalai University (3–23 November 2003)",
  "UGC Sponsored National Symposium on Statistical Methods and Applications, Annamalai University (15–16 March 2002)",
  "National Conference on Recent Trends in Advanced Computing, National Engineering College & M.S. University, Kovilpatti (9–10 February 2001)",
];

export const talksAndLectures: TalkEntry[] = [
  {
    category: "Keynote Address",
    title: "Various Professional Academic Societies and Benefits of the Membership",
    event: "Inaugural Function of the Students Forum HEXA",
    venue: "Jawahar College of Science, Neyveli",
    date: "15 March 2018",
  },
  {
    category: "Keynote Address",
    title: "Big Data Analysis and Cloud Computing",
    event: "National Conference on Big Data Analysis and Cloud Computing",
    venue: "Periyar Government Arts College, Cuddalore",
    date: "27 August 2015",
  },
  {
    category: "Keynote Address",
    title: "Wireless and Network Security",
    event: "National Level Symposium on Wireless and Network Security",
    venue: "Rajiv Gandhi College of Engineering, Pondicherry",
    date: "3 September 2014",
  },
  {
    category: "Keynote Address",
    title: "Web Science and Technology",
    event: "National Conference on Web Science and Technology",
    venue: "PSG College of Arts and Science, Coimbatore",
    date: "October 2012",
  },
  {
    category: "Keynote Address",
    title: "Color Image Retrieval",
    event: "National Level Conference on Advances in Computer Technology",
    venue: "Anna University College of Engineering, Panruti",
    date: "27 September 2012",
  },
  {
    category: "Keynote Address",
    title: "Artificial Intelligence and Neural Networks",
    event: "National Level Conference on AI and Neural Networks",
    venue: "SRM University, Kattankulathur",
    date: "21–22 February 2008",
  },
  {
    category: "Session Chair",
    title: "Callida 2019 — State Level Intra-College Seminar",
    event: "Department of Information Technology",
    venue: "Misrimal Navajee Jain Engineering College, Chennai",
    date: "5 January 2019",
  },
  {
    category: "Session Chair",
    title: "Speech, Image, Audio/Acoustics, and Video Processing",
    event: "International Symposium on Electronics and Smart Devices (ISESD 2016)",
    venue: "IEEE Section, Bandung, Indonesia",
    date: "29–30 November 2016",
  },
  {
    category: "Session Chair",
    title: "Callida 2016 Ver. 2.0 & Callida 2016",
    event: "State Level Seminars",
    venue: "Misrimal Navajee Jain Engineering College, Chennai",
    date: "February & October 2016",
  },
  {
    category: "Session Chair",
    title: "National Conference on Recent Trends in Distributed Computing",
    event: "Department of Information Technology",
    venue: "Misrimal Navajee Jain Engineering College, Chennai",
    date: "28 March 2015",
  },
  {
    category: "Session Chair",
    title: "International Conference on Data Mining",
    event: "AIRCC Organisation",
    venue: "Bengaluru, India",
    date: "13–14 September 2014",
  },
  {
    category: "Session Chair",
    title: "International Conference on Emerging Technological Trends in Advanced Engineering Research",
    event: "Baselios Mathews II College of Engineering",
    venue: "Kollam, Kerala, India",
    date: "20–21 February 2012",
  },
  {
    category: "Special Lecture",
    title: "Role of ICT in Social Science Research",
    event: "ICSSR Funded 10-Day Research Methodology Course for M.Phil./Ph.D./PDF Scholars",
    venue: "Department of Population Studies, Annamalai University",
    date: "15–25 February 2021",
  },
  {
    category: "Special Lecture",
    title: "Current Trends of IT Field and Development of Cutting-Edge Technologies",
    event: "Department of Computer Applications",
    venue: "Arignar Anna Government Arts College, Villupuram",
    date: "9 January 2020",
  },
  {
    category: "Special Lecture",
    title: "Preparation of Funded Project Proposal Writing, Research Methodology & Scientific Writing",
    event: "Faculty Development Programme",
    venue: "Hindustan College of Arts and Science, Coimbatore",
    date: "8 September 2018",
  },
  {
    category: "Special Lecture",
    title: "Applications of Statistics in Data Analytics and Privacy Preservation",
    event: "AICTE Sponsored STTP on Privacy Preserving Data Analytics",
    venue: "Coimbatore Institute of Technology, Coimbatore",
    date: "2–8 January 2018",
  },
  {
    category: "Invited Talk",
    title: "Spectral Domain Analysis on Image Fusion",
    event: "ISTE Sponsored Training Programme on Advances on Spectral Domain Analysis",
    venue: "Department of Electrical Engineering, Annamalai University",
    date: "4–8 January 2016",
  },
  {
    category: "Special Lecture",
    title: "Turtle Graphics and Ray Tracing",
    event: "FDTP — CS 6504 Computer Graphics",
    venue: "University College of Engineering, Villupuram",
    date: "16 June 2016",
  },
  {
    category: "Invited Talk",
    title: "Research Issues in Image Processing and Data Mining & R&D Project Proposals",
    event: "CSI Sponsored National Seminar & R&D Cell Workshop",
    venue: "Manakula Vinayagar Institute of Technology, Puducherry",
    date: "3 December 2014",
  },
  {
    category: "Special Lecture",
    title: "Pervasive Computing",
    event: "Anna University Sponsored FDTP on Mobile and Pervasive Computing",
    venue: "Anna University Constituent College, Panruti",
    date: "15 June 2014",
  },
  {
    category: "Invited Talk",
    title: "Research Methodology on Computer Vision",
    event: "UGC Sponsored National Conference on Advances in CS & IT",
    venue: "Bharati Vidyapeeth Deemed University, Pune",
    date: "27–28 September 2013",
  },
  {
    category: "Special Lecture",
    title: "Research Methodology on Image Processing",
    event: "TEQIP Sponsored Faculty Development Programme",
    venue: "Anna University – Tiruchirapalli Campus",
    date: "25–31 July 2013",
  },
  {
    category: "Special Lecture",
    title: "Applications of Statistical Methods in Image Processing & Computer Applications",
    event: "National Level Workshops",
    venue: "Manonmaniam Sundaranar University, Tirunelveli",
    date: "11–15 March 2013",
  },
  {
    category: "Special Lecture",
    title: "Image Retrieval",
    event: "National Conference on Computer Vision",
    venue: "SNR Sons College of Arts and Science, Coimbatore",
    date: "October 2012",
  },
  {
    category: "Invited Talk",
    title: "Digital Image Processing & Statistical Pattern Recognition",
    event: "Guest Lectures for Faculty, Researchers & PG Students",
    venue: "Mailam Engineering College & AVC College of Arts & Science",
    date: "Feb & June 2011",
  },
  {
    category: "Invited Talk",
    title: "Research Methodology on Computer Science",
    event: "AICTE Sponsored Staff Development Programme on Mobile Ad-hoc Networking",
    venue: "M. Kumarasamy College of Engineering, Karur",
    date: "26 May 2010",
  },
  {
    category: "Special Lecture",
    title: "SPSS Applications in Social Science Research & Digital Image Processing",
    event: "National Seminar (SASTRA) & UGC Refresher Course (Bharathiar University)",
    venue: "Thanjavur & Coimbatore",
    date: "2007 – 2008",
  },
  {
    category: "All India Radio",
    title: "Digital Image Processing (Broadcast)",
    event: "All India Radio",
    venue: "Pondicherry (5:30 p.m.)",
    date: "26 May 2007",
  },
  {
    category: "All India Radio",
    title: "Digital Image Compression (Broadcast)",
    event: "All India Radio",
    venue: "Pondicherry (5:30 p.m.)",
    date: "14 May 2006",
  },
  {
    category: "Public Outreach",
    title: "Further Studies and Job Opportunities in Computer Science and IT Fields",
    event: "VETTRI NICHAYAM Career Guidance Programme (Daily Thanthi)",
    venue: "Kallakurichi (2012, 2013) & Villupuram (2011)",
    date: "2011 – 2013",
  },
];

export const internationalVisits: InternationalVisit[] = [
  {
    country: "United Kingdom",
    period: "08 July 2022 – 18 July 2022",
    purpose: "Faculty Exchange Programme and Signing an MoU with Ulster University",
    host: "Ulster University, Northern Ireland, United Kingdom",
  },
  {
    country: "Singapore",
    period: "23 June 2017 – 28 June 2017",
    purpose: "International Conference on Graphics and Signal Processing (ICGSP 2017)",
    host: "Nanyang Technological University (NTU), Singapore",
  },
  {
    country: "Singapore",
    period: "03 December 2016",
    purpose: "Academic & Personal Visit",
    host: "Nanyang Technological University (NTU), Singapore",
  },
  {
    country: "Indonesia",
    period: "28 November 2016 – 02 December 2016",
    purpose: "International Symposium on Electronics and Smart Devices (ISESD 2016) & Session Chair",
    host: "Institut Teknologi Bandung (ITB) & IEEE Section Indonesia",
  },
  {
    country: "Thailand",
    period: "06 December 2013 – 10 December 2013",
    purpose: "International Conference on Emerging Trends in Engineering and Technology",
    host: "International Institute of Engineers (IIE), Phuket, Thailand",
  },
  {
    country: "Malaysia",
    period: "17 November 2009 – 23 November 2009",
    purpose: "International Conference on Signal and Image Processing Applications (ICSIPA 2009)",
    host: "IEEE Signal Processing Society, Malaysia Section, Kuala Lumpur",
  },
];
