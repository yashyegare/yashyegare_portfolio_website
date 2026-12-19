import Image from "next/image"
import { ExternalLink, Github } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PlaceholderImage } from "@/components/ui/placeholder-image"
import type { Project } from "@/data/projects-data"

const thumbnailSizes = "(min-width: 1536px) 430px, (min-width: 1024px) calc((100vw - 7rem) / 3), (min-width: 768px) calc((100vw - 5.5rem) / 2), (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2rem)"

export function ProjectCard({ project, heading: Heading }: { project: Project; heading: "h2" | "h3" }) {
  const demoLabel = project.demoLabel ?? "View demo"

  return (
    <Card data-reveal className="project-card group flex h-full flex-col overflow-hidden border-border/60">
      <div className="project-thumbnail relative aspect-video w-full overflow-hidden border-b border-white/10 bg-zinc-950">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? ""}
            fill
            sizes={thumbnailSizes}
            className="object-contain"
          />
        ) : (
          <PlaceholderImage type="project" title={project.title} className="h-full w-full" />
        )}
      </div>

      <CardContent className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
        <Heading className="mb-2 text-xl font-semibold leading-snug">{project.title}</Heading>
        <p className="mb-4 whitespace-pre-line text-pretty text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>
        <ul aria-label="Technologies" className="mb-5 flex min-w-0 flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="secondary" className="text-xs font-normal">{tag}</Badge>
            </li>
          ))}
        </ul>
        {(project.demo || project.github) && (
          <div className="mt-auto grid grid-flow-col auto-cols-fr gap-2">
            {project.demo && (
              <Button asChild size="sm" className="min-h-11 min-w-0 whitespace-normal px-1.5 sm:px-2">
                <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`${demoLabel}: ${project.title}`}>
                  <ExternalLink aria-hidden="true" className="hidden sm:block" />
                  {demoLabel}
                </a>
              </Button>
            )}
            {project.github && (
              <Button asChild variant="outline" size="sm" className="min-h-11 min-w-0 whitespace-normal px-1.5 sm:px-2">
                <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`View source: ${project.title}`}>
                  <Github aria-hidden="true" className="hidden sm:block" />
                  View source
                </a>
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
