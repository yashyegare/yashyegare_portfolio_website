import Image from "next/image"
import Link from "next/link"
import { ArrowDown, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { HeroNetwork } from "@/components/hero-network"
import { NetworkStill } from "@/components/network-still"
import { Button } from "@/components/ui/button"
import resumeData from "@/data/resume-data"

export function ServerHeroSection() {
  const { name, location, photo, github, linkedin, email } = resumeData.personalInfo
  const [currentRole] = resumeData.experience

  const links = [
    ...(github ? [{ label: "GitHub", href: `https://${github}`, icon: Github }] : []),
    { label: "LinkedIn", href: `https://${linkedin}`, icon: Linkedin },
    { label: "Email", href: `mailto:${email}`, icon: Mail },
  ]

  return (
    <section aria-labelledby="home-title" className="relative isolate flex items-center md:min-h-[25rem]">
      <HeroNetwork>
        <NetworkStill />
      </HeroNetwork>

      <div className="hero-entrance relative z-10 w-full max-w-xl">
        <div className="flex items-center gap-4 sm:gap-5">
          <Image
            src={photo}
            alt=""
            width={88}
            height={88}
            priority
            className="h-16 w-16 shrink-0 rounded-full object-cover ring-1 ring-white/15 sm:h-[5.5rem] sm:w-[5.5rem]"
          />
          <div className="min-w-0">
            <h1 id="home-title" className="text-[clamp(1.85rem,8vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-white">
              {name}
            </h1>
            <p className="mt-1.5 text-pretty text-sm font-medium text-teal-200 sm:text-base">
              {currentRole.title} at {currentRole.company}
            </p>
          </div>
        </div>

        <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-zinc-100 sm:text-xl">
          I build backend systems, AI tools, and web applications.
        </p>
        <p className="mt-2 max-w-lg text-pretty text-base leading-relaxed text-zinc-400">
          At Kodeshala, I’ve built and operated multi-tenant products from database to deployment.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Button asChild variant="accent" size="lg" className="px-4">
            <a href="#featured-projects">View Projects <ArrowDown aria-hidden="true" /></a>
          </Button>
          <Button asChild variant="outline" size="lg" className="px-4">
            <Link href="/resume">View Résumé</Link>
          </Button>
        </div>

        <div className="mt-3 flex flex-wrap items-center">
          <div className="-ml-3 flex items-center">
            {links.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(href.startsWith("https") && { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-zinc-400 transition-colors hover:text-teal-200"
              >
                <Icon aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
              </a>
            ))}
          </div>
          <p className="ml-1 flex items-center gap-1.5 border-l border-white/15 pl-4 text-sm text-zinc-400">
            <MapPin aria-hidden="true" className="h-4 w-4" />{location}
          </p>
        </div>
      </div>
    </section>
  )
}
