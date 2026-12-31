import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Download, MapPin } from "lucide-react"
import { ResumeSectionNav } from "@/components/resume-section-nav"
import { Button } from "@/components/ui/button"
import resumeData, { type PreviousRole, type WorkExperience } from "@/data/resume-data"
import "./resume.css"
import { pageMetadata } from "@/lib/metadata"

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

function Responsibilities({ items }: { items: string[] }) {
  if (!items.length) return null

  return (
    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-300">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

function CurrentRoleBadge() {
  return <span className="rounded-full bg-teal-300/10 px-2 py-0.5 text-xs font-medium text-teal-200">Current role</span>
}

function ExperienceEntry({ job }: { job: WorkExperience }) {
  const grouped = Boolean(job.previousRoles?.length)
  const current = job.period.endsWith("Present")
  const roles: PreviousRole[] = [
    { title: job.title, period: job.period, responsibilities: job.responsibilities },
    ...(job.previousRoles ?? []),
  ]

  return (
    <article className="min-w-0 py-6 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold leading-snug text-zinc-100">
              {grouped ? job.company : job.title}
            </h3>
            {!grouped && current && <CurrentRoleBadge />}
          </div>
          {!grouped && <p className="mt-1 text-sm text-zinc-300">{job.company}</p>}
        </div>
        <div className="flex flex-wrap gap-x-2 text-sm text-zinc-400 sm:block sm:text-right">
          {!grouped && <p>{job.period}</p>}
          <p>{job.location}</p>
        </div>
      </div>

      {grouped ? (
        <ol role="list" aria-label={`Roles at ${job.company}`} className="mt-5 list-none">
          {roles.map((role, index) => (
            <li
              key={`${role.title}-${role.period}`}
              className="relative pb-6 pl-6 last:pb-0 after:absolute after:-bottom-1.5 after:left-[5px] after:top-[18px] after:w-px after:bg-teal-200/25 last:after:hidden"
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-[7px] h-[11px] w-[11px] rounded-full border ${
                  index === 0 ? "border-teal-300 bg-teal-300" : "border-teal-200/50 bg-black"
                }`}
              />
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-semibold text-zinc-100">{role.title}</h4>
                    {index === 0 && current && <CurrentRoleBadge />}
                  </div>
                  <p className="text-sm tabular-nums text-zinc-400">{role.period}</p>
                </div>
                {role.summary && <p className="mt-3 text-sm leading-relaxed text-zinc-300">{role.summary}</p>}
                <Responsibilities items={role.responsibilities} />
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <Responsibilities items={job.responsibilities} />
      )}
    </article>
  )
}

export default function ResumePage() {
  return (
    <div className="resume-page container page-shell">
      <header className="hero-entrance">
        <div className="flex items-start gap-4 sm:gap-6">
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
            <p className="mt-1.5 text-base font-medium text-teal-200 sm:text-xl">{title}</p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-zinc-400">
              <MapPin aria-hidden="true" className="h-4 w-4" />{location}
            </p>
          </div>
        </div>
        <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-zinc-300">
          I build web applications, backend systems, and data infrastructure while pursuing an {education.degree} at {education.institution}.
        </p>
        <p className="mt-2 hidden text-sm print:block">
          <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
          {" · "}
          <a href="https://www.yashyegare.me/">www.yashyegare.me</a>
        </p>
        <div id="resume-actions" className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2">
          <Button asChild variant="accent" className="min-h-11">
            <a href="/api/resume-pdf" download="Yash-Yegare-Resume.pdf">
              <Download aria-hidden="true" /> Download PDF
            </a>
          </Button>
          <Button asChild variant="outline" className="min-h-11">
            <Link href="/contact">Get in Touch</Link>
          </Button>
          <div className="flex flex-wrap gap-x-1">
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
          </div>
        </div>
      </header>

      <div className="mt-10 grid min-w-0 gap-8 border-t border-white/10 pt-8 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-10">
        <ResumeSectionNav sections={sections} />

        <div className="min-w-0 space-y-10 sm:space-y-12">
          <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-20">
            <h2 id="experience-heading" tabIndex={-1} className="mb-4 scroll-mt-24 text-2xl font-bold tracking-tight">Work Experience</h2>
            <div className="divide-y divide-white/10">
              {experience.map((job) => (
                <ExperienceEntry key={`${job.company}-${job.title}`} job={job} />
              ))}
            </div>
          </section>

          <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-20">
            <h2 id="skills-heading" tabIndex={-1} className="mb-4 scroll-mt-24 text-2xl font-bold tracking-tight">Skills</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {skillGroups.map(({ label, values }) => (
                <div key={label} className="min-w-0">
                  <h3 className="mb-2 text-sm font-semibold text-zinc-100">{label}</h3>
                  <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm leading-relaxed text-zinc-300">
                    {values.map((value) => (
                      <li key={value}>{value}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="education" aria-labelledby="education-heading" className="scroll-mt-20">
            <h2 id="education-heading" tabIndex={-1} className="mb-4 scroll-mt-24 text-2xl font-bold tracking-tight">Education</h2>
            <div className="flex flex-wrap justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold">{education.degree}</h3>
                <p className="mt-1 text-sm text-zinc-300">{education.institution}</p>
                <p className="text-sm text-zinc-400">{education.location}</p>
              </div>
              <p className="text-sm text-zinc-400">Class of {education.graduationYear}</p>
            </div>
          </section>

          {leadership.length > 0 && (
            <section id="leadership" aria-labelledby="leadership-heading" className="scroll-mt-20">
              <h2 id="leadership-heading" tabIndex={-1} className="mb-4 scroll-mt-24 text-2xl font-bold tracking-tight">Leadership &amp; Involvement</h2>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {leadership.map((role) => (
                  <div key={`${role.organization}-${role.title}`} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-semibold">{role.title}</h3>
                      <p className="text-sm text-zinc-400">{role.period}</p>
                    </div>
                    <p className="mt-1 text-sm text-zinc-300">{role.organization}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">{role.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {communityInvolvement.length > 0 && (
            <section id="community" aria-labelledby="community-heading" className="scroll-mt-20">
              <h2 id="community-heading" tabIndex={-1} className="mb-4 scroll-mt-24 text-2xl font-bold tracking-tight">Community Involvement</h2>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {communityInvolvement.map((role) => (
                  <div key={role.organization} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-semibold">{role.organization}</h3>
                      <p className="text-sm text-zinc-400">{role.period}</p>
                    </div>
                    <p className="mt-1 text-sm text-zinc-300">{role.role}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">{role.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {publications.length > 0 && (
            <section id="publications" aria-labelledby="publications-heading" className="scroll-mt-20">
              <h2 id="publications-heading" tabIndex={-1} className="mb-4 scroll-mt-24 text-2xl font-bold tracking-tight">Publications</h2>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {publications.map((publication) => (
                  <div key={publication.title} className="py-4">
                    <h3 className="font-semibold">{publication.title}</h3>
                    <p className="mt-1 text-sm text-zinc-400">{publication.year}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">{publication.description}</p>
                    {publication.link && <a href={publication.link} className="mt-2 inline-block text-sm text-teal-200 underline">Read publication</a>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {languages.length > 0 && (
            <section id="languages" aria-labelledby="languages-heading" className="scroll-mt-20">
              <h2 id="languages-heading" tabIndex={-1} className="mb-4 scroll-mt-24 text-2xl font-bold tracking-tight">Languages</h2>
              <dl className="grid gap-3 sm:grid-cols-2">
                {languages.map((language) => (
                  <div key={language.name}>
                    <dt className="font-semibold">{language.name}</dt>
                    <dd className="mt-1 text-sm text-zinc-400">
                      {language.level}{language.certificate && ` (${language.certificate})`}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
