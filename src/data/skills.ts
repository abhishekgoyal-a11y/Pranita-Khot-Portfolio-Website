export type SkillCategory = {
  id: string;
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "automation",
    title: "Test Automation",
    skills: ["Playwright", "Selenium", "Page Object Model", "JMeter"],
  },
  {
    id: "ai-qa",
    title: "AI & GenAI Tools",
    skills: [
      "Claude Code",
      "ChatGPT",
      "GitHub Copilot",
      "Prompt Engineering",
      "AI Test Generation",
    ],
  },
  {
    id: "api",
    title: "API Testing",
    skills: ["Postman", "REST APIs", "JSON Validation", "API Automation"],
  },
  {
    id: "cicd",
    title: "CI/CD & DevOps",
    skills: ["Git", "GitHub Actions", "Jenkins", "Continuous Integration"],
  },
  {
    id: "reporting",
    title: "Reporting & DB",
    skills: [
      "Extent Reports",
      "Playwright HTML Reporter",
      "Trace Viewer",
      "Screenshot Capture",
      "MySQL",
    ],
  },
  {
    id: "programming",
    title: "Programming",
    skills: ["Java", "TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    id: "testing-types",
    title: "Testing Types",
    skills: [
      "Regression",
      "Smoke",
      "Sanity",
      "Cross-Browser",
      "End-to-End",
      "Functional",
      "Integration",
    ],
  },
  {
    id: "methodologies",
    title: "Methodologies",
    skills: [
      "Agile",
      "Scrum",
      "JIRA",
      "Sprint Planning",
      "Test Case Design",
      "Defect Management",
      "SDLC",
      "STLC",
    ],
  },
];
