import { CREATORS, creatorUrl, Logo, MadeBy, searchCreators, SupportLink, type Creator } from '@stl-creator/stl-kit/catalog'
import { useMemo, useState } from 'react'
import './App.css'

export default function App() {
  const [query, setQuery] = useState('')
  const found = useMemo(() => searchCreators(CREATORS, query), [query])
  const searching = query.trim() !== ''

  return (
    <div className="index">
      <header className="intro">
        <h1>
          <Logo alt="STL Creator: free custom STL files for 3D printing" />
        </h1>
        <p>
          Free tool to create custom STLs of a variety of useful models. Move a few sliders, download an STL for your 3D
          printer. No CAD, no account — everything runs in your browser, nothing is uploaded.
        </p>

        <div className="search">
          <label htmlFor="search">Search a model</label>
          <input
            id="search"
            type="search"
            value={query}
            placeholder="Vase, name, keyboard…"
            autoComplete="off"
            onChange={(e) => setQuery(e.target.value)}
          />
          <p className="count" aria-live="polite">
            {searching ? `${found.length} of ${CREATORS.length} models` : `${CREATORS.length} models`}
          </p>
        </div>

        <div className="support-invite">
          <p>
            All models are free to use. Did one come in handy? Feel free to support my work and help keep this
            site running.
          </p>
          <SupportLink from="index" className="coffee">
            <span aria-hidden="true">☕</span> Buy me a coffee
          </SupportLink>
        </div>

        <MadeBy support={false} />
      </header>

      <main className="mat">
        {found.length > 0 ? (
          <ul className="creators">
            {found.map((creator) => (
              <CreatorTile key={creator.id} creator={creator} />
            ))}
          </ul>
        ) : (
          <div className="nothing">
            <p>Nothing matches “{query.trim()}”.</p>
            <button type="button" onClick={() => setQuery('')}>
              Clear search
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

function CreatorTile({ creator }: { creator: Creator }) {
  return (
    <li>
      <a className="tile" href={creatorUrl(creator)}>
        <img src={creator.image} alt="" width={800} height={600} />
        <h2 className="name">{creator.name}</h2>
        <span className="tagline">{creator.tagline}</span>
      </a>
    </li>
  )
}
