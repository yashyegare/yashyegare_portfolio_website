import { ProjectCard } from "@/components/project-card"
import projectsData from "@/data/projects-data"

export const metadata = {
  title: "Projects",
  description: "Explore Yash Yegare’s software projects, including F1 Race Lab, MCP Memory Bridge, and Sachin Gold.",
  alternates: {
    canonical: "/projects",
  },
}

export default function ProjectsPage() {
  return (
    <div className="container py-10 sm:py-12">
      <h1 className="mb-4 text-4xl font-bold">Projects</h1>
      <p className="mb-8 text-lg text-muted-foreground">A collection of my recent work and technical projects</p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projectsData.projects.map((project) => (
          <ProjectCard key={project.id} project={project} heading="h2" />
        ))}
      </div>
    </div>
  )
}
