export type Project = {
  id: number
  title: string
  description: string
  image?: string | null
  tags: string[]
  github: string | null
  demo: string | null
}

const projects: Project[] = [
  {
    id: 4,
    title: "F-1 Race Winner Prediction",
    description:
      "Web-based platform that allows to predict the final positions of Formula 1 Grand Prix races.",
    image:
      "/images/f1-race-lab.webp",
    tags: ["Next.js", "Tailwind CSS", "Python", "Flask", "PostgreSQL", "scikit-learn"],
    github: "https://github.com/yashyegare/Formula-1-Prediction",
    demo: "https://nextjs-app-yashyegare.vercel.app/",
  },
  {
    id: 5,
    title: "MCP Memory Bridge",
    description:
      "A shared memory server for AI tools like Claude Desktop and Cursor, backed by SQLite with a tamper-evident audit trail.",
    image: "/images/mcp-memory-bridge-architecture.png",
    tags: ["Python", "MCP", "SQLite"],
    github: "https://github.com/yashyegare/mcp-memory-bridge",
    demo: null,
  },
  {
    id: 3,
    title: "Sachin Gold",
    description:
      "A B2B agro-commodity digital storefront to drive bulk trading inquiries.",
    image: "/images/sachin-gold-homepage.jpg",
    tags: ["Next.js", "React", "Tailwind CSS"],
    github: "https://github.com/yashyegare/sachin_gold",
    demo: "https://sachingold.com/",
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
  },
]

export const featuredProjects = projects

export default {
  projects,
  featuredProjects,
}
