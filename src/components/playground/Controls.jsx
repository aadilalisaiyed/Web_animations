import React from 'react'
import { Select } from '../ui'
import { properties } from '../../data/properties'
export { properties } from '../../data/properties'
export default function Controls({ item, c, set }) {
  const props = properties(item, c)
  const render = ({ k, label, options, range }) => {
    const value = c[k] ?? (k === 'stiffness' ? 165 : 17)
    const id = 'prop-' + k
    if (options)
      return (
        <div className="field compact" key={k}>
          <span>{label}</span>
          <Select
            label={label}
            options={options}
            value={value}
            change={(v) => set(k, k === 'rows' ? Number(v) : v)}
          />
        </div>
      )
    if (range) {
      const [min, max, step = 1, unit = 'px'] = range
      return (
        <label className="field" key={k} htmlFor={id}>
          <span>
            {label}
            <output>
              {value}
              {unit}
            </output>
          </span>
          <input
            id={id}
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => set(k, +e.target.value)}
          />
        </label>
      )
    }
    return (
      <label className="field compact" key={k}>
        {label}
        <input
          aria-label={label}
          type={['fg', 'bg', 'accent'].includes(k) ? 'color' : 'text'}
          value={value}
          maxLength="90"
          onChange={(e) => set(k, e.target.value)}
        />
      </label>
    )
  }
  const motion =
    'duration delay stagger ease stiffness damping intensity distance textTravel rotation blur scale period interval textDelay velocity slow boost opacity reduction'.split(
      ' ',
    )
  const curve = c.curve || [0.16, 1, 0.3, 1]
  return (
    <>
      <h3>Motion</h3>
      {motion
        .map((k) => props.find((p) => p.k === k))
        .filter(Boolean)
        .map(render)}
      {c.ease === 'Custom' && (
        <div className="curve">
          <p>Custom cubic-bezier</p>
          {curve.map((n, i) => (
            <label key={i}>
              {['X1', 'Y1', 'X2', 'Y2'][i]}
              <input
                type="number"
                step=".01"
                min={i % 2 ? -1 : 0}
                max={i % 2 ? 2 : 1}
                value={n}
                onChange={(e) => {
                  const copy = [...curve]
                  copy[i] = Math.max(+e.target.min, Math.min(+e.target.max, +e.target.value))
                  set('curve', copy)
                }}
              />
            </label>
          ))}
        </div>
      )}
      <h3>Appearance & interaction</h3>
      {props.filter((p) => !motion.includes(p.k)).map(render)}
    </>
  )
}
