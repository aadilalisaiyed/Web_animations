import React, { useEffect, useRef, useState } from 'react'
import {
  Search,
  SlidersHorizontal,
  ArrowDownWideNarrow,
  LayoutGrid,
  List,
  Heart,
  RotateCcw,
  Maximize2,
  Columns2,
  MousePointer2,
  Shapes,
  ChartNoAxesColumn,
  X,
  Check,
  Bookmark,
} from 'lucide-react'
import { catalog, statuses, score } from '../../utils/data'
import { Icon, Status, Select } from '../ui'
import Stage from './Stage'
function Intro({ records }) {
  return (
    <section className="hero">
      <div>
        <div className="eyebrow">
          <i />
          Free Component Collection
        </div>
        <h1>
          Small interactions.
          <br />
          <em>Remarkable experiences.</em>
        </h1>
      </div>
      <div className="overview">
        <p>
          Explore live Framer components, fine-tune their motion, and shortlist the ones worth building.
        </p>
        <div className="stats">
          {['Components', 'Shortlisted', 'Approved', 'Rejected'].map((label, i) => (
            <div key={label}>
              <strong>
                {String(
                  i ? Object.values(records).filter((r) => r.status === label).length : catalog.length,
                ).padStart(2, '0')}
              </strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
function Card({ item, r, update, open, toggle, chosen }) {
  const [seq, replay] = useState(0)
  return (
    <article className="card" aria-label={item.name}>
      <div className="preview">
        <Stage item={item} preset={r.preset} changes={r.settings[r.preset]} sequence={seq} />
        <span className="number">{item.number}</span>
        <div className="overlay">
          <Icon
            icon={Heart}
            label={(r.favorite ? 'Unfavorite ' : 'Favorite ') + item.name}
            aria-pressed={r.favorite}
            active={r.favorite}
            onClick={() => update({ favorite: !r.favorite })}
          />
          <Icon icon={Maximize2} label={'Expand ' + item.name} onClick={open} />
        </div>
        <Icon
          icon={RotateCcw}
          label={'Replay ' + item.name}
          className="again"
          onClick={() => replay(seq + 1)}
        />
      </div>
      <div className="summary">
        <div className="row">
          <div className="card-title">
            <button onClick={open}>{item.name}</button>
            <span className="free">Free</span>
          </div>
          <Status {...{ r, update }} />
        </div>
        <p>{item.title}</p>
        <p className="full-copy">{item.description}</p>
        <div className="row tags">
          <span>
            <Shapes />
            {item.category}
          </span>
          <span>
            <ChartNoAxesColumn />
            {item.difficulty}
          </span>
          <span>
            <MousePointer2 />
            {item.trigger}
          </span>
          <Icon
            icon={chosen ? Check : Columns2}
            active={chosen}
            aria-pressed={chosen}
            label={(chosen ? 'Remove from comparison' : 'Add to comparison') + ' · ' + item.name}
            onClick={toggle}
          />
        </div>
      </div>
    </article>
  )
}
const opts = (key) => [...new Set(catalog.map((x) => x[key]))].sort()
const defaults = {
  category: 'All categories',
  difficulty: 'Any difficulty',
  trigger: 'All interactions',
  status: 'All statuses',
  favorites: false,
}
const sorts = ['Component number', 'Name A–Z', 'Highest score', 'Lowest score', 'Difficulty']
export default function Gallery({ records, open, change, view, layout, setLayout, picks, toggle }) {
  const [q, search] = useState(''),
    [filters, filter] = useState(defaults),
    [sort, order] = useState(sorts[0]),
    [extra, expand] = useState(false)
  const input = useRef(null)
  useEffect(() => {
    const focus = (e) => {
      if (
        e.key === '/' &&
        !e.target.closest('input,textarea,select,dialog') &&
        !document.querySelector('dialog[open]')
      ) {
        e.preventDefault()
        input.current.focus()
      }
    }
    window.addEventListener('keydown', focus)
    return () => window.removeEventListener('keydown', focus)
  }, [])
  const choose = (key, options, label) => (
    <Select
      label={label}
      options={[defaults[key], ...options]}
      value={filters[key]}
      change={(v) => filter({ ...filters, [key]: v })}
    />
  )
  const active = Object.keys(filters).filter(
    (k) => k !== 'category' && filters[k] !== defaults[k],
  ).length
  const list = catalog
    .filter((item) => {
      let r = records[item.id]
      return (
        (view === 'Gallery' || r.status === 'Shortlisted') &&
        (!filters.favorites || r.favorite) &&
        ['category', 'difficulty', 'trigger', 'status'].every(
          (k) => filters[k] === defaults[k] || filters[k] === (item[k] || r[k]),
        ) &&
        [item.number, item.name, item.title, item.description, item.category, item.trigger]
          .join(' ')
          .toLowerCase()
          .includes(q.trim().toLowerCase())
      )
    })
    .sort((a, b) => {
      const value = (it, sign) => (score(records[it.id]) ?? Infinity * sign) * sign
      if (sort === sorts[1]) return a.name.localeCompare(b.name)
      if (sort === sorts[2] || sort === sorts[3]) {
        const sign = sort === sorts[2] ? -1 : 1
        return value(a, sign) - value(b, sign)
      }
      if (sort === sorts[4]) {
        const scale = ['Easy', 'Intermediate', 'Advanced']
        return scale.indexOf(a.difficulty) - scale.indexOf(b.difficulty)
      }
      return 0
    })
  const clear = () => {
    search('')
    filter(defaults)
    order(sorts[0])
  }
  return (
    <>
      {view === 'Gallery' ? (
        <Intro records={records} />
      ) : (
        <section className="subhero">
          <div className="eyebrow">
            <Bookmark size={15} />
            Saved decisions
          </div>
          <h1>
            Shortlisted <em>components.</em>
          </h1>
        </section>
      )}
      <div className="toolbar">
        <div className="search">
          <Search size={18} />
          <input
            ref={input}
            aria-label="Search components"
            placeholder="Search components..."
            value={q}
            onChange={(e) => search(e.target.value)}
          />
          {q ? <Icon icon={X} label="Clear search" onClick={() => search('')} /> : <kbd>/</kbd>}
        </div>
        <div className="primary-filters">
          {choose('category', opts('category'), 'Category')}
          <button
            className={'btn filter' + (active ? ' chosen' : '')}
            aria-label="Filters"
            aria-expanded={extra}
            onClick={() => expand(!extra)}
          >
            <SlidersHorizontal />
            Filters{active ? ' · ' + active : ''}
          </button>
        </div>
        <div className="sort-view">
          <Select label="Sort by" className="order" options={sorts} value={sort} change={order}>
            <ArrowDownWideNarrow size={17} />
            <span>{sort === sorts[0] ? 'Default' : sort}</span>
          </Select>
          <div className="toggle">
            <Icon
              icon={LayoutGrid}
              active={layout === 'Grid'}
              label="Grid view"
              onClick={() => setLayout('Grid')}
            />
            <Icon
              icon={List}
              active={layout === 'List'}
              label="List view"
              onClick={() => setLayout('List')}
            />
          </div>
        </div>
      </div>
      {extra && (
        <div className="extra">
          {choose('difficulty', opts('difficulty'), 'Difficulty')}
          {choose('trigger', opts('trigger'), 'Interaction')}
          {choose('status', statuses, 'Evaluation status')}
          <button
            className={'btn' + (filters.favorites ? ' chosen' : '')}
            aria-pressed={filters.favorites}
            onClick={() => filter({ ...filters, favorites: !filters.favorites })}
          >
            <Heart />
            Favorites
          </button>
          <button className="subtle" onClick={clear}>
            Clear all
          </button>
        </div>
      )}
      {list.length ? (
        <section className={'cards ' + layout} aria-label="Component collection">
          {list.map((item) => {
            const r = records[item.id],
              key = item.id + ':' + r.preset
            return (
              <Card
                key={item.id}
                {...{ r, item }}
                update={(data) => change(item.id, data)}
                open={() => open(item.id)}
                chosen={picks.includes(key)}
                toggle={() => toggle(key)}
              />
            )
          })}
        </section>
      ) : (
        <div className="empty">
          <h2>
            {view === 'Shortlisted' && !Object.values(records).some((r) => r.status === 'Shortlisted')
              ? 'Your shortlist is empty.'
              : 'No matching components.'}
          </h2>
          {view === 'Shortlisted' ? (
            <p>Choose Shortlisted from a component’s decision menu in the gallery.</p>
          ) : null}
          <button className="btn" onClick={clear}>
            Clear filters
          </button>
        </div>
      )}
    </>
  )
}
