export interface ResearchProject {
  id: string;
  title: string;
  fundingAgency: string;
  duration: string;
  role: string;
  fundingAmount: string;
  status: "Completed" | "Ongoing";
  description: string;
  highlights: string[];
}

export const projects: ResearchProject[] = [
  {
    id: "ugc-major-2013",
    title:
      "Multi-spectral Remote-sensing Color Image Retrieval based on a Full Range Gaussian Markov Random Field Model",
    fundingAgency: "University Grants Commission (UGC), India — Major Research Project",
    duration: "April 1, 2013 – March 31, 2016 (3 Years)",
    role: "Principal Investigator",
    fundingAmount: "Rs. 10,40,800/-",
    status: "Completed",
    description:
      "UGC-sponsored Major Research Project investigating stochastic Full Range Gaussian Markov Random Field (FRGMRF) modeling and statistical distance measures for accurate retrieval of multi-spectral remote-sensing color satellite imagery.",
    highlights: [
      "Developed FRGMRF stochastic framework for multi-spectral satellite imagery",
      "Led to SCI-indexed publications, doctoral research theses, and patented satellite image retrieval methodology",
      "Sponsored for a total grant of Rs. 10,40,800/- over three years",
    ],
  },
];
