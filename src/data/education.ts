export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date?: string;
};

export type Achievement = {
  title: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Technology (B.Tech) — Computer Science",
    institution: "Pimpri Chinchwad College of Engineering (PCCOE), Pune",
    period: "2020 – 2024",
    detail: "CGPA: 8.3 / 10.0",
  },
];

export const certifications: Certification[] = [
  {
    title: "Claude Certified Associate — Foundation",
    issuer: "Anthropic",
    date: "Oct 2026",
  },
  {
    title: "Claude Certified Developer — Foundation",
    issuer: "Anthropic",
    date: "Nov 2026",
  },
  {
    title: "Playwright Automation",
    issuer: "Accenture (Internal)",
  },
  {
    title: "Reinvention with Agentic AI",
    issuer: "Accenture (Internal)",
  },
  {
    title: "Machine Learning using Python",
    issuer: "Internshala",
  },
];

export const achievements: Achievement[] = [
  {
    title: "Star of the Month, Accenture",
    detail: "Recognised for innovative automated test solutions.",
  },
  {
    title: "CESA Member",
    detail: "Pimpri Chinchwad College of Engineering (PCCOE).",
  },
];
