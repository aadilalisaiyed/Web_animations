import React, { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Copy, X } from 'lucide-react'
import { statuses, score } from '../utils/data'
export function Icon({ icon: Symbol, label, active, className = '', ...props }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className={'icon ' + className + (active ? ' selected' : '')}
      {...props}
    >
      <Symbol size={17} strokeWidth={1.75} />
    </button>
  )
}
export function Select({ label, value, options, change, children, className = '' }) {
  return (
    <label className={'select ' + className}>
      {children || value}
      <ChevronDown size={13} />
      <select aria-label={label} value={value} onChange={(e) => change(e.target.value)}>
        {options.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  )
}
export function Status({ r, update }) {
  return (
    <Select
      label="Decision status"
      className="status"
      options={statuses}
      value={r.status}
      change={(status) => update({ status })}
    >
      <i data-status={r.status} />
      {r.status}
    </Select>
  )
}
export function Score({ r }) {
  return (
    <span className="score">
      {score(r) ?? '—'} <small>/ 100</small>
    </span>
  )
}
export function CopyButton({ value }) {
  const [ok, set] = useState('')
  return (
    <button
      className="btn"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          set('Copied')
        } catch {
          const input = document.createElement('textarea')
          input.value = value
          ;(document.querySelector('dialog[open]') || document.body).append(input)
          input.select()
          set(document.execCommand('copy') ? 'Copied' : 'Select text to copy')
          input.remove()
        }
        setTimeout(() => set(''), 1800)
      }}
    >
      {ok ? <Check /> : <Copy />}
      {ok || 'Copy'}
    </button>
  )
}
export function Modal({ close, children, wide = false, label }) {
  const el = useRef(null)
  useEffect(() => {
    const dialog = el.current
    dialog.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = old
      dialog.close()
    }
  }, [])
  return (
    <dialog
      aria-label={label}
      ref={el}
      className={wide ? 'wide' : ''}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === el.current) close()
      }}
    >
      <div className="dialog-scroll">
        {!wide && (
          <div className="row modal-head">
            <h2>{label}</h2>
            <Icon icon={X} label="Close" onClick={close} />
          </div>
        )}
        {children}
      </div>
    </dialog>
  )
}
