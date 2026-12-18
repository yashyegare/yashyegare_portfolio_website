import type { WorkExperience } from "@/data/resume-data"

export function getRoleStatus(role: WorkExperience, now = Date.now()) {
  if (role.startsAt && now < Date.parse(role.startsAt)) {
    return { badge: "Incoming", period: role.period.split(" – ")[0] }
  }

  return {
    badge: role.period.endsWith("Present") ? "Current role" : undefined,
    period: role.period,
  }
}
