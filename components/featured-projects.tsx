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
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
        <h2 id="featured-projects-title" className="text-2xl font-bold tracking-tight sm:text-3xl">Featured Projects</h2>
        {showViewAll && (
          <Button asChild variant="outline" className="group">
            <Link href="/projects">
              View All Projects
              <ArrowRight aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
            </Link>
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projectsData.featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} heading="h3" />
        ))}
      </div>
    </section>
  )
}
