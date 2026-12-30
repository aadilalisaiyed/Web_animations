import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import '@fontsource-variable/inter'
import './styles/app.css'
import { Moon, Sun, ArrowDownToLine, Columns2, Bookmark, LayoutGrid, ArrowUp } from 'lucide-react'
import { Icon } from './components/ui'
import Gallery from './components/gallery/Gallery'
import { Exchange } from './components/evaluation/Evaluation'
import Playground from './components/playground/Playground'
import Comparison from './components/comparison/Comparison'
import { initial, findItem } from './utils/data'
const key = 'vectorvibe.lab.v1'
const start = () => {
  try {
    return JSON.parse(localStorage.getItem(key)) || {}
  } catch {
    return {}
  }
}
function App() {
  const [saved] = useState(start),
    [records, set] = useState(() => ({ ...initial(), ...saved.records }))
  const [dark, theme] = useState(saved.dark || false),
    [layout, setLayout] = useState(saved.layout || 'Grid')
  const [picks, pick] = useState(saved.picks || []),
    [view, nav] = useState('Gallery'),
    [id, open] = useState(null),
    [transfer, exchange] = useState(false)
  const [notice, say] = useState('')
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify({ records, dark, layout, picks }))
    } catch {
      say('Storage unavailable. Export your data before leaving.')
    }
  }, [records, dark, layout, picks])
  useEffect(() => {
    if (notice) {
      let timer = setTimeout(() => say(''), 3500)
      return () => clearTimeout(timer)
    }
  }, [notice])
  const change = (id, data) => set((prev) => ({ ...prev, [id]: { ...prev[id], ...data } }))
  const toggle = (entry) => {
    if (picks.includes(entry)) pick(picks.filter((p) => p !== entry))
    else if (picks.length === 3) say('Three previews selected. Remove one in Compare first.')
    else {
      pick([...picks, entry])
      say('Added to Compare')
    }
  }
  function go(v) {
    nav(v)
    window.scrollTo(0, 0)
  }
  const modal = id || transfer
  return (
    <div className={dark ? 'app dark' : 'app'}>
      <header>
        <div className="wrap mast">
          <button className="brand" onClick={() => go('Gallery')}>
            <img src="./mark.svg" alt="" />
            VectorVibe <em>Lab</em>
          </button>
          <nav aria-label="Main">
            {[
              ['Gallery', LayoutGrid],
              ['Shortlisted', Bookmark],
              ['Compare', Columns2],
            ].map(([v, Symbol]) => (
              <button key={v} aria-current={view === v ? 'page' : undefined} onClick={() => go(v)}>
                <Symbol />
                {v}
                {v === 'Compare' && picks.length > 0 ? <b>{picks.length}</b> : null}
              </button>
            ))}
          </nav>
          <div className="nav-actions">
            <button onClick={() => exchange(true)} aria-label="Import or export evaluation data">
              <ArrowDownToLine />
              <span>Data</span>
            </button>
            <Icon
              icon={dark ? Sun : Moon}
              label={dark ? 'Light mode' : 'Dark mode'}
              onClick={() => theme(!dark)}
            />
          </div>
        </div>
      </header>
      <main className="wrap" inert={modal ? true : undefined}>
        {view === 'Compare' ? (
          <Comparison {...{ picks, pick, change, records, open }} />
        ) : (
          <Gallery key={view} {...{ view, picks, toggle, records, open, layout, setLayout, change }} />
        )}
      </main>
      <footer className="wrap row">
        <span>VectorVibe Lab &nbsp; / &nbsp; Free Component Collection</span>
        <Icon icon={ArrowUp} label="Back to top" onClick={() => scrollTo(0, 0)} />
      </footer>
      {transfer && (
        <Exchange
          records={records}
          merge={(data) => set({ ...records, ...data })}
          close={() => exchange(false)}
        />
      )}
      {id && (
        <Playground
          key={id}
          item={findItem(id)}
          r={records[id]}
          update={(data) => change(id, data)}
          {...{ open, toggle, picks, notice }}
        />
      )}
      {notice && !id && (
        <div role="status" className="toast">
          {notice}
        </div>
      )}
    </div>
  )
}
createRoot(document.getElementById('root')).render(<App />)
