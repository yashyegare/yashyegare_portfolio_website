import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react"
import resumeData from "@/data/resume-data"

export function ServerHeroSection() {
  return (
    <div className="hero-entrance grid lg:grid-cols-[1fr_auto] items-start gap-8 lg:gap-16">
      <div className="flex flex-col space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{resumeData.personalInfo.name}</h1>
          <div className="flex items-center gap-2 text-zinc-400">
            <span className="text-xl">{resumeData.personalInfo.title}</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <MapPin aria-hidden="true" className="h-4 w-4" />
            <span>{resumeData.personalInfo.location}</span>
          </div>
        </div>

        <p className="max-w-md text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
          I build backend systems, AI tools, and web applications.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="px-5">
            <Link href="#featured-projects">
              View Projects <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="px-5">
            <Link href="/resume">View Résumé</Link>
          </Button>
        </div>

        <div className="-ml-2 flex items-center gap-2">
          <Link
            href={`https://${resumeData.personalInfo.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Github className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </Link>
          <Link
            href={`https://${resumeData.personalInfo.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Linkedin className="h-5 w-5" />
            <span className="sr-only">LinkedIn</span>
          </Link>
          <a
            href={`mailto:${resumeData.personalInfo.email}`}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Mail className="h-5 w-5" />
            <span className="sr-only">Email</span>
          </a>
          <Link href="/contact" className="ml-2 inline-flex min-h-11 items-center rounded-md px-2 text-sm text-zinc-300 hover:text-white">
            Contact
          </Link>
        </div>
      </div>

      <div className="flex items-start justify-center lg:justify-end pt-1">
        <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-white/10">
          <Image
            src="/images/profile.png"
            alt={resumeData.personalInfo.name}
            fill
            sizes="(min-width: 640px) 224px, 192px"
            className="object-cover object-center"
            priority
          />
        </div>
      </div>
    </div>
  )
}
