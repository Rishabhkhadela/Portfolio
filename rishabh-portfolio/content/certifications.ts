export type Certification = {
  name: string;
  issuer?: string;
  year?: string;
};

export const certifications: Certification[] = [
  {
    name: "Data Analytics Simulation",
    issuer: "Deloitte (Forage)",
    year: "2024",
  },
  {
    name: "Generative AI Exchange Program",
    year: "2024",
  },
  {
    name: "Python & AI Certification",
    issuer: "Internzlearn",
    year: "2023",
  },
];

