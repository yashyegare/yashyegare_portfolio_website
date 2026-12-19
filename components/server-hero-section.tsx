import Image from "next/image"
import Link from "next/link"
import { ArrowDown, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { HeroOrbit } from "@/components/hero-orbit"
import { Button } from "@/components/ui/button"
import resumeData from "@/data/resume-data"

export function ServerHeroSection() {
  const { name, title, location, photo, github, linkedin, email } = resumeData.personalInfo

  return (
    <section
      aria-labelledby="home-title"
      className="hero-entrance portfolio-hero grid items-center gap-5 overflow-hidden rounded-2xl border border-white/10 px-4 py-5 sm:rounded-3xl sm:px-7 sm:py-6 md:grid-cols-[minmax(0,1fr)_minmax(15rem,21rem)] lg:px-9"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-3 md:block">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl ring-1 ring-teal-200/20 md:hidden">
            <Image src={photo || "/images/profile.png"} alt="" fill sizes="56px" className="object-cover object-[center_38%]" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-teal-200 sm:text-base">{title}</p>
            <h1 id="home-title" className="mt-1 text-[clamp(1.55rem,7vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-white md:mt-2">{name}</h1>
          </div>
        </div>

        <p className="mt-3 flex items-center gap-1.5 text-sm text-zinc-400">
          <MapPin aria-hidden="true" className="h-4 w-4" />{location}
        </p>
        <p className="mt-3 max-w-lg text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
          I build backend systems, AI tools, and web applications.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <Button asChild variant="accent" size="lg" className="min-w-0 px-2 text-xs sm:px-4 sm:text-sm">
            <a href="#featured-projects">View Projects <ArrowDown aria-hidden="true" /></a>
          </Button>
          <Button asChild variant="outline" size="lg" className="min-w-0 px-2 text-xs sm:px-4 sm:text-sm">
            <Link href="/resume">View Résumé</Link>
          </Button>
        </div>

        <div className="-ml-2 mt-2 flex items-center gap-0.5">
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

      <div className="portfolio-hero-visual relative hidden min-h-[15rem] items-center justify-center md:flex">
        <HeroOrbit />
        <div className="relative z-10 h-40 w-40 overflow-hidden rounded-2xl border border-teal-100/25 bg-zinc-900 shadow-xl lg:h-44 lg:w-44">
          <Image
            src={photo || "/images/profile.png"}
            alt=""
            fill
            sizes="(min-width: 1024px) 176px, 160px"
            className="object-cover object-[center_38%]"
          />
        </div>
      </div>
    </section>
  )
}
