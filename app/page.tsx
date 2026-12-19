import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { FeaturedProjects } from "@/components/featured-projects"
import { ServerHeroSection } from "@/components/server-hero-section"
import { Button } from "@/components/ui/button"
import resumeData from "@/data/resume-data"

export default function Home() {
  const { education } = resumeData

  return (
    <div className="container page-shell portfolio-home">
      <ServerHeroSection />

      <div id="featured-projects" tabIndex={-1} className="mt-6 scroll-mt-20 sm:mt-9">
        <FeaturedProjects />
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 sm:mt-14">
        <section data-reveal aria-labelledby="about-title" className="rounded-2xl border border-white/10 bg-zinc-950 p-5 sm:p-6">
          <h2 id="about-title" className="text-2xl font-semibold tracking-tight">About Me</h2>
          <p className="mt-2 text-sm font-medium text-teal-200">{resumeData.summary[0]}</p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            I’m pursuing an {education.degree} at {education.institution} in Pune.
          </p>
        </section>

        <section data-reveal aria-labelledby="contact-title" className="rounded-2xl border border-teal-200/15 bg-teal-300/5 p-5 sm:p-6">
          <h2 id="contact-title" className="text-2xl font-semibold tracking-tight">Get in Touch</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">Reach out about a project, collaboration, or opportunity.</p>
          <Button asChild variant="outline" className="mt-4 min-h-11 border-teal-200/25 text-teal-200 hover:text-teal-100">
            <Link href="/contact">Contact Me <ArrowUpRight aria-hidden="true" /></Link>
          </Button>
        </section>
      </div>
    </div>
  )
}
