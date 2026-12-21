import type { Education } from "@/types";

// Ordered from the earliest to the latest stage of study.
export const education: Education[] = [
  {
    stage: "School",
    institution: "Kendriya Vidyalaya No. 2, Cuttack",
    short: "KV NO. 2",
    qualification: "10th - Matriculation",
    field: "School Education",
    board: "Central Board of Secondary Education (CBSE)",
    duration: "2006 - 2016",
    location: "Cuttack, Odisha",
    summary: "Ten years of schooling that built the foundation, from the first class through the Matriculation examination.",
    accent: "#fbbf24",
  },
  {
    stage: "Higher Secondary",
    institution: "Cuttack College, Nayabazar",
    short: "CUTTACK COLLEGE",
    qualification: "+2 - 12th Science",
    field: "Science Stream",
    board: "Council of Higher Secondary Education (CHSE), Odisha",
    duration: "2016 - 2018",
    location: "Nayabazar, Cuttack",
    summary: "Two years of science studies that prepared the way for an engineering degree.",
    accent: "#62a7ff",
  },
  {
    stage: "Engineering Degree",
    institution: "Ajay Binay Institute of Technology (ABIT)",
    short: "ABIT",
    qualification: "Bachelor of Technology (B.Tech)",
    field: "Electronics and Telecommunications Engineering",
    board: "Engineering degree program",
    duration: "2018 - 2022",
    location: "Cuttack, Odisha",
    summary: "Four years of engineering studies, with professional software development work starting in 2021 while still studying.",
    accent: "#9a78ff",
  },
];

export const certifications = [
  "React.js certification training",
  "GUI With Python",
  "Core Java",
  "Advance Java",
  "Online course on C++",
];
