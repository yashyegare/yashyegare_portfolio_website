import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MapPin, Plus } from "lucide-react"
import { ResumeDownloadButton } from "@/components/resume-download-button"
import { ResumeSectionNav } from "@/components/resume-section-nav"
import { RevealOnScroll } from "@/components/reveal-on-scroll"
import { Timeline } from "@/components/timeline"
import { Button } from "@/components/ui/button"
import resumeData, { type PreviousRole } from "@/data/resume-data"
import { pageMetadata } from "@/lib/metadata"
import "./resume.css"

const { personalInfo, experience, education, skills, leadership, communityInvolvement, publications, languages } = resumeData
const { name, title, location, photo, linkedin, github } = personalInfo

export const metadata = pageMetadata({
  title: "Résumé",
  description: "Yash Yegare’s résumé, including roles at Kodeshala LLP, software development skills, and education at COEP Technological University.",
  path: "/resume",
})

const sections = [
  { id: "experience", name: "Experience" },
  { id: "skills", name: "Skills" },
  { id: "education", name: "Education" },
  ...(leadership.length ? [{ id: "leadership", name: "Leadership" }] : []),
  ...(communityInvolvement.length ? [{ id: "community", name: "Community" }] : []),
  ...(publications.length ? [{ id: "publications", name: "Publications" }] : []),
  ...(languages.length ? [{ id: "languages", name: "Languages" }] : []),
]

const skillGroups = [
  { label: "Languages & Frameworks", values: skills.languages },
  { label: "Cloud & DevOps", values: skills.cloud },
  { label: "Databases", values: skills.data },
  { label: "Tools", values: skills.Tools },
]

const profileLinks = [
  { label: "LinkedIn", href: `https://${linkedin}` },
  ...(github ? [{ label: "GitHub", href: `https://${github}` }] : []),
]

// One entry per role, so roles at the same company keep their own dates.
const roles = experience.flatMap((job): (PreviousRole & { company: string; location: string })[] =>
  [{ title: job.title, period: job.period, responsibilities: job.responsibilities }, ...(job.previousRoles ?? [])].map((role) => ({
    ...role,
    company: job.company,
    location: job.location,
  })),
)

// Every section shares these columns: dates and labels on the left, content on the right.
const columns = "sm:grid sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-x-10"

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={`${id}-heading`} tabIndex={-1} data-reveal className="mb-6 scroll-mt-32 text-2xl font-bold tracking-tight lg:scroll-mt-24">
      {children}
    </h2>
  )
}

