import { ProjectCard } from "@/components/project-card"
import { RevealOnScroll } from "@/components/reveal-on-scroll"
import { projects } from "@/data/projects-data"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata({
  title: "Projects",
  description: "Explore Yash Yegare’s software projects, including F1 Race Lab, MCP Memory Bridge, and Sachin Gold.",
  path: "/projects",
})

export default function ProjectsPage() {
  return (
    <div className="container page-shell">
      <h1 className="mb-3 text-4xl font-bold tracking-tight">Projects</h1>
      <p className="mb-8 text-lg text-muted-foreground">Open-source tools, web applications, and experiments in machine learning.</p>
      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} heading="h2" />
        ))}
      </div>
      <RevealOnScroll />
    </div>
  )
}
