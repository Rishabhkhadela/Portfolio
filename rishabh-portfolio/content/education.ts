export type Education = {
  degree: string;
  field: string;
  institution: string;
  period: string;
  location?: string;
  gpa?: string;
};

export const education: Education[] = [
  {
    degree: "B.Tech",
    field: "Artificial Intelligence and Data Science",
    institution: "Sarvajanik College of Engineering and Technology",
    location: "Surat",
    period: "2022 – 2026",
    gpa: "CGPA: 8.89/10",
  },
];
