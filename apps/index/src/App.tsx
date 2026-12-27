import { CREATORS, creatorUrl, MadeBy, searchCreators, type Creator } from '@stl-creator/stl-kit/catalog'
import { useMemo, useState } from 'react'
import './App.css'
import logo from './logo.svg'

export default function App() {
  const [query, setQuery] = useState('')
  const found = useMemo(() => searchCreators(CREATORS, query), [query])
  const searching = query.trim() !== ''

  return (
    <div className="index">
      <header className="intro">
        <img className="logo" src={logo} alt="STL Creator" width={784} height={262} />
        <h1>Create 3D-printable STLs on the fly</h1>
        <p>
          Free tools for a vase, a storage box, an ice cube tray, keycaps, a name tag and more. Move a few sliders, download an STL for your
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

        <MadeBy />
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
        <span className="name">{creator.name}</span>
        <span className="tagline">{creator.tagline}</span>
      </a>
    </li>
  )
}
