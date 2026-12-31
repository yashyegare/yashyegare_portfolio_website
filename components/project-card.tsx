import Image from "next/image"
import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Project } from "@/data/projects-data"

const thumbnailSizes = "(min-width: 1400px) 410px, (min-width: 1024px) calc((100vw - 9rem) / 3), (min-width: 768px) calc((100vw - 7rem) / 2), (min-width: 640px) calc(100vw - 5.5rem), calc(100vw - 3.5rem)"

export function ProjectCard({ project, heading: Heading }: { project: Project; heading: "h2" | "h3" }) {
  const demoLabel = project.demoLabel ?? "View demo"

  return (
    <article data-reveal className="project-card group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-zinc-950">
      {/* Every image sits in the same mat, whether it is artwork, a diagram, or a screenshot. */}
      <div className="p-3 pb-0">
        <div className="project-thumbnail relative aspect-video overflow-hidden rounded-lg bg-zinc-900 after:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:ring-1 after:ring-inset after:ring-white/10">
          <Image src={project.image} alt={project.imageAlt ?? ""} fill sizes={thumbnailSizes} className="object-cover object-top" />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5">
        <Heading className="text-lg font-semibold leading-snug tracking-tight">{project.title}</Heading>
        <p className="mt-2 whitespace-pre-line text-pretty text-sm leading-6 text-zinc-400">{project.description}</p>
        <ul aria-label="Technologies" className="mb-5 mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-zinc-400">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        {(project.demo || project.github) && (
          <div className="mt-auto flex flex-wrap items-center gap-2">
            {project.demo && (
              <Button asChild variant="accent" className="min-h-11">
                <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`${demoLabel}: ${project.title}`}>
                  {demoLabel} <ExternalLink aria-hidden="true" />
                </a>
              </Button>
            )}
            {project.github && (
              <Button asChild variant="outline" className={project.demo ? "min-h-11" : "min-h-11 w-full"}>
                <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Source code: ${project.title}`}>
                  <Github aria-hidden="true" /> Source
                </a>
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
