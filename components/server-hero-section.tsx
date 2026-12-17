import Image from "next/image"
import Link from "next/link"
import { ArrowDown, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import resumeData from "@/data/resume-data"

export function ServerHeroSection() {
  const { name, title, location, photo, github, linkedin, email } = resumeData.personalInfo

  return (
    <section
      aria-labelledby="home-title"
      className="hero-entrance grid items-center gap-8 rounded-3xl border border-white/10 bg-zinc-950 bg-[radial-gradient(ellipse_at_top_right,rgba(45,212,191,0.13),transparent_60%)] px-5 py-7 sm:grid-cols-[minmax(0,1fr)_minmax(11rem,16rem)] sm:gap-10 sm:px-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:px-12"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-3 sm:block">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl ring-1 ring-teal-200/20 sm:hidden">
            <Image src={photo || "/images/profile.png"} alt="" fill sizes="56px" className="object-cover object-[center_38%]" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-teal-200 sm:text-base">{title}</p>
            <h1 id="home-title" className="mt-1 text-4xl font-bold tracking-tight text-white sm:mt-2 sm:text-6xl lg:text-7xl">{name}</h1>
          </div>
        </div>

        <p className="mt-4 flex items-center gap-1.5 text-sm text-zinc-400">
          <MapPin aria-hidden="true" className="h-4 w-4" />{location}
        </p>
        <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
          I build backend systems, AI tools, and web applications.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <Button asChild size="lg" className="bg-teal-300 px-4 text-zinc-950 hover:bg-teal-200">
            <a href="#featured-projects">View Projects <ArrowDown aria-hidden="true" /></a>
          </Button>
          <Button asChild variant="outline" size="lg" className="px-4">
            <Link href="/resume">View Résumé</Link>
          </Button>
        </div>

        <div className="-ml-2 mt-3 flex items-center gap-1">
          {github && (
            <Button asChild variant="ghost" size="icon" className="h-11 w-11 text-zinc-400 hover:text-teal-200">
              <a href={`https://${github}`} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github aria-hidden="true" />
              </a>
            </Button>
          )}
          <Button asChild variant="ghost" size="icon" className="h-11 w-11 text-zinc-400 hover:text-teal-200">
            <a href={`https://${linkedin}`} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="ghost" size="icon" className="h-11 w-11 text-zinc-400 hover:text-teal-200">
            <a href={`mailto:${email}`} aria-label="Email"><Mail aria-hidden="true" /></a>
          </Button>
        </div>
      </div>

      <div className="hidden rounded-2xl border border-teal-200/20 bg-teal-300/5 p-2.5 sm:block">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-zinc-900">
          <Image
            src={photo || "/images/profile.png"}
            alt=""
            fill
            sizes="(min-width: 1024px) 266px, 234px"
            className="object-cover object-[center_38%]"
          />
        </div>
      </div>
    </section>
  )
}
