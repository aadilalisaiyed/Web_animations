import React, { useState, useRef, useEffect } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Columns2,
  Check,
  Monitor,
  Tablet,
  Smartphone,
  Expand,
  Shrink,
  X,
  Play,
  Pause,
  RotateCcw,
  Repeat2,
  Save,
} from 'lucide-react'
import { catalog, presets } from '../../utils/data'
import { Icon, Modal, Select, CopyButton, Status } from '../ui'
import Stage, { getConfig, loops } from '../gallery/Stage'
import Evaluation from '../evaluation/Evaluation'
import Controls, { properties } from './Controls'
const prompts = import.meta.glob('../../../prompts/*.md', {
  query: '?raw',
  eager: true,
  import: 'default',
})
const sources = import.meta.glob(
  [
    '../../experiments/*/index.jsx',
    '../../hooks/motion.js',
    '../../styles/experiments.css',
    '../gallery/SceneHost.jsx',
  ],
  { query: '?raw', eager: true, import: 'default' },
)
const tabs = ['Controls', 'Specifications', 'View Prompt', 'Source code', 'Evaluate']
const devices = [
  ['Desktop', Monitor],
  ['Tablet', Tablet],
  ['Mobile', Smartphone],
]
function Documentation({ item, c }) {
  return (
    <div className="prose">
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <h4>For {item.audience.toLowerCase()}</h4>
      <ul>
        {item.uses.split(' • ').map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
      <h3>Design</h3>
      <p>{item.composition}</p>
      <p>{item.dimensions}.</p>
      <p>Instrument Serif, Inter and IBM Plex Mono. Type is fitted to the preview.</p>
      <h3>Animation</h3>
      <p>{item.motion}</p>
      <dl>
        {properties(item, c).map(({ label, k, range }) => (
          <div className="row" key={k}>
            <dt>{label}</dt>
            <dd>
              {String(c[k] ?? (k === 'stiffness' ? 165 : 17))}
              {range ? (range[3] ?? 'px') : ''}
            </dd>
          </div>
        ))}
      </dl>
      <h3>Framer feasibility</h3>
      <b>Estimated · {item.difficulty}</b>
      <p>
        Compatibility has not been verified in Framer. Wrap {item.name} in a responsive frame with the
        shared motion hook. Map the properties above to color, number, string and enum controls.
      </p>
      <p>
        {item.tech} {item.framer}
      </p>
      <p>
        Dependencies include React, Lucide, scoped CSS and browser APIs. Supply local images for
        photographic backgrounds.
      </p>
      <h4>Responsive behavior</h4>
      <p>{item.mobile}</p>
      <h4>Acceptance check</h4>
      <p>{item.accept}</p>
    </div>
  )
}
function Raw({ item, prompt }) {
  const files = {
    [item.name + '.jsx']: '../../experiments/' + item.name + '/index.jsx',
    'motion.js': '../../hooks/motion.js',
    'experiments.css': '../../styles/experiments.css',
    'SceneHost.jsx': '../gallery/SceneHost.jsx',
    'Defaults.json': 'defaults',
  }
  const [file, choose] = useState(Object.keys(files)[0])
  const value =
    file === 'Defaults.json'
      ? JSON.stringify({ base: item.base, variants: item.variants }, null, 2)
      : prompt
        ? prompts['../../../prompts/' + item.number + '-' + item.id + '.md']
        : sources[files[file]]
  return (
    <div className="raw">
      <div className="row">
        {prompt ? (
          <h3>Generation prompt</h3>
        ) : (
          <Select label="Source file" options={Object.keys(files)} value={file} change={choose} />
        )}
        <CopyButton value={value} />
      </div>
      <pre className={prompt ? 'prompt' : ''} tabIndex={0}>
        {value}
      </pre>
    </div>
  )
}
export default function Playground({ item, r, open, toggle, picks, update, notice }) {
  const [tab, show] = useState(tabs[0]),
    [preset, choose] = useState(r.preset),
    [settings, edit] = useState(r.settings)
  const [device, resize] = useState('Desktop'),
    [full, expand] = useState(false),
    [saved, save] = useState(false)
  const [paused, pause] = useState(false),
    [loop, repeat] = useState(loops.includes(item.id)),
    [speed, rate] = useState(1),
    [seq, replay] = useState(0)
  const panel = useRef(null),
    bar = useRef(null),
    readout = useRef(null),
    phase = useRef(null),
    done = useRef(false),
    container = useRef(null)
  const c = getConfig(item, preset, settings[preset])
  const entry = item.id + ':' + preset
  const time = (t, total, wait) => {
    if (!bar.current) return
    done.current = t >= total
    bar.current.style.setProperty('--wait', (total ? (100 * wait) / total : 0) + '%')
    bar.current.style.setProperty('--position', (total ? (100 * t) / total : 100) + '%')
    const label = t < wait ? 'Delay' : t < total ? 'Active' : 'Complete'
    if (phase.current.textContent !== label) phase.current.textContent = label
    readout.current.textContent = Math.round(t) + ' / ' + Math.round(total) + ' ms'
  }
  const again = () => {
    pause(false)
    done.current = false
    replay((v) => v + 1)
  }
  useEffect(() => {
    if ((c.trigger === 'Manual' && !seq) || (item.id === 'pulse' && c.status === 'Offline')) {
      phase.current.textContent = c.status === 'Offline' ? 'Offline' : 'Manual'
      readout.current.textContent = '—'
      bar.current.style.setProperty('--position', '0%')
      bar.current.style.setProperty('--wait', '0%')
    }
  }, [c.trigger, c.status, seq])
  const reset = () => {
    edit({ ...settings, [preset]: {} })
    rate(1)
    repeat(loops.includes(item.id))
    save(false)
    again()
  }
  const set = (k, v) => {
    edit((old) => ({ ...old, [preset]: { ...old[preset], [k]: v } }))
    save(false)
    pause(false)
    if (k === 'trigger' && v === 'Manual') replay(0)
    else if (!seq && c.trigger !== 'Manual') replay(1)
  }
  const next = (d) => open(catalog[(catalog.indexOf(item) + d + catalog.length) % catalog.length].id)
  const fullscreen = async () => {
    const dialog = container.current
    if (full) {
      if (document.fullscreenElement) await document.exitFullscreen()
      expand(false)
    } else {
      expand(true)
      try {
        await dialog.requestFullscreen()
      } catch {
        /* Native dialogs use the full-window fallback. */
      }
    }
  }
  useEffect(() => {
    const sync = () => {
      if (!document.fullscreenElement) expand(false)
    }
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])
  useEffect(() => {
    if (panel.current) panel.current.scrollTop = 0
  }, [tab])
  return (
    <Modal wide label={item.name + ' playground'} close={() => (full ? expand(false) : open(null))}>
      <div ref={container} className={'studio' + (full ? ' fullscreen' : '')}>
        <div className="studio-head row">
          <div className="name">
            <span className="mono">{item.number}</span>
            <h2>{item.name}</h2>
            <span>{item.title}</span>
          </div>
          <div className="tools">
            <Icon
              icon={Heart}
              label="Favorite"
              active={r.favorite}
              onClick={() => update({ favorite: !r.favorite })}
            />
            <Icon
              icon={picks.includes(entry) ? Check : Columns2}
              active={picks.includes(entry)}
              label="Compare this preset"
              onClick={() => {
                if (!picks.includes(entry) && picks.length < 3) update({ settings })
                toggle(entry)
              }}
            />
            <Icon icon={ChevronLeft} label="Previous component" onClick={() => next(-1)} />
            <Icon icon={ChevronRight} label="Next component" onClick={() => next(1)} />
            <Icon icon={X} label="Close playground" onClick={() => open(null)} />
          </div>
        </div>
        <div className="workbench">
          <div className="viewport">
            <div className="row devicebar">
              <div className="toggle">
                {devices.map(([label, icon]) => (
                  <Icon
                    key={label}
                    {...{ icon, label }}
                    active={device === label}
                    onClick={() => resize(label)}
                  />
                ))}
              </div>
              <span className="mono">{device}</span>
              <Icon
                icon={full ? Shrink : Expand}
                label={full ? 'Exit fullscreen' : 'Fullscreen'}
                onClick={fullscreen}
              />
            </div>
            <div className="stage-bed">
              <div className={'frame ' + device}>
                <Stage
                  item={item}
                  preset={preset}
                  changes={settings[preset]}
                  sequence={seq}
                  autoDemo={c.trigger !== 'Manual'}
                  {...{ speed, paused, loop }}
                  onTime={time}
                />
              </div>
            </div>
            <div className="transport">
              <div className="row">
                <div className="tools">
                  <Icon
                    icon={Play}
                    label="Play"
                    onClick={() => {
                      if (done.current || (!paused && phase.current.textContent === 'Manual')) again()
                      else pause(false)
                    }}
                  />
                  <Icon icon={Pause} label="Pause" active={paused} onClick={() => pause(true)} />
                  <Icon icon={RotateCcw} label="Replay" onClick={again} />
                  <Icon
                    icon={Repeat2}
                    label="Loop"
                    active={loop}
                    aria-pressed={loop}
                    onClick={() => {
                      repeat(!loop)
                      if (!loop) again()
                    }}
                  />
                </div>
                <Select
                  label="Playback speed"
                  value={speed + '×'}
                  options={[0.25, 0.5, 1, 1.5, 2].map((n) => n + '×')}
                  change={(v) => rate(parseFloat(v))}
                />
                <button className="subtle" onClick={reset}>
                  Reset
                </button>
              </div>
              <div className="timeline" ref={bar}>
                <i />
              </div>
              <div className="row mono">
                <span>Delay · {c.delay} ms</span>
                <span ref={phase}>Ready</span>
                <span ref={readout}>—</span>
              </div>
            </div>
          </div>
          <div className="inspector-panel">
            <div className="tabstrip">
              {tabs.map((t) => (
                <button key={t} aria-pressed={tab === t} onClick={() => show(t)}>
                  {t}
                </button>
              ))}
            </div>
            <div className="pane" ref={panel}>
              {tab === tabs[0] && (
                <>
                  <div className="presets">
                    {presets.map((p) => (
                      <button
                        key={p}
                        aria-pressed={p === preset}
                        onClick={() => {
                          choose(p)
                          save(false)
                          again()
                        }}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <Controls item={item} c={c} set={set} />
                </>
              )}
              {tab === tabs[1] && <Documentation {...{ item, c }} />}
              {tab === tabs[2] && <Raw item={item} prompt />}
              {tab === tabs[3] && <Raw item={item} />}
              {tab === tabs[4] && <Evaluation {...{ r, update }} />}
            </div>
            {tab === tabs[0] && (
              <div className="save-row row">
                <Status {...{ r, update }} />
                <button
                  className="btn solid"
                  onClick={() => {
                    update({ preset, settings })
                    save(true)
                  }}
                >
                  {saved ? <Check /> : <Save />}
                  {saved ? 'Saved' : 'Save settings'}
                </button>
              </div>
            )}
          </div>
        </div>
        {notice && (
          <div role="status" className="toast">
            {notice}
          </div>
        )}
      </div>
    </Modal>
  )
}
