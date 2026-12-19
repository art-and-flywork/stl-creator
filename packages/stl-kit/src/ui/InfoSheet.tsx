import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { SupportLink } from '../catalog/support'
import { currentVersion, formatReleaseDate, type Changelog } from '../changelog'
import { SheetDialog } from './SheetDialog'
import './InfoSheet.css'

export interface InfoSection {
  id: string
  title: string
  body: ReactNode
}

interface Props {
  open: boolean
  onClose: () => void
  /** Sheet title, e.g. "About the vase creator". */
  title: string
  lead: ReactNode
  sections: InfoSection[]
  /** The drawing's title block, bottom right; the first entry spans the width. The version is added. */
  titleBlock: { label: string; value: string }[]
  /** Every version of the creator, newest first; shown on its own page. */
  changelog: Changelog
}

/**
 * About a creator, as a drawing sheet over it: a contents list on the left,
 * the sections, and a title block. Every creator has one, with at least
 * print tips, a FAQ and the "Use & license" section (usageSection()), and a
 * changelog: its newest version goes in the title block, the full list on a
 * separate "Version history" page of the sheet.
 */
export function InfoSheet({ open, onClose, title, lead, sections, titleBlock, changelog }: Props) {
  const scroller = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState<'about' | 'history'>('about')
  // a section to scroll to once the about page is back
  const target = useRef<string | null>(null)
  const version = currentVersion(changelog)

  const reset = useCallback(() => {
    setPage('about')
    scroller.current?.scrollTo(0, 0)
  }, [])

  const show = (next: 'about' | 'history') => {
    setPage(next)
    scroller.current?.scrollTo(0, 0)
  }

  const jump = (event: MouseEvent, id: string) => {
    event.preventDefault()
    if (page === 'about') scrollToSection(id)
    else {
      target.current = id
      setPage('about')
    }
  }

  useEffect(() => {
    if (page !== 'about' || !target.current) return
    scrollToSection(target.current)
    target.current = null
  }, [page])

  return (
    <SheetDialog open={open} onClose={onClose} title={title} onOpen={reset}>
      <div className="sheet-body">
        <nav className="info-nav" aria-label="In this sheet">
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={(e) => jump(e, s.id)}>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
          <ul className="info-pages">
            <li>
              <button
                type="button"
                className="info-page-link"
                aria-current={page === 'history' ? 'page' : undefined}
                onClick={() => show('history')}
              >
                Version history
              </button>
            </li>
          </ul>
        </nav>

        <div className="info-scroll" ref={scroller}>
          {page === 'about' ? (
            <article className="info-article">
              <p className="lead">{lead}</p>
              {sections.map((s) => (
                <section key={s.id} id={s.id}>
                  <h2>{s.title}</h2>
                  {s.body}
                </section>
              ))}
              <p className="source-note">
                The app itself is open source: its code is on{' '}
                <Ext href="https://github.com/art-and-flywork/stl-creator">GitHub</Ext>, under the GPL-3.0.
              </p>
            </article>
          ) : (
            <article className="info-article">
              <button type="button" className="link back-to-about" onClick={() => show('about')}>
                <span aria-hidden="true">← </span>Back to about
              </button>
              <h2>Version history</h2>
              <History changelog={changelog} />
            </article>
          )}
        </div>
      </div>

      <footer className="title-block" aria-label="Drawing details">
        <dl>
          {titleBlock.map((item, i) => (
            <div key={item.label} className={i === 0 ? 'wide' : undefined}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
          <div>
            <dt>Version</dt>
            <dd>
              <button
                type="button"
                className="version-link"
                aria-label={`${version}, show version history`}
                onClick={() => show('history')}
              >
                {version}
              </button>
            </dd>
          </div>
        </dl>
      </footer>
    </SheetDialog>
  )
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/** What changed in each version, newest first. */
function History({ changelog }: { changelog: Changelog }) {
  return (
    <ol className="changelog">
      {changelog.map((release) => (
        <li key={release.version}>
          <h3>
            {release.version} <time dateTime={release.date}>{formatReleaseDate(release.date)}</time>
          </h3>
          <ul>
            {release.changes.map((change) => (
              <li key={change}>{change}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}

/** A link that opens in a new tab. */
export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

/** Questions and answers, for the FAQ section. */
export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <dl className="faq">
      {items.map((item) => (
        <div key={item.q}>
          <dt>{item.q}</dt>
          <dd>{item.a}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Questions every creator gets; each creator adds its own in front. */
export const COMMON_FAQ: { q: string; a: ReactNode }[] = [
  {
    q: 'Is my design uploaded anywhere?',
    a: 'No. The model is made on your own computer, in your browser. Your settings stay in this browser, and only go somewhere else when you share a link.',
  },
  {
    q: 'Can I sell what I print?',
    a: (
      <>
        Not without a commercial license; see Use &amp; license below. Get in touch via{' '}
        <Ext href="https://artandflywork.com">artandflywork.com</Ext>.
      </>
    ),
  },
]

/** "Use & license": the same terms for every creator. */
export function usageSection(): InfoSection {
  return {
    id: 'use',
    title: 'Use & license',
    body: (
      <>
        <p>This creator is free for everyone to use.</p>
        <ul>
          <li>
            <strong>Personal use is free.</strong> Print the STL, give the result away, share your design. Please
            mention Art &amp; Flywork when you share it. If you like it, you can{' '}
            <SupportLink from="info">buy me a coffee</SupportLink>.
          </li>
          <li>
            <strong>Commercial use needs a license.</strong> Selling prints, or using the STL in a product or service,
            needs a commercial license. Get in touch via <Ext href="https://artandflywork.com">artandflywork.com</Ext>.
          </li>
        </ul>
        <p>
          The model and the STL files made with it are © Art &amp; Flywork, licensed under{' '}
          <Ext href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</Ext>.
        </p>
      </>
    ),
  }
}
