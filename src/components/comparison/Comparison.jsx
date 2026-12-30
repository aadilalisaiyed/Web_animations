import React, { useState } from 'react'
import { X, Plus, RotateCcw, ArrowUpRight } from 'lucide-react'
import { catalog, findItem, presets, criteria } from '../../utils/data'
import { Icon, Status, Score, Select } from '../ui'
import Stage, { getConfig } from '../gallery/Stage'
import { properties } from '../playground/Controls'
export default function Comparison({ picks, pick, change, records, open }) {
  const [seq, replay] = useState(0)
  function replace(i, entry) {
    if (picks.includes(entry)) return
    const next = [...picks]
    next[i] = entry
    pick(next)
  }
  return (
    <>
      <section className="subhero comparehead">
        <div>
          <div className="eyebrow">
            <i />
            Side by side
          </div>
          <h1>
            Compare <em>motion.</em>
          </h1>
        </div>
        <button className="btn solid" disabled={!picks.length} onClick={() => replay(seq + 1)}>
          <RotateCcw />
          Replay together
        </button>
      </section>
      <p className="compare-copy">
        Choose up to three previews. Presets share a component’s rating, decision and notes.
      </p>
      <div className="compare-scroll">
        <div className="comparison">
          {[0, 1, 2].map((i) => {
            const pair = picks[i],
              [id, preset] = pair?.split(':') || [],
              item = findItem(id),
              r = records[id],
              c = item && getConfig(item, preset, r.settings[preset])
            const available = catalog.filter(
              (it) => presets.some((p) => !picks.includes(it.id + ':' + p)) || it === item,
            )
            const select = (name) => {
              const it = catalog.find((x) => x.name === name)
              if (!it) return
              const options = [records[it.id].preset, ...presets]
              replace(
                Math.min(i, picks.length),
                it.id + ':' + options.find((p) => !picks.includes(it.id + ':' + p)),
              )
            }
            return (
              <article key={i}>
                <div className="row compare-top">
                  <Select
                    label={'Component ' + (i + 1)}
                    options={[...(!item ? ['Add component'] : []), ...available.map((v) => v.name)]}
                    value={item?.name || 'Add component'}
                    change={select}
                  >
                    {!item && <Plus size={15} />}
                    {item?.name || 'Add component'}
                  </Select>
                  {item && (
                    <>
                      <Select
                        label={'Preset ' + (i + 1)}
                        options={presets.filter((p) => preset === p || !picks.includes(id + ':' + p))}
                        value={preset}
                        change={(v) => replace(i, id + ':' + v)}
                      />
                      <Icon
                        icon={X}
                        label="Remove preview"
                        onClick={() => pick(picks.filter((x) => x !== pair))}
                      />
                    </>
                  )}
                </div>
                {!item ? (
                  <label className="placeholder">
                    <Plus size={22} />
                    Choose a preview
                    <select
                      aria-label={'Choose preview ' + (i + 1)}
                      value=""
                      onChange={(e) => select(e.target.value)}
                    >
                      <option value="">Choose component</option>
                      {available.map((it) => (
                        <option key={it.id}>{it.name}</option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <>
                    <div className="preview">
                      <Stage
                        key={pair}
                        {...{ item, preset }}
                        changes={r.settings[preset]}
                        sequence={seq}
                      />
                    </div>
                    <button className="row open-details" onClick={() => open(item.id)}>
                      {item.title}
                      <ArrowUpRight size={17} />
                    </button>
                    <div className="row">
                      <Status r={r} update={(data) => change(id, data)} />
                      <Score r={r} />
                    </div>
                    <dl>
                      {Object.entries({
                        Complexity: item.difficulty,
                        Interaction: item.trigger,
                        Duration: c.duration + ' ms',
                        Delay: c.delay + ' ms',
                        Easing: c.ease,
                      }).map(([k, v]) => (
                        <div className="row" key={k}>
                          <dt>{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <h3>Ratings</h3>
                    <dl>
                      {Object.keys(criteria).map((k) => (
                        <div key={k} className="row">
                          <dt>{k}</dt>
                          <dd>{r.ratings[k] ?? '—'}</dd>
                        </div>
                      ))}
                    </dl>
                    <label>
                      Personal notes
                      <textarea
                        rows={4}
                        value={r.notes}
                        onChange={(e) => change(id, { notes: e.target.value })}
                      />
                    </label>
                    <h3>Motion & customization</h3>
                    <p>{item.motion}</p>
                    <dl>
                      {properties(item, c).map(({ k, label, range }) => (
                        <div key={k} className="row">
                          <dt>{label}</dt>
                          <dd>
                            {c[k] ?? (k === 'stiffness' ? 165 : 17)}
                            {range ? (range[3] ?? 'px') : ''}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </>
  )
}
