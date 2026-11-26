import { FaReact, FaRobot } from "react-icons/fa6";
import { FaVial } from "react-icons/fa";
import { SiTypescript } from "react-icons/si";
import { MdOutlineRoute, MdOutlineDevices } from "react-icons/md";

// Each card names where the claim can be checked.
export const howIWork = [
  {
    icon: MdOutlineRoute,
    title: "Features end to end",
    description:
      "From requirements to production: API, UI, tests and deploy, and following up on what QA finds.",
    evidence: "lastManStanding, FIRST",
  },
  {
    icon: FaReact,
    title: "State management",
    description:
      "Server state with TanStack Query, client state with Zustand or Redux Toolkit, and knowing which one fits.",
    evidence: "lastManStanding, Sunglasses shop",
  },
  {
    icon: FaVial,
    title: "Testing and quality",
    description:
      "Vitest, React Testing Library, Playwright and axe accessibility checks, with CI on every push.",
    evidence: "Pazarko",
  },
  {
    icon: SiTypescript,
    title: "TypeScript",
    description:
      "Strict mode, typed API contracts and reusable components that are easy to change later.",
    evidence: "lastManStanding, Pazarko",
  },
  {
    icon: MdOutlineDevices,
    title: "Pixel-perfect, responsive UI",
    description:
      "Figma to code, mobile-first and cross-browser, with an eye for the small details.",
    evidence: "FIRST, Personal Trainer",
  },
  {
    icon: FaRobot,
    title: "AI-assisted, verified",
    description:
      "I use AI tools every day and build checks around them, so the output is reviewed, not trusted blindly.",
    evidence: "AI & Automation",
  },
];
