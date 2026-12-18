import { jsPDF } from "jspdf"
import resumeData from "@/data/resume-data"
import { getRoleStatus } from "@/lib/resume-role-status"

export const dynamic = "force-dynamic"

type Line = {
  text: string
  size: number
  bold?: boolean
  muted?: boolean
  indent?: number
}

function createResumePdf() {
  const doc = new jsPDF({ unit: "pt", format: "a4", compress: true })
  const margin = 44
  const width = doc.internal.pageSize.getWidth() - margin * 2
  const bottom = doc.internal.pageSize.getHeight() - margin
  let y = margin
  const { personalInfo, experience, education, skills } = resumeData
  const now = Date.now()

  doc.setProperties({ title: `${personalInfo.name} - Resume`, author: personalInfo.name })

  function style(line: Line) {
    doc.setFont("helvetica", line.bold ? "bold" : "normal")
    doc.setFontSize(line.size)
    doc.setTextColor(line.muted ? "#3f3f46" : "#18181b")
  }

  function block(lines: Line[]) {
    const wrapped = lines.filter(({ text }) => text).map((line) => {
      style(line)
      const text = line.text.replace(/[–—]/g, "-").replace(/\u00a0/g, " ")
      const rows: string[] = doc.splitTextToSize(text, width - (line.indent ?? 0))
      return { line, rows, leading: line.size * 1.32 }
    })
    const height = wrapped.reduce((sum, row) => sum + row.rows.length * row.leading, 0)
    if (y + height > bottom) {
      doc.addPage()
      y = margin
    }
    for (const { line, rows, leading } of wrapped) {
      style(line)
      for (const row of rows) {
        if (y + leading > bottom) {
          doc.addPage()
          y = margin
        }
        doc.text(row, margin + (line.indent ?? 0), y + line.size)
        y += leading
      }
    }
    y += 6
  }

  const section = (text: string): Line => ({ text, size: 13, bold: true })
  const item = (text: string): Line => ({ text, size: 9.5, indent: 8 })
  block([
    { text: personalInfo.name, size: 23, bold: true },
    { text: `${personalInfo.title} | ${personalInfo.location}`, size: 11 },
    { text: `${personalInfo.email} | www.yashyegare.me`, size: 10, muted: true },
  ])

  for (const [index, job] of experience.entries()) {
    const status = getRoleStatus(job, now)
    const roles = [
      { title: job.title, period: status.badge === "Incoming" ? `Incoming, starts ${status.period}` : status.period, responsibilities: job.responsibilities, summary: undefined },
      ...(job.previousRoles ?? []),
    ]
    block([
      ...(index === 0 ? [section("Work Experience")] : []),
      { text: `${job.company} | ${job.location}`, size: 11, bold: true },
      ...roles.flatMap((role) => [
        { text: `${role.title} | ${role.period}`, size: 10, bold: true, indent: 8 },
        ...(role.summary ? [item(role.summary)] : []),
        ...role.responsibilities.map((text) => item(`- ${text}`)),
      ]),
    ])
  }

  block([
    section("Education"),
    { text: `${education.degree} | ${education.institution}, ${education.location} | Class of ${education.graduationYear}`, size: 10 },
  ])
  block([
    section("Skills"),
    { text: `Languages and frameworks: ${skills.languages.join(", ")}`, size: 9.5 },
    { text: `Cloud and DevOps: ${skills.cloud.join(", ")}`, size: 9.5 },
    { text: `Databases: ${skills.data.join(", ")}`, size: 9.5 },
    { text: `Tools: ${skills.Tools.join(", ")}`, size: 9.5 },
  ])

  return doc.output("arraybuffer")
}

export function GET() {
  return new Response(createResumePdf(), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Yash-Yegare-Resume.pdf"',
      "Cache-Control": "no-store",
    },
  })
}
