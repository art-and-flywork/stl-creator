/** One version of a creator, as visitors see it in the info sheet. */
export interface Release {
  /** Semantic version, e.g. "1.2.0". */
  version: string
  /** Release date, as YYYY-MM-DD. */
  date: string
  /** What changed, in plain words for visitors. */
  changes: string[]
}

/** Every version of a creator, newest first. */
export type Changelog = Release[]

const VERSION = /^(\d+)\.(\d+)\.(\d+)$/
const DATE = /^\d{4}-\d{2}-\d{2}$/

/** The current version: the newest entry. */
export function currentVersion(changelog: Changelog): string {
  return changelog[0]?.version ?? ''
}

/** "2026-10-21" as "21 Oct 2026", the same in every time zone. */
export function formatReleaseDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

/** Problems with a changelog; empty when it is fine. Each app tests its own. */
export function checkChangelog(changelog: Changelog): string[] {
  const problems: string[] = []
  if (changelog.length === 0) problems.push('the changelog is empty')

  changelog.forEach((release, i) => {
    if (!VERSION.test(release.version)) problems.push(`${release.version}: not a version like 1.2.0`)
    if (!DATE.test(release.date) || Number.isNaN(Date.parse(release.date))) {
      problems.push(`${release.version}: date ${release.date} is not YYYY-MM-DD`)
    }
    if (release.changes.length === 0) problems.push(`${release.version}: no changes listed`)

    const older = changelog[i + 1]
    if (!older) return
    if (compareVersions(release.version, older.version) <= 0) {
      problems.push(`${release.version} is not newer than ${older.version}`)
    }
    if (release.date < older.date) problems.push(`${release.version} is dated before ${older.version}`)
  })

  return problems
}

/** Negative when a is older than b, positive when newer, 0 when equal. */
export function compareVersions(a: string, b: string): number {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < 3; i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0)
    if (diff !== 0) return diff
  }
  return 0
}
