import { useState, type ComponentType, type ReactNode } from 'react'
import { indexUrl } from '../catalog/catalog'
import { Logo } from '../catalog/Logo'
import { MadeBy } from '../catalog/MadeBy'
import { MoreCreators } from '../catalog/MoreCreators'
import { SharedNotice, StageActions, type StageActionsProps } from './StageParts'

interface Props extends Omit<StageActionsProps, 'shareLabel'> {
  title: string
  intro: ReactNode
  /** Under the intro, e.g. a link to a related creator. */
  related?: ReactNode
  /** What visitors make, for "You opened a shared …", e.g. "vase". */
  noun: string
  /** For "Share this …", when that is shorter than `noun`. */
  shareNoun?: string
  settings: { sharedNotice: boolean; undoShared: () => void; dismissShared: () => void }
  /** Adds "Reset all settings" under the sections. */
  onReset?: () => void
  /** The creator's info sheet. */
  Info: ComponentType<{ open: boolean; onClose: () => void }>
  /** The 3D view and its status line. */
  stage: ReactNode
  /** The sections with settings. */
  children: ReactNode
}

/** The page of every creator: settings on the left, the 3D stage on the right. */
export function CreatorPage({
  title,
  intro,
  related,
  noun,
  shareNoun = noun,
  settings,
  onReset,
  Info,
  stage,
  children,
  ...actions
}: Props) {
  const [infoOpen, setInfoOpen] = useState(false)
  return (
    <div className="app">
      <aside className="panel">
        <header className="panel-head">
          <div className="site-links">
            <a className="home" href={indexUrl()}>
              <Logo alt="STL Creator home" />
            </a>
            <MoreCreators />
          </div>
          <h1>{title}</h1>
          <p>
            {intro}{' '}
            <button type="button" className="link about" onClick={() => setInfoOpen(true)}>
              Print tips, FAQ &amp; license
            </button>
          </p>
          {related}
        </header>
        <div className="panel-scroll">
          {children}
          {onReset && (
            <button type="button" className="link reset-all" onClick={onReset}>
              Reset all settings
            </button>
          )}
        </div>
        <MadeBy creator={actions.creator} />
      </aside>

      <main className="stage">
        {stage}
        {settings.sharedNotice && (
          <SharedNotice
            text={`You opened a shared ${noun}. It replaced your own settings.`}
            onUndo={settings.undoShared}
            onDismiss={settings.dismissShared}
          />
        )}
        <StageActions {...actions} shareLabel={`Share this ${shareNoun}`} />
      </main>
      <Info open={infoOpen} onClose={() => setInfoOpen(false)} />
    </div>
  )
}
