import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { FeaturedProjects } from "@/components/featured-projects"
import { RevealOnScroll } from "@/components/reveal-on-scroll"
import { ServerHeroSection } from "@/components/server-hero-section"
import { Button } from "@/components/ui/button"
import resumeData from "@/data/resume-data"

export default function Home() {
  const { education } = resumeData

  return (
    <div className="container page-shell portfolio-home">
      <ServerHeroSection />

      <div id="featured-projects" tabIndex={-1} className="mt-12 scroll-mt-20 sm:mt-14">
        <FeaturedProjects />
      </div>

      <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 sm:mt-20 sm:pt-12 md:grid-cols-2 md:gap-12">
        <section data-reveal aria-labelledby="about-title">
          <h2 id="about-title" className="text-2xl font-semibold tracking-tight">About Me</h2>
          <p className="mt-3 text-sm font-medium text-teal-200">{resumeData.summary[0]}</p>
          <p className="mt-2 max-w-md leading-relaxed text-zinc-300">
            I’m pursuing an {education.degree} at {education.institution} in Pune.
          </p>
        </section>

        <section data-reveal aria-labelledby="contact-title">
          <h2 id="contact-title" className="text-2xl font-semibold tracking-tight">Get in Touch</h2>
          <p className="mt-3 max-w-md leading-relaxed text-zinc-300">Reach out about a project, collaboration, or opportunity.</p>
          <Button asChild variant="outline" className="mt-5 min-h-11">
            <Link href="/contact">Contact Me <ArrowUpRight aria-hidden="true" /></Link>
          </Button>
        </section>
      </div>
      <RevealOnScroll />
    </div>
  )
}
