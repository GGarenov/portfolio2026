export const automationProjects = [
  {
    title: "Figma-to-CSS agent kit",
    metric: "3–4 days → 40–50 min",
    metricLabel: "per operator design",
    problem:
      "Styling each new operator's skin from its Figma design was done by hand and took 3–4 days per design.",
    built:
      "Claude Code skills for 17 UI sections, with rules and guardrails. The agent reads exact values from Figma over MCP, inspects the running app in a real browser through Chrome DevTools MCP, and edits a single overrides file behind a 12-item PASS/FAIL quality gate.",
    result:
      "A design now takes 40–50 minutes, including the automated QA check. It is the standard process for the whole delivery team.",
    tech: ["Claude Code", "MCP", "Figma", "Chrome DevTools", "CSS"],
  },
  {
    title: "BEAN, the QA agent",
    metric: "0 QA issues",
    metricLabel: "on the designs it has checked",
    problem:
      "Generated styles still had dozens of small differences from Figma (shadows, hover states, opacity, font weights) that QA found later.",
    built:
      "An agent that compares every section against Figma (REST API) and the live page (computed styles), fixes each difference and writes a report: what was wrong, what was fixed and how long it took. It also tracks which sections fail most often.",
    result:
      "74–107 fixes per design at about a minute per section, and no issues found by QA afterwards.",
    tech: ["Claude Code", "Node.js", "Figma API", "Chrome DevTools MCP"],
  },
  {
    title: "Delivery dashboard",
    metric: "Whole team",
    metricLabel: "used by the manager",
    problem:
      "There was no clear view of how many designs each developer delivered and how many QA issues they had.",
    built:
      "A Next.js and TypeScript app on the Jira API: goal tracking, pace to the deadline, charts, history with filters, CSV export and a detail panel per design. The Jira token stays on the server, and unit tests run on a frozen Jira snapshot.",
    result: "The manager uses it to follow the whole frontend delivery team.",
    tech: ["Next.js", "TypeScript", "Jira API", "Recharts", "Vitest"],
    image: "/assets/images/automation-dashboard.jpg",
    imageAlt:
      "Delivery dashboard: goal progress, KPI cards and a chart of QA issues per design (client names replaced)",
  },
];

export const pipeline = [
  { title: "Figma design", note: "the operator's skin" },
  {
    title: "AI agent",
    note: "17 section skills · reads Figma (MCP) · checks the live page (DevTools)",
  },
  { title: "overrides.css", note: "one file, PASS/FAIL gate" },
  { title: "BEAN QA agent", note: "compares every section, fixes each difference" },
  { title: "Fixed CSS + report", note: "ready for QA" },
];
