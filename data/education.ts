export interface EducationEntry {
  id: string;
  degree: string;
  fullTitle: string;
  institution: string;
  specialization: string;
  year: string;
  verifiedDetailsNote?: string;
}

export const educationTimeline: EducationEntry[] = [
  {
    id: "phd",
    degree: "Ph.D.",
    fullTitle: "Doctor of Philosophy",
    institution: "Annamalai University (Institution details pending verification)",
    specialization: "Digital Image Processing",
    year: "Pending verification",
    verifiedDetailsNote:
      "Degree credential (Ph.D.) and specialization (Digital Image Processing) verified from kseetharaman.in; awarding institution and year marked for verification.",
  },
  {
    id: "ms",
    degree: "M.S.",
    fullTitle: "Master of Science (M.S.)",
    institution: "Pending verification",
    specialization: "Computer & Information Science (Pending verification)",
    year: "Pending verification",
    verifiedDetailsNote:
      "Degree credential (M.S.) listed on kseetharaman.in; institution, exact specialization, and completion year marked for verification.",
  },
  {
    id: "msc",
    degree: "M.Sc.",
    fullTitle: "Master of Science (M.Sc.)",
    institution: "Pending verification",
    specialization: "Pending verification",
    year: "Pending verification",
    verifiedDetailsNote:
      "Degree credential (M.Sc.) listed on kseetharaman.in; institution, exact specialization, and completion year marked for verification.",
  },
];
