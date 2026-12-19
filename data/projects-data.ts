export type Project = {
  id: number
  title: string
  description: string
  image?: string | null
  imageAlt?: string
  tags: string[]
  github: string | null
  demo: string | null
  demoLabel?: string
  featured?: boolean
}

const projects: Project[] = [
  {
    id: 4,
    title: "F-1 Race Winner Prediction",
    description:
      "I built a Formula 1 predictor that estimates whether a driver will reach the podium, score points, or finish outside the points.",
    image:
      "/images/f1-race-lab.webp",
    imageAlt: "F1 Race Lab artwork with an illustrated race car and track outline.",
    tags: ["Next.js", "Tailwind CSS", "Python", "Flask", "PostgreSQL", "scikit-learn"],
    github: "https://github.com/yashyegare/Formula-1-Prediction",
    demo: "https://nextjs-app-yashyegare.vercel.app/",
    demoLabel: "Try predictor",
    featured: true,
  },
  {
    id: 5,
    title: "MCP Memory Bridge",
    description:
      "I built a shared SQLite memory server that lets Claude Desktop and Cursor share context with a tamper-evident audit trail.",
    image: "/images/mcp-memory-bridge-architecture.png",
    imageAlt: "Claude Desktop and Cursor connect to an MCP server backed by a shared SQLite store.",
    tags: ["Python", "MCP", "SQLite"],
    github: "https://github.com/yashyegare/mcp-memory-bridge",
    demo: null,
    featured: true,
  },
  {
    id: 3,
    title: "Sachin Gold",
    description:
      "I built a B2B site that publishes commodity rates and collects bulk trading enquiries.",
    image: "/images/sachin-gold-homepage.jpg",
    tags: ["Next.js", "React", "Tailwind CSS"],
    github: "https://github.com/yashyegare/sachin_gold",
    demo: "https://sachingold.com/",
    demoLabel: "View website",
    featured: true,
  },
  {
    id: 1,
    title: "Discord-like App for Developers",
    description: "A web application where developers can connect and chat.",

    image:
      "/images/dlad.png",
    tags: ["Python", "Django", "DRF"],
    github: "https://github.com/yashyegare/dlad",
    demo: null,
  },
  {
    id: 2,
    title: "Helmet detection system",
    description: "Automatic Helmet Detection for Bike Riders using Surveillance Videos in real-time.",
    image:
      "/images/vois.png",
    tags: ["Machine Learning"],
    github: "https://github.com/yashyegare/helmet-detection",
    demo: null,
  },
  {
    id: 6,
    title: "RS Realty Solutions",
    description:
      "Real estate in Mumbai and Pune.\nCompare costs and book visits.",
    image: "/images/rs-realty-homepage.jpg",
    tags: ["Next.js", "React", "CSS", "Vercel"],
    github: null,
    demo: "https://rs-realty-solutions-kohl.vercel.app/",
    demoLabel: "View website",
  },
]

export const featuredProjects = projects.filter((project) => project.featured)

export default {
  projects,
  featuredProjects,
}
