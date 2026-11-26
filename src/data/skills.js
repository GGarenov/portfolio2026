import { IoLogoJavascript } from "react-icons/io5";
import { FaCss, FaGit, FaHtml5, FaMasksTheater, FaNodeJs, FaReact } from "react-icons/fa6";
import { RiTailwindCssFill } from "react-icons/ri";
import {
  SiAstro,
  SiBitbucket,
  SiEslint,
  SiExpress,
  SiFigma,
  SiGithubactions,
  SiJira,
  SiLess,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrettier,
  SiReactquery,
  SiRedux,
  SiTestinglibrary,
  SiTypescript,
  SiVitest,
} from "react-icons/si";
import { TbApi, TbBox, TbBrandVite, TbPlugConnected } from "react-icons/tb";
import { MdAccessibilityNew } from "react-icons/md";
import { BsClaude } from "react-icons/bs";

export const skillsData = [
  {
    category: "Core",
    items: [
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: FaCss },
      { name: "LESS", icon: SiLess },
      { name: "Tailwind CSS", icon: RiTailwindCssFill },
      { name: "JavaScript", icon: IoLogoJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "React", icon: FaReact },
    ],
  },
  {
    category: "State and data",
    items: [
      { name: "TanStack Query", icon: SiReactquery },
      { name: "Zustand", icon: TbBox },
      { name: "Redux Toolkit", icon: SiRedux },
      { name: "REST APIs", icon: TbApi },
    ],
  },
  {
    category: "Testing and quality",
    items: [
      { name: "Vitest (Jest API)", icon: SiVitest },
      { name: "React Testing Library", icon: SiTestinglibrary },
      { name: "Playwright", icon: FaMasksTheater },
      { name: "axe (accessibility)", icon: MdAccessibilityNew },
      { name: "ESLint", icon: SiEslint },
      { name: "Prettier", icon: SiPrettier },
    ],
  },
  {
    category: "AI and automation",
    items: [
      { name: "Claude Code", icon: BsClaude },
      { name: "MCP (Figma, Chrome DevTools)", icon: TbPlugConnected },
      { name: "Figma", icon: SiFigma },
    ],
  },
  {
    category: "Frameworks and tooling",
    items: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Astro", icon: SiAstro },
      { name: "Vite", icon: TbBrandVite },
      { name: "Git", icon: FaGit },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "Bitbucket", icon: SiBitbucket },
      { name: "Jira", icon: SiJira },
    ],
  },
  {
    category: "Backend (supporting)",
    items: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "NestJS", icon: SiNestjs },
      { name: "Express", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
      { name: "PostgreSQL (Supabase)", icon: SiPostgresql },
    ],
  },
];
