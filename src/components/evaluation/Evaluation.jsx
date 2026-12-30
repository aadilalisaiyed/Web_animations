import React, { useState } from 'react'
import { criteria, fresh, exportRecords, importRecords } from '../../utils/data'
import { Score, Status, Modal } from '../ui'
import { Download, Upload, RotateCcw } from 'lucide-react'
export default function Evaluation({ r, update }) {
  const [confirm, set] = useState(false)
  return (
    <div className="evaluation">
      <div className="row">
        <Status {...{ r, update }} />
        <Score r={r} />
      </div>
      <p>Rate all eight criteria to see your weighted score. Select a rating again to clear it.</p>
      {Object.entries(criteria).map(([k, weight]) => (
        <fieldset key={k}>
          <legend>
            {k} <small>{weight}%</small>
          </legend>
          <div className="ratings">
            {Array.from({ length: 10 }, (_, j) => (
              <button
                key={j}
                aria-pressed={r.ratings[k] === j + 1}
                onClick={() => {
                  const ratings = { ...r.ratings }
                  if (ratings[k] === j + 1) delete ratings[k]
                  else ratings[k] = j + 1
                  update({ ratings })
                }}
              >
                {j + 1}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
      <label>
        Personal notes
        <textarea
          value={r.notes}
          onChange={(e) => update({ notes: e.target.value })}
          rows="4"
          placeholder="What would you change?"
        />
      </label>
      {confirm ? (
        <div className="row">
          <button
            className="btn solid"
            onClick={() => {
              update({ ratings: {}, notes: '', status: fresh().status })
              set(false)
            }}
          >
            Clear evaluation
          </button>
          <button onClick={() => set(false)}>Cancel</button>
        </div>
      ) : (
        <button className="btn" onClick={() => set(true)}>
          <RotateCcw /> Reset evaluation
        </button>
      )}
    </div>
  )
}
export function Exchange({ records, merge, close }) {
  const [load, prepare] = useState(null),
    [error, warn] = useState('')
  return (
    <Modal close={close} label="Evaluation data">
      <div className="exchange">
        <p>
          Ratings, decisions, notes, favorites and saved presets live in this browser. Export a backup to
          move them to another device.
        </p>
        <div className="row">
          {['json', 'csv'].map((fmt) => (
            <button className="btn" key={fmt} onClick={() => exportRecords(records, fmt)}>
              <Download />
              Export {fmt.toUpperCase()}
            </button>
          ))}
        </div>
        <label className="btn upload">
          <Upload />
          Import JSON or CSV
          <input
            type="file"
            accept=".json,.csv"
            onChange={async (e) => {
              let file = e.target.files[0]
              if (!file) return
              e.target.value = ''
              prepare(null)
              warn('')
              try {
                prepare(importRecords(await file.text()))
              } catch {
                warn('Could not read that file. Choose a VectorVibe Lab export.')
              }
            }}
          />
        </label>
        {error && <p role="alert">{error}</p>}
        {load && (
          <>
            <p>
              Replace {Object.keys(load).length} matching records? This will overwrite their saved
              preferences and ratings.
            </p>
            <button
              className="btn solid"
              onClick={() => {
                merge(load)
                close()
              }}
            >
              Confirm import
            </button>
          </>
        )}
      </div>
    </Modal>
  )
}
