import Icon from '../components/Icon.jsx'
import { LEADS, TOTAL_CONTACTS } from '../lib/leads.js'

// The highlighted tab already shows where you are, so the name is only for screen readers.
const Title = ({ children }) => <h3 className="sr-only">{children}</h3>
const card = 'rounded-2xl border border-line bg-panel p-5'
const primary = 'rounded-xl bg-navy px-5 py-2.5 text-sm font-medium text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#0a2188] hover:shadow-lg'

export function HomeView({ saved, onGo, onIndustry }) {
  const counts = Object.entries(LEADS.reduce((m, l) => ({ ...m, [l.industry]: (m[l.industry] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1]).slice(0, 6)
  const stats = [
    ['Contacts available', TOTAL_CONTACTS.toLocaleString('en-US'), 'employees', 'Search'],
    ['Leads in this sample', LEADS.length, 'search-grid', 'Search'],
    ['Saved leads', saved, 'list', 'Lists'],
  ]
  return (
    <div className="flex-1">
      <Title>Home</Title>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map(([label, value, icon, to]) => (
          <button key={label} type="button" onClick={() => onGo(to)} className={`${card} text-left transition hover:-translate-y-0.5 hover:border-cyan hover:shadow-lg`}>
            <span className="grid size-10 place-items-center rounded-full bg-ice"><Icon name={icon} /></span>
            <span className="mt-4 block text-3xl font-medium tabular-nums">{value}</span>
            <span className="text-sm text-muted">{label}</span>
          </button>
        ))}
      </div>
      <div className={`${card} mt-4`}>
        <p className="font-medium">Top industries in this sample</p>
        <p className="text-sm text-muted">Pick one to see its leads</p>
        <div className="mt-4 space-y-1">
          {counts.map(([name, n]) => (
            <button key={name} type="button" onClick={() => onIndustry(name)} className="flex w-full items-center gap-4 rounded-lg p-2 text-left text-sm transition-colors hover:bg-ice">
              <span className="w-36 shrink-0 truncate">{name}</span>
              <span className="h-2.5 flex-1 rounded-full bg-line"><span className="block h-full rounded-full bg-cyan" style={{ width: `${(n / counts[0][1]) * 100}%` }} /></span>
              <span className="w-6 text-right font-medium">{n}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ListsView({ leads, onOpen, onRemove, onGo }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Title>Lists</Title>
      {leads.length === 0 ? (
        <div className={`${card} grid flex-1 place-items-center py-16 text-center`}>
          <div>
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-ice"><Icon name="star" size={24} /></span>
            <p className="mt-4 font-medium">No saved leads yet</p>
            <p className="mt-1 mb-5 text-sm text-muted">Open a lead in Search and choose “Save to list”.</p>
            <button type="button" onClick={() => onGo('Search')} className={primary}>Find leads</button>
          </div>
        </div>
      ) : (
        <ul className="thin-scroll min-h-0 space-y-2 overflow-y-auto">
          {leads.map((l) => (
            <li key={l.id} className="flex items-center gap-3 rounded-xl border border-line bg-panel p-3 text-sm transition-colors hover:border-cyan">
              <button type="button" onClick={() => onOpen(l)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <span className="size-8 shrink-0 rounded-full" style={{ background: l.color }} />
                <span className="min-w-0"><span className="block font-medium">{l.name}</span><span className="block truncate text-muted">{l.job} · {l.company}</span></span>
              </button>
              <button type="button" onClick={() => onRemove(l.id)} className="rounded-lg px-3 py-1.5 text-[13px] text-muted transition-colors hover:bg-red-50 hover:text-red-700">Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const OPTIONS = [
  ['alerts', 'Email alerts', 'Get an email when new leads match a search'],
  ['sync', 'CRM sync', 'Send saved leads to your CRM automatically'],
  ['verified', 'Verified contacts only', 'Hide contacts that are not verified'],
]

export function SettingsView({ settings, setSettings }) {
  return (
    <div className="flex-1">
      <Title>Setting</Title>
      <div className={`${card} divide-y divide-line !py-1`}>
        {OPTIONS.map(([key, label, text]) => (
          <div key={key} className="flex items-center justify-between gap-4 py-4">
            <div><p className="font-medium">{label}</p><p className="text-sm text-muted">{text}</p></div>
            <button type="button" role="switch" aria-checked={settings[key]} aria-label={label} onClick={() => setSettings({ ...settings, [key]: !settings[key] })}
              className={`h-7 w-12 shrink-0 rounded-full p-1 transition-colors ${settings[key] ? 'bg-[#0098c4]' : 'bg-[#c3cacd] hover:bg-[#aab3b7]'}`}>
              <span className={`block size-5 rounded-full bg-white shadow transition-transform ${settings[key] ? 'translate-x-5' : ''}`} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
