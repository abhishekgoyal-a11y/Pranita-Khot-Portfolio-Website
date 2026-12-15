export const personal = {
  name: "Pranita Khot",
  title: "Automation Test Engineer | Playwright · API · AI-Assisted QA",
  shortTitle: "Automation Test Engineer",
  location: "Pune, India",
  experience: "2+ years",
  email: "pranitakhot557@gmail.com",
  phone: "+91 9309744469",
  links: {
    linkedin: "https://www.linkedin.com/in/pranita-khot-179024221",
    github: "https://github.com/panuK30",
  },
  avatarPath: "/images/pranita.png",
  tagline:
    "Automation Test Engineer with 2+ years building scalable Playwright (JS/TS) frameworks for Banking and Finance domains. I pair hands-on API automation with AI tools — Claude, ChatGPT, and GitHub Copilot — to cut scripting time in half and accelerate defect triage.",
  about:
    "Results-driven Automation Test Engineer with 2+ years of experience designing Playwright + TypeScript frameworks using the Page Object Model for enterprise Banking applications. I own test automation end-to-end — from designing POM-based suites and API test flows in Postman, to integrating them into GitHub Actions CI/CD pipelines and leveraging AI tools to auto-generate half of all test scripts.",
  supportingTags: [
    "Playwright JS/TS",
    "API Automation",
    "Selenium",
    "Postman",
    "GitHub Actions",
    "AI-Assisted QA",
    "Banking Domain",
  ],
  resumePath: "/resume/Pranita-Khot-Resume.pdf",
} as const;

export type Personal = typeof personal;
