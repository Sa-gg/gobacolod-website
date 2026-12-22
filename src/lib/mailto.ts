export type ProjectBrief = {
  name: string
  organization: string
  email: string
  interest: string
  message: string
}

/**
 * Builds a pre-filled mailto link for the project brief form.
 * This is the integration seam: replace this helper (or call a form service
 * alongside it) when a real backend endpoint is available.
 */
export function buildMailtoUrl(to: string, brief: ProjectBrief): string {
  const owner = brief.organization.trim() || brief.name.trim()
  const subject = `Project inquiry — ${owner}`
  const body = [
    `Name: ${brief.name.trim()}`,
    `Organization: ${brief.organization.trim() || 'Not provided'}`,
    `Email: ${brief.email.trim()}`,
    `Starting point: ${brief.interest}`,
    '',
    'What we are trying to solve:',
    brief.message.trim(),
  ].join('\r\n')

  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
