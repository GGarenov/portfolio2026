export const projectData = [
  {
    title: "Last Man Standing: World Cup 2026 game",
    description:
      "A tournament game where players pick one winning team per round and can never reuse a team. I built the NestJS API and the React + TypeScript frontend, with an admin panel for pools, rounds and results.",
    highlights: [
      "Zustand for client state, React Query for server state",
      "MongoDB indexes enforce one pick per round and no team reuse",
      "Automated elimination and winner detection after each round",
    ],
    tech: ["React", "TypeScript", "Zustand", "React Query", "NestJS", "MongoDB", "LESS"],
    image: "/assets/images/project4.png",
    liveDemo: "https://lastmanstandingbggame.netlify.app/en",
    github: "https://github.com/GGarenov/lastManStanding",
  },
  {
    title: "Pazarko: meal plan and shopping list",
    description:
      "A PWA that turns a weekly budget into a 7-day meal plan and a shopping list of real eBag products. Built with Next.js and TypeScript, with CI, Sentry and structured logging.",
    highlights: [
      "Unit, component and API tests with Vitest and React Testing Library",
      "Playwright end-to-end tests on phone viewports, with axe accessibility checks",
      "Row Level Security tests against a separate Supabase project",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Vitest", "Playwright"],
    image: "/assets/images/project6.jpg",
    liveDemo: "https://pazarko-app.vercel.app",
    github: "https://github.com/GGarenov/shopping_planner",
  },
  {
    title: "Personal Trainer & Fitness Coaching",
    description:
      "A static Astro site with React islands for a personal trainer: programs and nutrition plans with a cart, a quiz that recommends a program, a blog, Calendly booking and a contact form.",
    highlights: [
      "Fixed a React hydration mismatch caused by the cart reading localStorage",
      "Cut image sizes by about 90% with build-time WebP optimisation",
      "Quiz steps validated with Zod; cart state in Nanostores",
    ],
    tech: ["Astro", "React", "TypeScript", "Tailwind CSS", "Nanostores", "Zod"],
    image: "/assets/images/project5.png",
    liveDemo: "https://beantrainingcoach.netlify.app/",
    github: "https://github.com/GGarenov/personal_trainer_app",
  },
  {
    title: "Sunglasses e-commerce",
    description:
      "A full-stack shop with an admin panel: filters and sorting kept in the URL, a server-side cart, reviews, PayPal checkout and product management with image uploads.",
    highlights: [
      "Redux Toolkit slices for auth, cart, products, orders and reviews",
      "Stock check when the payment is captured",
    ],
    tech: ["React", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    image: "/assets/images/project-sunglasses.jpg",
    liveDemo: "https://sunglasses-ecommerce-app.vercel.app/",
    github: "https://github.com/GGarenov/ecommerce-app",
  },
  {
    title: "Real estate marketplace",
    description:
      "A MERN marketplace for properties to rent or buy: search with filters, Google sign-in, and listings with photo uploads that only their owner can edit.",
    tech: ["React", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Firebase"],
    image: "/assets/images/project-real-estate.jpg",
    liveDemo: "https://real-estate-app-mern-qxrr.onrender.com/",
    github: "https://github.com/GGarenov/real-estate-app",
  },
];