function TimelineRole({ role }: { role: (typeof roles)[number] }) {
  const current = role.period.endsWith("Present")

  return (
    <li data-timeline-item className="timeline-item relative pb-10 pl-7 last:pb-0 sm:pl-0">
      <span aria-hidden="true" className="timeline-rail" />
      <span aria-hidden="true" className="timeline-dot" />
      <div data-reveal className={columns}>
        <p className={`text-sm leading-7 tabular-nums ${current ? "text-teal-200" : "text-zinc-400"}`}>{role.period}</p>
        <div className="min-w-0">
          <h3 className={`font-semibold leading-7 tracking-tight ${current ? "text-xl text-white" : "text-base text-zinc-200"}`}>{role.title}</h3>
          <p className="text-sm leading-6 text-zinc-400">
            <span className={current ? "text-zinc-200" : "text-zinc-300"}>{role.company}</span> · {role.location}
          </p>
          <div className={`max-w-[68ch] leading-relaxed ${current ? "text-base text-zinc-200" : "text-[0.9375rem] text-zinc-400"}`}>
            {role.summary && <p className="mt-3 text-zinc-300">{role.summary}</p>}
            {role.responsibilities.length > 0 && (
              <ul className="mt-3 list-disc space-y-1.5 pl-4 marker:text-zinc-600">
                {role.responsibilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}

function ExpandableRow({ heading, detail, period, children }: { heading: string; detail: string; period: string; children: React.ReactNode }) {
  return (
    <details data-reveal className="resume-row group">
      <summary className="flex min-h-14 cursor-pointer items-center gap-4 rounded-sm py-3">
        <span className={`min-w-0 flex-1 items-baseline ${columns}`}>
          <span className="block text-sm tabular-nums text-zinc-400">{period}</span>
          <span className="block min-w-0">
            <span className="font-medium text-zinc-200 transition-colors group-hover:text-white">{heading}</span>
            <span className="block text-sm text-zinc-400 md:ml-3 md:inline">{detail}</span>
          </span>
        </span>
        <Plus aria-hidden="true" className="resume-row-icon h-4 w-4 shrink-0 text-zinc-500 group-hover:text-teal-200" />
      </summary>
      <div className="resume-row-body">
        <div className={columns}>
          <p className="max-w-[68ch] pb-5 pr-8 text-[0.9375rem] leading-relaxed text-zinc-300 sm:col-start-2">{children}</p>
        </div>
      </div>
    </details>
  )
}

export default function ResumePage() {
  return (
    <div className="resume-page container page-shell">
      <header className="hero-entrance">
        <div className="flex items-center gap-4 sm:gap-6">
          <Image
            src={photo}
            alt=""
            width={112}
            height={112}
            sizes="(min-width: 640px) 96px, 64px"
            className="h-16 w-16 shrink-0 rounded-full object-cover ring-1 ring-white/15 sm:h-24 sm:w-24"
          />
          <div className="min-w-0">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">{name}</h1>
            <p className="mt-1.5 text-pretty text-sm font-medium text-teal-200 sm:text-lg">{title}</p>
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-200">
          I build web applications, backend systems, and data infrastructure while pursuing an {education.degree} at {education.institution}.
        </p>
        <p className="mt-2 hidden text-sm print:block">
          <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
          {" · "}
          <a href="https://www.yashyegare.me/">www.yashyegare.me</a>
        </p>
        <div id="resume-actions" className="mt-6 flex flex-wrap items-center gap-2">
          <ResumeDownloadButton />
          <Button asChild variant="outline" className="min-h-11">
            <Link href="/contact">Get in Touch</Link>
          </Button>
          <div className="flex flex-wrap items-center gap-x-1">
            {profileLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 rounded-md px-2.5 text-sm font-medium text-zinc-300 transition-colors hover:text-teal-200"
              >
                {label} <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            ))}
            <p className="flex items-center gap-1.5 px-2.5 text-sm text-zinc-400">
              <MapPin aria-hidden="true" className="h-4 w-4" />{location}
            </p>
          </div>
        </div>
      </header>

      {/* A plain block below lg, so the sticky section menu can travel the whole page. */}
      <div className="mt-8 min-w-0 lg:mt-10 lg:grid lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-12 lg:border-t lg:border-white/10 lg:pt-10">
        <ResumeSectionNav sections={sections} />

        <div className="mt-8 min-w-0 max-w-[58rem] space-y-16 lg:mt-0 lg:space-y-20">
          <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-32 lg:scroll-mt-20">
            <SectionHeading id="experience">Work Experience</SectionHeading>
            <Timeline label="Roles, most recent first">
              {roles.map((role) => <TimelineRole key={`${role.company}-${role.title}`} role={role} />)}
            </Timeline>
          </section>

          <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-32 lg:scroll-mt-20">
            <SectionHeading id="skills">Skills</SectionHeading>
            <dl className="space-y-4 sm:space-y-3">
              {skillGroups.map(({ label, values }) => (
                <div key={label} data-reveal className={columns}>
                  <dt className="text-sm leading-7 text-zinc-400">{label}</dt>
                  <dd className="max-w-[68ch] leading-7 text-zinc-200">{values.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="education" aria-labelledby="education-heading" className="scroll-mt-32 lg:scroll-mt-20">
            <SectionHeading id="education">Education</SectionHeading>
            <div data-reveal className={columns}>
              <p className="text-sm leading-7 text-zinc-400">Class of {education.graduationYear}</p>
              <div>
                <h3 className="font-semibold leading-7 text-zinc-100">{education.degree}</h3>
                <p className="text-sm leading-6 text-zinc-400">
                  <span className="text-zinc-300">{education.institution}</span> · {education.location}
                </p>
              </div>
            </div>
          </section>

          {leadership.length > 0 && (
            <section id="leadership" aria-labelledby="leadership-heading" className="scroll-mt-32 lg:scroll-mt-20">
              <SectionHeading id="leadership">Leadership &amp; Involvement</SectionHeading>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {leadership.map((role) => (
                  <ExpandableRow key={`${role.organization}-${role.title}`} heading={role.title} detail={role.organization} period={role.period}>
                    {role.description}
                  </ExpandableRow>
                ))}
              </div>
            </section>
          )}

          {communityInvolvement.length > 0 && (
            <section id="community" aria-labelledby="community-heading" className="scroll-mt-32 lg:scroll-mt-20">
              <SectionHeading id="community">Community Involvement</SectionHeading>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {communityInvolvement.map((role) => (
                  <ExpandableRow key={role.organization} heading={role.organization} detail={role.role} period={role.period}>
                    {role.description}
                  </ExpandableRow>
                ))}
              </div>
            </section>
          )}

          {publications.length > 0 && (
            <section id="publications" aria-labelledby="publications-heading" className="scroll-mt-32 lg:scroll-mt-20">
              <SectionHeading id="publications">Publications</SectionHeading>
              <div className="space-y-8">
                {publications.map((publication) => (
                  <div key={publication.title} data-reveal className={columns}>
                    <p className="text-sm leading-7 text-zinc-400">{publication.year}</p>
                    <div>
                      <h3 className="font-semibold leading-7">{publication.title}</h3>
                      <p className="mt-1 max-w-[68ch] text-[0.9375rem] leading-relaxed text-zinc-300">{publication.description}</p>
                      {publication.link && <a href={publication.link} className="mt-2 inline-block text-sm text-teal-200 underline">Read publication</a>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {languages.length > 0 && (
            <section id="languages" aria-labelledby="languages-heading" className="scroll-mt-32 lg:scroll-mt-20">
              <SectionHeading id="languages">Languages</SectionHeading>
              <dl data-reveal className="grid gap-x-8 gap-y-3 sm:flex sm:flex-wrap">
                {languages.map((language) => (
                  <div key={language.name} className="flex items-baseline gap-2">
                    <dt className="font-medium text-zinc-200">{language.name}</dt>
                    <dd className="text-sm text-zinc-400">
                      {language.level}{language.certificate && ` (${language.certificate})`}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </div>
      <RevealOnScroll />
    </div>
  )
}
