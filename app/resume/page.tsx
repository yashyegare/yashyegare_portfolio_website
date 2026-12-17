import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MapPin } from "lucide-react"
import { ResumeDownloadButton } from "@/components/resume-download-button"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import resumeData, { type WorkExperience } from "@/data/resume-data"
import "./resume.css"

const { personalInfo, experience, education, skills, leadership, communityInvolvement, publications, languages } = resumeData
const { name, title, location, photo, linkedin, github, website } = personalInfo

export const metadata = {
  title: "Résumé",
  description: "Yash Yegare’s résumé, including roles at Kodeshala LLP, software development skills, and education at COEP Technological University.",
  alternates: { canonical: "/resume" },
}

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
  { label: "LeetCode", href: `https://${website}` },
]

function Responsibilities({ items }: { items: string[] }) {
  if (!items.length) return null

  return (
    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-300">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

function ExperienceEntry({ job }: { job: WorkExperience }) {
  const grouped = Boolean(job.previousRoles?.length)
  const current = job.period.endsWith("Present")

  return (
    <Card className="min-w-0 border-white/10 bg-zinc-950 p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold leading-snug text-zinc-100">
              {grouped ? job.company : job.title}
            </h3>
            {!grouped && current && <span className="rounded-full bg-teal-300/10 px-2 py-0.5 text-xs font-medium text-teal-200">Current role</span>}
          </div>
          {!grouped && <p className="mt-1 text-sm text-zinc-300">{job.company}</p>}
        </div>
        <div className="flex flex-wrap gap-x-2 text-sm text-zinc-400 sm:block sm:text-right">
          <p>{job.period}</p>
          <p>{job.location}</p>
        </div>
      </div>

      {grouped ? (
        <ol className="ml-1.5 mt-5 border-l border-teal-200/30">
          <li className="relative pb-5 pl-5 before:absolute before:-left-[5px] before:top-2 before:h-[9px] before:w-[9px] before:rounded-full before:bg-teal-300">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h4 className="font-semibold text-zinc-100">{job.title}</h4>
              {job.rolePeriod && <p className="text-sm text-zinc-400">{job.rolePeriod}</p>}
            </div>
            <Responsibilities items={job.responsibilities} />
          </li>
          {job.previousRoles?.map((role) => (
            <li
              key={role.title}
              className="relative pb-5 pl-5 last:pb-0 before:absolute before:-left-[5px] before:top-2 before:h-[9px] before:w-[9px] before:rounded-full before:border before:border-teal-300/70 before:bg-zinc-950"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h4 className="font-semibold text-zinc-100">{role.title}</h4>
                <p className="text-sm text-zinc-400">{role.period}</p>
              </div>
              {role.summary && <p className="mt-3 text-sm leading-relaxed text-zinc-300">{role.summary}</p>}
              <Responsibilities items={role.responsibilities} />
            </li>
          ))}
        </ol>
      ) : (
        <Responsibilities items={job.responsibilities} />
      )}
    </Card>
  )
}

export default function ResumePage() {
  return (
    <div className="resume-page container py-8 sm:py-12">
      <header className="hero-entrance rounded-2xl border border-white/10 bg-zinc-950 p-4 sm:p-7">
        <div className="flex items-start gap-4 sm:gap-6">
          <Image
            src={photo || "/images/profile.png"}
            alt=""
            width={112}
            height={112}
            sizes="(min-width: 640px) 96px, 64px"
            className="h-16 w-16 shrink-0 rounded-xl object-cover ring-1 ring-white/15 sm:h-24 sm:w-24"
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
          <ResumeDownloadButton />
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

      <div className="mt-8 grid min-w-0 gap-8 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-10">
        <nav id="resume-sections" aria-label="Résumé sections" className="flex flex-wrap gap-1 self-start lg:sticky lg:top-20 lg:grid">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="inline-flex min-h-11 items-center rounded-md border border-white/10 px-3 text-sm text-zinc-300 transition-colors hover:border-teal-300/30 hover:bg-teal-300/10 hover:text-teal-200 lg:border-transparent"
            >
              {section.name}
            </a>
          ))}
        </nav>

        <div className="min-w-0 space-y-10 sm:space-y-12">
          <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-20 space-y-3">
            <h2 id="experience-heading" className="mb-4 text-2xl font-bold tracking-tight">Work Experience</h2>
            {experience.map((job) => (
              <ExperienceEntry key={`${job.company}-${job.title}`} job={job} />
            ))}
          </section>

          <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-20">
            <h2 id="skills-heading" className="mb-4 text-2xl font-bold tracking-tight">Skills</h2>
            <Card className="grid gap-5 border-white/10 bg-zinc-950 p-4 sm:grid-cols-2 sm:p-6">
              {skillGroups.map(({ label, values }) => (
                <div key={label} className="min-w-0">
                  <h3 className="mb-2 text-sm font-semibold text-zinc-100">{label}</h3>
                  <ul className="flex flex-wrap gap-1.5">
                    {values.map((value) => (
                      <li key={value} className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs leading-relaxed text-zinc-300">
                        {value}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </Card>
          </section>

          <section id="education" aria-labelledby="education-heading" className="scroll-mt-20">
            <h2 id="education-heading" className="mb-4 text-2xl font-bold tracking-tight">Education</h2>
            <Card className="flex flex-wrap justify-between gap-2 border-white/10 bg-zinc-950 p-4 sm:p-6">
              <div>
                <h3 className="text-lg font-semibold">{education.degree}</h3>
                <p className="mt-1 text-sm text-zinc-300">{education.institution}</p>
                <p className="text-sm text-zinc-400">{education.location}</p>
              </div>
              <p className="text-sm text-zinc-400">Class of {education.graduationYear}</p>
            </Card>
          </section>

          {leadership.length > 0 && (
            <section id="leadership" aria-labelledby="leadership-heading" className="scroll-mt-20">
              <h2 id="leadership-heading" className="mb-4 text-2xl font-bold tracking-tight">Leadership &amp; Involvement</h2>
              <Card className="divide-y divide-white/10 border-white/10 bg-zinc-950 px-4 sm:px-6">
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
              </Card>
            </section>
          )}

          {communityInvolvement.length > 0 && (
            <section id="community" aria-labelledby="community-heading" className="scroll-mt-20">
              <h2 id="community-heading" className="mb-4 text-2xl font-bold tracking-tight">Community Involvement</h2>
              <Card className="divide-y divide-white/10 border-white/10 bg-zinc-950 px-4 sm:px-6">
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
              </Card>
            </section>
          )}

          {publications.length > 0 && (
            <section id="publications" aria-labelledby="publications-heading" className="scroll-mt-20">
              <h2 id="publications-heading" className="mb-4 text-2xl font-bold tracking-tight">Publications</h2>
              <Card className="divide-y divide-white/10 border-white/10 bg-zinc-950 px-4 sm:px-6">
                {publications.map((publication) => (
                  <div key={publication.title} className="py-4">
                    <h3 className="font-semibold">{publication.title}</h3>
                    <p className="mt-1 text-sm text-zinc-400">{publication.year}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">{publication.description}</p>
                    {publication.link && <a href={publication.link} className="mt-2 inline-block text-sm text-teal-200 underline">Read publication</a>}
                  </div>
                ))}
              </Card>
            </section>
          )}

          {languages.length > 0 && (
            <section id="languages" aria-labelledby="languages-heading" className="scroll-mt-20">
              <h2 id="languages-heading" className="mb-4 text-2xl font-bold tracking-tight">Languages</h2>
              <dl className="grid gap-3 sm:grid-cols-2">
                {languages.map((language) => (
                  <div key={language.name} className="rounded-lg border border-white/10 bg-zinc-950 p-4">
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
