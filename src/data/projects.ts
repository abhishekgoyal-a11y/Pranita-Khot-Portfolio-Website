export type Project = {
  id: string;
  name: string;
  description: string;
  approach: string[];
  impact?: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "payments-automation",
    name: "Payments Workflow Automation",
    description:
      "End-to-end Playwright automation for the Barclays Payments module — validating payment initiation, authorization, and settlement flows across UI and API layers.",
    approach: [
      "Playwright + TypeScript POM framework for maintainable test logic",
      "Smoke, sanity, and regression suites covering critical payment flows",
      "API validation in Postman for payment service endpoints and auth flows",
      "Cross-browser execution across Chrome, Firefox, and WebKit",
      "GitHub Actions integration for every PR and nightly runs",
    ],
    impact:
      "Reduced manual regression effort by 50% and caught UAT defects earlier through CI-integrated runs.",
    tech: ["Playwright", "TypeScript", "Postman", "GitHub Actions"],
  },
  {
    id: "accounts-portfolio",
    name: "Accounts & Portfolio Module QA",
    description:
      "Automated functional and regression test coverage for the Accounts and Portfolio modules — validating customer account workflows, holdings, and portfolio state transitions.",
    approach: [
      "POM-based test design for Accounts and Portfolio UI journeys",
      "Playwright built-in assertions and auto-wait to eliminate flakiness",
      "Trace Viewer and HTML reporter for fast root cause analysis",
      "Test case mapping to user stories in JIRA for traceability",
    ],
    impact:
      "Enabled clean regression cycles with zero-flake runs and faster defect triage.",
    tech: ["Playwright", "TypeScript", "Page Object Model", "JIRA"],
  },
  {
    id: "trading-module",
    name: "Trading Module Automation",
    description:
      "Automation coverage for the Trading module — validating order placement, execution, and post-trade workflows across the Barclays trading surface.",
    approach: [
      "Scripted smoke and regression suites for order lifecycle",
      "API test coverage with JSON schema and status code validation",
      "AI-assisted script generation using Claude and GitHub Copilot",
      "CI integration via GitHub Actions YAML pipelines",
    ],
    impact:
      "Cut scripting time by 50% using AI-assisted generation and reduced UAT defect leakage by 30%.",
    tech: ["Playwright", "Postman", "Claude Code", "GitHub Copilot"],
  },
  {
    id: "api-automation-suite",
    name: "API Automation Suite",
    description:
      "Postman-driven API test suites validating JSON responses, status codes, authentication flows, and data integrity for business-critical services.",
    approach: [
      "REST API test design covering positive and negative paths",
      "JSON response and schema validation with assertions",
      "Status code, header, and authentication flow verification",
      "Collection runs integrated into CI pipelines",
    ],
    impact:
      "Shifted defect detection left and reduced regression dependency on UI-only runs.",
    tech: ["Postman", "REST APIs", "JSON Validation"],
  },
  {
    id: "ai-assisted-qa",
    name: "AI-Assisted Test Generation",
    description:
      "Leveraged Claude, ChatGPT, and GitHub Copilot to auto-generate test cases, boilerplate automation, and assist with failure triage on CI runs.",
    approach: [
      "Prompt-engineered test case generation from requirements and user stories",
      "AI-assisted Page Object and automation script scaffolding",
      "AI-powered log and stack-trace analysis for faster defect triage",
      "Human-in-the-loop review to validate AI-generated test logic",
    ],
    impact:
      "Auto-generated half of all test scripts — cutting scripting time by 50% and accelerating triage.",
    tech: ["Claude Code", "ChatGPT", "GitHub Copilot", "Prompt Engineering"],
  },
  {
    id: "ci-integration",
    name: "CI/CD Pipeline Integration",
    description:
      "GitHub Actions YAML pipelines executing Playwright regression suites on every PR and nightly — with HTML reports and Trace Viewer artifacts.",
    approach: [
      "YAML workflow design for Playwright test execution in CI",
      "Parallel test execution across browser projects",
      "HTML report and Trace Viewer artifact upload for CI failure debugging",
      "Status checks blocking PR merges on regression failures",
    ],
    impact:
      "Reduced UAT defect leakage by 30% and enabled faster, confidence-backed deployments.",
    tech: ["GitHub Actions", "YAML", "Playwright", "Trace Viewer"],
  },
];
