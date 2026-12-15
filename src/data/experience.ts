export type StackGroup = { label: string; items: string[] };

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  achievements: string[];
  stackGroups: StackGroup[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Automation Test Engineer",
    company: "Accenture · Client: Barclays (Banking)",
    period: "Jun 2024 – Present",
    location: "Pune, India",
    summary:
      "Designing and scaling Playwright + TypeScript automation frameworks for enterprise Banking workflows — Payments, Accounts, Portfolio, and Trading — with AI-assisted test generation, API automation, and CI-integrated regression pipelines.",
    achievements: [
      "Designed and maintained a scalable Playwright + TypeScript automation framework using Page Object Model (POM), achieving clean separation of test logic and UI interactions and reducing manual testing effort by 50%.",
      "Automated 30+ smoke, sanity, regression, and functional test scripts covering critical modules including Payments, Accounts, Portfolio, and Trading.",
      "Built API test suites using Postman — validated JSON responses, status codes, authentication flows, and data integrity for business-critical services.",
      "Integrated automated test suites into GitHub Actions CI/CD pipelines via YAML, reducing UAT defect leakage by 30% and enabling faster deployments.",
      "Implemented Playwright auto-wait and built-in assertions to eliminate flaky tests across Chrome, Firefox, and WebKit; configured Playwright HTML reports with Trace Viewer for rapid root cause analysis on CI failures.",
      "Leveraged AI tools (Claude, ChatGPT, GitHub Copilot) to auto-generate half of all test case scripts, cutting scripting time by 50% and accelerating defect triage with AI-assisted log analysis.",
      "Participated actively in Agile/Scrum ceremonies — sprint planning, daily standups, and retrospectives; mapped test cases to user stories and maintained defect tracking in JIRA.",
    ],
    stackGroups: [
      { label: "Automation", items: ["Playwright", "Selenium", "JMeter"] },
      { label: "Languages", items: ["TypeScript", "JavaScript", "Java", "Python"] },
      { label: "API", items: ["Postman", "REST APIs"] },
      { label: "Database", items: ["MySQL"] },
      { label: "CI/CD", items: ["GitHub Actions", "Jenkins", "Git"] },
      { label: "AI Tools", items: ["Claude Code", "ChatGPT", "GitHub Copilot"] },
    ],
  },
];
