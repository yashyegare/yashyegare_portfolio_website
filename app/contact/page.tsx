import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { CopyEmailButton } from "@/components/copy-email-button"
import { Button } from "@/components/ui/button"
import resumeData from "@/data/resume-data"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Yash Yegare about projects, collaborations, or opportunities.",
  path: "/contact",
})

export default function ContactPage() {
  const { email, location, github, linkedin } = resumeData.personalInfo

  return (
    <div className="container page-shell">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight">Contact</h1>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
          Reach out about a project, collaboration, or opportunity.
        </p>
      </div>

      <div className="mt-10 max-w-3xl border-t border-white/10 pt-8">
        <h2 className="text-xl font-semibold tracking-tight">Email</h2>
        <p className="mt-2 select-all break-all text-zinc-300">{email}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button asChild variant="accent" className="min-h-11">
            <a href={`mailto:${email}`}><Mail aria-hidden="true" /> Email me</a>
          </Button>
          <CopyEmailButton email={email} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-white/10 pt-4 text-sm text-zinc-400">
          <p className="inline-flex items-center gap-1.5"><MapPin aria-hidden="true" className="h-4 w-4" />{location}</p>
          <a href={`https://${linkedin}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-zinc-300 hover:text-teal-200">
            <Linkedin aria-hidden="true" className="h-4 w-4" /> LinkedIn <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
          {github && (
            <a href={`https://${github}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-zinc-300 hover:text-teal-200">
              <Github aria-hidden="true" className="h-4 w-4" /> GitHub <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
