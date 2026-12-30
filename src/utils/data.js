import { properties } from '../data/properties'
import catalog from '../data/catalog.json'
export { catalog }
export const statuses = ['Unreviewed', 'Shortlisted', 'Approved', 'Needs Improvement', 'Rejected']
export const presets = ['Minimal', 'Editorial', 'Expressive']
export const criteria = {
  'Visual appeal': 15,
  Originality: 15,
  'Animation quality': 15,
  'Practical usefulness': 20,
  'Framer feasibility': 10,
  'Customization potential': 10,
  'Brand alignment': 5,
  'Potential user demand': 10,
}
export const fresh = () => ({
  ratings: {},
  status: statuses[0],
  notes: '',
  favorite: false,
  preset: 'Editorial',
  settings: {},
})
export const initial = () => Object.fromEntries(catalog.map((item) => [item.id, fresh()]))
export const score = (r) =>
  Object.keys(criteria).every((k) => r.ratings[k])
    ? Object.entries(criteria).reduce((sum, [k, w]) => sum + w * r.ratings[k], 0) / 10
    : null
export const findItem = (id) => catalog.find((x) => x.id === id)
const columns = [
  'Component',
  'Status',
  'Favorite',
  'Preferred preset',
  ...Object.keys(criteria),
  'Overall',
  'Notes',
  'Settings',
]
function quote(value) {
  return '"' + String(value ?? '').replaceAll('"', '""') + '"'
}
function parseCSV(text) {
  const rows = []
  let row = [],
    value = '',
    quoted = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (ch === '"') {
      if (quoted && text[i + 1] === '"') {
        value += '"'
        i++
      } else quoted = !quoted
    } else if (!quoted && ch === ',') {
      row.push(value)
      value = ''
    } else if (!quoted && (ch === '\n' || ch === '\r')) {
      if (row.length || value) rows.push([...row, value])
      row = []
      value = ''
    } else value += ch
  }
  if (quoted) throw Error('Unclosed quote')
  if (row.length || value) rows.push([...row, value])
  const head = rows.shift()
  if (!head || columns.some((k) => !head.includes(k))) throw Error('Unexpected column names')
  return Object.fromEntries(
    rows.map((cells) => {
      const get = (k) => cells[head.indexOf(k)]
      const ratings = Object.fromEntries(
        Object.keys(criteria)
          .filter((k) => get(k))
          .map((k) => [k, Number(get(k))]),
      )
      return [
        get('Component').toLowerCase(),
        {
          ratings,
          status: get('Status'),
          favorite: get('Favorite') === 'true',
          preset: get('Preferred preset'),
          notes: get('Notes').replace(/^'(?=[=+@\-\t\r'])/, ''),
          settings: JSON.parse(get('Settings') || '{}'),
        },
      ]
    }),
  )
}
export function exportRecords(records, format) {
  const json = format === 'json'
  const body = json
    ? JSON.stringify({ version: 1, records }, null, 2)
    : '\ufeff' +
      [
        columns,
        ...catalog.map(({ id, name }) => {
          const r = records[id]
          return [
            name,
            r.status,
            r.favorite,
            r.preset,
            ...Object.keys(criteria).map((k) => r.ratings[k]),
            score(r),
            r.notes.replace(/^(?=[=+@\-\t\r'])/, "'"),
            JSON.stringify(r.settings),
          ]
        }),
      ]
        .map((row) => row.map(quote).join(','))
        .join('\r\n')
  const link = document.createElement('a')
  link.href = URL.createObjectURL(
    new Blob([body], { type: json ? 'application/json' : 'text/csv;charset=utf-8' }),
  )
  link.download = 'vectorvibe-evaluations.' + format
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 5000)
}
export function importRecords(input) {
  const data = input.trimStart()
  const records = data.startsWith('{') ? JSON.parse(data).records : parseCSV(data)
  if (!records || !Object.keys(records).length) throw Error('No evaluations found')
  const assert = (ok) => {
    if (!ok) throw Error('Invalid component or preference')
  }
  const clean = {}
  for (const [id, r] of Object.entries(records)) {
    const item = findItem(id)
    assert(
      item &&
        statuses.includes(r.status) &&
        presets.includes(r.preset) &&
        typeof r.notes === 'string' &&
        typeof r.favorite === 'boolean',
    )
    for (const [k, v] of Object.entries(r.ratings))
      assert(Object.hasOwn(criteria, k) && Number.isInteger(v) && v >= 1 && v <= 10)
    for (const [preset, settings] of Object.entries(r.settings)) {
      assert(presets.includes(preset))
      const inputs = properties(item, {
        ...item.base,
        ...item.variants[preset],
        ...settings,
        ease: 'Spring',
        preset,
      })
      for (const [k, v] of Object.entries(settings)) {
        const control = inputs.find((input) => input.k === k)
        assert(control || k === 'curve')
        if (control?.range)
          assert(typeof v === 'number' && v >= control.range[0] && v <= control.range[1])
        if (control?.options) assert(control.options.includes(String(v)))
        if (['bg', 'fg', 'accent'].includes(k)) assert(/^#[0-9a-f]{6}$/i.test(v))
        if (typeof v === 'string') assert(v.length <= 90)
        const ref = item.base[k] ?? { stiffness: 165, damping: 17, curve: [] }[k]
        assert(ref !== undefined && typeof ref === typeof v)
        if (typeof v === 'number') assert(Number.isFinite(v) && v >= -5 && v <= 20000)
        if (k === 'curve') assert(Array.isArray(v) && v.length === 4 && v.every(Number.isFinite))
        if (k === 'direction')
          assert((id === 'drift' ? ['Left', 'Right'] : ['Up', 'Down', 'Left', 'Right']).includes(v))
        if (k === 'status') assert(['Available', 'Busy', 'Away', 'Offline'].includes(v))
        if (k === 'rows') assert(v === 1 || v === 2)
      }
    }
    clean[id] = { ...fresh(), ...r }
  }
  return clean
}
