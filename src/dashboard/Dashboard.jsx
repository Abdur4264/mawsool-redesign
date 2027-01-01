import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logos/mawsool.svg'
import Icon from '../components/Icon.jsx'
import { LEADS, applyFilters, countSet, queryToFilters } from '../lib/leads.js'
import FiltersPanel from './FiltersPanel.jsx'
import ResultsTable from './ResultsTable.jsx'
import LeadDrawer from './LeadDrawer.jsx'
import { HomeView, ListsView, SettingsView } from './Views.jsx'

const TABS = [['Home', 'home'], ['Search', 'search-grid'], ['Lists', 'list'], ['Setting', 'setting']]

export default function Dashboard({ compact }) {
  const [tab, setTab] = useState('Search')
  const [draft, setDraft] = useState({}) // filters being edited
  const [applied, setApplied] = useState({}) // filters the table uses
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState([])
  const [lead, setLead] = useState(null)
  const [toast, setToast] = useState('')
  const [settings, setSettings] = useState({ alerts: true, sync: false, verified: true })
  const timers = useRef({})

  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), [])

  const notify = (msg) => {
    setToast(msg)
    clearTimeout(timers.current.toast)
    timers.current.toast = setTimeout(() => setToast(''), 2600)
  }
  const run = (filters) => {
    setLead(null)
    setDraft(filters)
    setLoading(true)
    clearTimeout(timers.current.run)
    timers.current.run = setTimeout(() => { setApplied(filters); setLoading(false) }, 550)
  }
  const askAi = (text) => {
    const filters = queryToFilters(text)
    if (!countSet(filters)) { notify('Try naming a role, industry or location'); return false }
    run(filters)
    notify(`AI set ${countSet(filters)} filter${countSet(filters) > 1 ? 's' : ''} for you`)
    return true
  }
  const toggleSave = (id) => {
    const isSaved = saved.includes(id)
    setSaved(isSaved ? saved.filter((s) => s !== id) : [...saved, id])
    notify(isSaved ? 'Removed from your list' : 'Saved to your list')
  }
  const go = (t) => { setTab(t); setLead(null) }

  const results = applyFilters(applied)
  const filtered = countSet(applied) > 0

  return (
    <div className={`relative flex text-dash ${compact ? 'flex-col' : 'h-full'}`}>
      <aside className={`flex shrink-0 bg-ice ${compact ? 'p-2 sm:p-3' : 'w-[220px] flex-col justify-between px-4 pt-7 pb-6'}`}>
        <div className={compact ? 'contents' : 'space-y-7'}>
          {!compact && <img src={logo} alt="Mawsool" className="ml-2 w-[140px]" />}
          <div role="tablist" aria-label="Dashboard" aria-orientation={compact ? 'horizontal' : 'vertical'} className={`flex ${compact ? 'w-full gap-1' : 'flex-col gap-2'}`}>
            {TABS.map(([name, icon]) => (
              <button key={name} type="button" role="tab" aria-selected={tab === name} onClick={() => go(name)}
                className={`relative flex h-11 items-center rounded-full font-medium ${compact ? 'flex-1 justify-center gap-1 px-1 text-[13px] sm:text-[15px]' : 'gap-2.5 px-4 text-[15px]'} whitespace-nowrap transition-colors ${tab === name ? 'bg-white' : 'hover:bg-white/45'}`}>
                <Icon name={icon} size={compact ? 16 : 20} className={compact ? 'max-[360px]:hidden' : ''} /> {name}
                {name === 'Lists' && saved.length > 0 && <span className={`rounded-full bg-navy text-white ${compact ? 'absolute -top-1 right-1 px-1.5 text-[10px] leading-4' : 'ml-auto px-2 text-xs leading-5'}`}>{saved.length}</span>}
              </button>
            ))}
          </div>
        </div>
        {!compact && (
          <div className="space-y-5">
            <div className="relative flex h-[212px] flex-col justify-between overflow-hidden rounded-2xl bg-[linear-gradient(274deg,#5d17d5_-45.73%,#00d2ff_96.42%)] p-4 text-white">
              {[[128, -14], [166, 4], [134, 30], [172, 46]].map(([x, y]) => <span key={x} className="absolute size-8 rounded-full bg-white/15" style={{ left: x, top: y }} />)}
              <span className="grid size-10 place-items-center rounded-lg bg-white">
                <span className="block w-[26.5px] overflow-hidden"><img src={logo} alt="" className="w-[100px] max-w-none" /></span>
              </span>
              <div>
                <p className="text-[13px] leading-[19px]">Download Mawsool<br />Chrome Extension</p>
                <button type="button" onClick={() => notify('Demo only: link this to the Chrome Web Store')} className="mt-3.5 rounded-[10px] bg-navy px-4 py-2 text-xs font-medium transition hover:-translate-y-0.5 hover:bg-white hover:text-navy hover:shadow-lg active:translate-y-0">Download</button>
              </div>
            </div>
            <button type="button" onClick={() => go('Setting')} className="flex w-full items-center gap-2.5 rounded-full text-left text-sm font-medium transition-colors hover:bg-white/70">
              <span className="grid size-9 place-items-center rounded-full bg-navy text-[13px] text-white">OA</span> Osama Abdelhadi
            </button>
          </div>
        )}
      </aside>

      <div className={`flex min-w-0 flex-1 flex-col ${compact ? 'p-3' : 'px-6 pt-6 pb-5'}`}>
        <div className="flex min-h-0 flex-1 flex-col">
          {tab === 'Search' && (
            <div className={`flex min-h-0 flex-1 gap-5 ${compact ? 'flex-col' : ''}`}>
              <FiltersPanel compact={compact} draft={draft} setDraft={setDraft} onApply={() => run(draft)} onClear={() => run({})} onAsk={askAi} dirty={JSON.stringify(draft) !== JSON.stringify(applied)} />
              <ResultsTable compact={compact} leads={results} filtered={filtered} loading={loading} saved={saved} activeId={lead?.id} onOpen={setLead} onClear={() => run({})} />
            </div>
          )}
          {tab === 'Home' && <HomeView saved={saved.length} onGo={go} onIndustry={(i) => { go('Search'); run({ industry: [i] }) }} />}
          {tab === 'Lists' && <ListsView leads={LEADS.filter((l) => saved.includes(l.id))} onOpen={setLead} onRemove={toggleSave} onGo={go} />}
          {tab === 'Setting' && <SettingsView settings={settings} setSettings={setSettings} />}
        </div>
        <footer className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted">
          <span className="font-medium text-dash">Copyright © 2026 Mawsool</span>
          {['Privacy Policy', 'Terms and conditions', 'Contact', 'Linkedin'].map((l) => (
            <button key={l} type="button" onClick={() => notify(`Demo only: link “${l}” to the real page`)} className="hover:text-dash hover:underline">{l}</button>
          ))}
        </footer>
      </div>

      {lead && <LeadDrawer lead={lead} saved={saved.includes(lead.id)} onSave={() => toggleSave(lead.id)} onClose={() => setLead(null)} compact={compact} />}

      <div role="status" className="pointer-events-none absolute inset-x-0 bottom-6 z-30 grid place-items-center px-4">
        {toast && (
          <span className="animate-pop pointer-events-auto flex items-center gap-3 rounded-full bg-dash py-2.5 pr-3 pl-5 text-sm text-white shadow-xl">
            {toast} <button type="button" aria-label="Dismiss" onClick={() => setToast('')} className="rounded-full p-1 hover:bg-white/15"><Icon name="close" size={14} /></button>
          </span>
        )}
      </div>
    </div>
  )
}
