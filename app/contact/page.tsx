import Image from "next/image"
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { CopyEmailButton } from "@/components/copy-email-button"
import { LocalTime } from "@/components/local-time"
import { Button } from "@/components/ui/button"
import resumeData from "@/data/resume-data"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Yash Yegare about projects, collaborations, or opportunities.",
  path: "/contact",
})

const { name, title, email, location, photo, github, linkedin } = resumeData.personalInfo

const newTab = { target: "_blank", rel: "noopener noreferrer" }

const links = [
  { label: "LinkedIn", detail: "Connect or send a message", href: `https://${linkedin}`, icon: Linkedin, ...newTab },
  ...(github ? [{ label: "GitHub", detail: "See my code", href: `https://${github}`, icon: Github, ...newTab }] : []),
  { label: "Résumé", detail: "Download as PDF", href: "/api/resume-pdf", icon: FileText, download: "Yash-Yegare-Resume.pdf" },
]

export default function ContactPage() {
  return (
    <div className="container page-shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-20">
      <div className="page-enter min-w-0">
        <h1 className="text-4xl font-bold tracking-tight">Contact</h1>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
          Reach out about a project, collaboration, or opportunity.
        </p>

        <div className="mt-8 sm:mt-12">
          <CopyEmailButton email={email} />
          <Button asChild variant="accent" className="mt-5 min-h-11">
            <a href={`mailto:${email}`}><Mail aria-hidden="true" /> Email me</a>
          </Button>
        </div>

        <ul role="list" aria-label="Other links" className="mt-10 divide-y divide-white/10 border-y border-white/10 sm:mt-14">
          {links.map(({ label, detail, icon: Icon, ...link }) => {
            const Arrow = "download" in link ? ArrowDown : ArrowUpRight
            return (
              <li key={label}>
                <a {...link} className="group flex min-h-16 items-center gap-4 rounded-sm py-3">
                  <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-zinc-400 transition-colors group-hover:text-teal-200" />
                  <span className="min-w-0 flex-1 sm:flex sm:items-baseline sm:gap-4">
                    <span className="block font-medium text-zinc-100 transition-colors group-hover:text-white sm:w-24">{label}</span>
                    <span className="block text-sm text-zinc-400">{detail}</span>
                  </span>
                  <Arrow
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-zinc-500 transition duration-200 group-hover:text-teal-200 ${
                      "download" in link ? "motion-safe:group-hover:translate-y-0.5" : "motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>
      </div>

      <aside aria-label={`About ${name}`} className="page-enter page-enter-late flex items-center gap-5 lg:block lg:self-start lg:border-l lg:border-white/10 lg:pl-10">
        <Image
          src={photo}
          alt=""
          width={144}
          height={144}
          sizes="(min-width: 1024px) 128px, 80px"
          className="h-20 w-20 shrink-0 rounded-full object-cover ring-1 ring-white/15 lg:h-32 lg:w-32"
        />
        <div className="min-w-0 lg:mt-6">
          <p className="text-lg font-semibold tracking-tight text-white lg:text-xl">{name}</p>
          <p className="mt-0.5 text-pretty text-sm font-medium text-teal-200">{title}</p>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-zinc-400 lg:mt-4">
            <MapPin aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>{location}<LocalTime timeZone="Asia/Kolkata" /></span>
          </p>
        </div>
      </aside>
    </div>
  )
}
