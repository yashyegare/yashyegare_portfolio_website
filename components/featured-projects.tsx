import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ProjectCard } from "@/components/project-card"
import { Button } from "@/components/ui/button"
import projectsData from "@/data/projects-data"

interface FeaturedProjectsProps {
  className?: string
  showViewAll?: boolean
}

export function FeaturedProjects({ className, showViewAll = true }: FeaturedProjectsProps) {
  return (
    <section aria-labelledby="featured-projects-title" className={className}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="featured-projects-title" className="mb-2 text-3xl font-bold">Featured Projects</h2>
          <p className="text-muted-foreground">Some of my recent work and contributions</p>
        </div>
        {showViewAll && (
          <Button asChild variant="outline" className="group">
            <Link href="/projects">
              View All Projects
              <ArrowRight aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
            </Link>
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projectsData.featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} heading="h3" />
        ))}
      </div>
    </section>
  )
}
