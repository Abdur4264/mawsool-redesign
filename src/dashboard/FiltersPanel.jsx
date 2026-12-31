import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { FILTERS, countSet, isSet } from '../lib/leads.js'

const field = 'h-9 w-full rounded-lg border border-line bg-white px-3 text-[13px] outline-none focus:border-cyan focus:ring-2 focus:ring-cyan/25'

function Control({ filter: f, value, onChange, onApply }) {
  if (f.type === 'multi') {
    const list = value ?? []
    return (
      <div className="thin-scroll max-h-40 space-y-0.5 overflow-y-auto">
        {f.options.map((o) => (
          <label key={o} className="flex cursor-pointer items-center gap-2 rounded-md px-1.5 py-1 text-[13px] hover:bg-ice">
            <input type="checkbox" className="size-3.5 accent-navy" checked={list.includes(o)} onChange={() => onChange(list.includes(o) ? list.filter((x) => x !== o) : [...list, o])} /> {o}
          </label>
        ))}
      </div>
    )
  }
  if (f.type === 'text') {
    return <input aria-label={f.label} className={field} placeholder={f.placeholder} value={value ?? ''} onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && onApply()} />
  }
  if (f.type === 'min') {
    return (
      <label className="block text-[13px]">
        {value ? `At least ${value} year${value > 1 ? 's' : ''}` : 'Any'}
        <input type="range" aria-label={f.label} min="0" max={f.max} value={value ?? 0} onChange={(e) => onChange(+e.target.value)} className="mt-1 block w-full accent-navy" />
      </label>
    )
  }
  return (
    <label className="flex cursor-pointer items-center gap-2 text-[13px]">
      <input type="checkbox" className="size-3.5 accent-navy" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} /> {f.text}
    </label>
  )
}

function FilterRow({ filter: f, value, open, onToggle, onChange, onApply }) {
  const n = Array.isArray(value) ? value.length : 1
  return (
    <div className={`shrink-0 rounded-xl border bg-panel transition-colors ${open ? 'border-cyan' : 'border-line hover:border-cyan/60'}`}>
      <button type="button" aria-expanded={open} onClick={onToggle} className="flex h-[46px] w-full items-center gap-3 pr-3.5 pl-2.5 text-left text-sm">
        <span className="grid size-8 place-items-center rounded-full bg-ice"><Icon name={f.icon} size={16} /></span>
        <span className="flex flex-1 items-center gap-1.5">{f.label}{f.help && <span title={f.help} className="text-muted"><Icon name="help" size={16} /></span>}</span>
        {isSet(value) && <span className="rounded-full bg-navy px-1.5 text-[11px] leading-[18px] text-white">{n}</span>}
        <Icon name="chevron-down" size={16} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="animate-pop px-3 pb-3"><Control filter={f} value={value} onChange={onChange} onApply={onApply} /></div>}
    </div>
  )
}

const EXAMPLES = ['Designers in Michigan', 'Automotive, over 100 employees']

export default function FiltersPanel({ compact, draft, setDraft, onApply, onClear, onAsk, dirty }) {
  const [open, setOpen] = useState(null)
  const [show, setShow] = useState(false) // phones only: filters open or closed
  const [ask, setAsk] = useState(false)
  const [text, setText] = useState('')

  const row = (f) => (
    <FilterRow key={f.key} filter={f} value={draft[f.key]} open={open === f.key} onApply={onApply}
      onToggle={() => setOpen(open === f.key ? null : f.key)} onChange={(v) => setDraft({ ...draft, [f.key]: v })} />
  )
  const send = (t) => { if (t.trim() && onAsk(t)) { setAsk(false); setText('') } }
  const btn = 'flex h-[46px] w-full items-center justify-center gap-2 rounded-xl text-sm font-medium text-white transition duration-200 hover:-translate-y-0.5 active:translate-y-0'

  const clearAll = countSet(draft) > 0 && <button type="button" onClick={() => { onClear(); setShow(false) }} className="text-[13px] font-normal text-[#0072a3] hover:underline">Clear all</button>

  const list = (
    <>
      {FILTERS.filter((f) => !f.advanced).map(row)}
      <p className="mt-2 text-[15px] font-medium">Advanced Filters</p>
      {FILTERS.filter((f) => f.advanced).map(row)}
    </>
  )

  const askForm = ask && (
    <form onSubmit={(e) => { e.preventDefault(); send(text) }} className={`animate-pop z-20 rounded-2xl border border-line bg-white p-3 shadow-xl ${compact ? '' : 'absolute inset-x-0 bottom-[108px]'}`}>
      <label htmlFor="ai-query" className="text-[13px] font-medium">Describe the leads you want</label>
      <input id="ai-query" autoFocus value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); setAsk(false) } }} placeholder="e.g. Designers in Illinois" className={`${field} mt-2`} />
      <div className="mt-2 flex flex-wrap gap-1.5">
        {EXAMPLES.map((x) => <button key={x} type="button" onClick={() => { setText(x); send(x) }} className="rounded-full bg-ice px-2.5 py-1 text-xs hover:bg-cyan">{x}</button>)}
      </div>
    </form>
  )

  const searchButton = (
    <button type="button" onClick={() => { onApply(); setShow(false) }} className={`${btn} bg-navy hover:bg-[#0a2188] hover:shadow-[0_8px_20px_rgb(4_20_92/0.3)]`}>
      <Icon name="search" size={18} /> Search Filter {dirty && <span className="size-2 rounded-full bg-cyan" title="Filters changed" />}
    </button>
  )

  const aiButton = (
    <button type="button" aria-expanded={ask} onClick={() => { if (ask && text.trim()) send(text); else { setAsk(!ask); setShow(false) } }}
      className={`${btn} bg-[linear-gradient(274deg,#5d17d5,#00d2ff_96.42%)] bg-[length:130%_100%] hover:bg-right hover:shadow-[0_8px_20px_rgb(93_23_213/0.35)]`}>
      <Icon name="wand" size={18} /> Submit AI Query
    </button>
  )

  // Phones: AI button on the left, filter icon on the right. The filters and Search Filter open from the icon.
  if (compact) {
    const n = countSet(draft)
    return (
      <div className="flex flex-col gap-3">
        <div className="flex gap-2">
          {aiButton}
          <button type="button" aria-label={n ? `Filters, ${n} set` : 'Filters'} aria-expanded={show} onClick={() => { setShow(!show); setAsk(false) }}
            className={`relative grid size-[46px] shrink-0 place-items-center rounded-xl border transition-colors ${show ? 'border-navy bg-navy text-white' : 'border-line bg-ice'}`}>
            <Icon name="filter" size={20} />
            {n > 0 && <span className="absolute -top-1.5 -right-1.5 min-w-[18px] rounded-full bg-navy px-1 text-center text-[11px] leading-[18px] text-white ring-2 ring-white">{n}</span>}
          </button>
        </div>
        {askForm}
        {show && (
          <div className="animate-pop flex flex-col gap-2 rounded-2xl border border-line bg-white p-3 shadow-xl">
            <div className="flex h-6 items-center justify-between text-[15px] font-medium">Filters {clearAll}</div>
            {list}
            <div className="mt-2">{searchButton}</div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="relative flex w-[300px] shrink-0 flex-col gap-4">
      <div className="flex min-h-0 flex-1 flex-col [mask-image:linear-gradient(#000_93%,transparent)]">
        <div className="flex h-7 shrink-0 items-start justify-between text-[15px] font-medium">Filters {clearAll}</div>
        <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pb-10">{list}</div>
      </div>
      <div className="space-y-2">
        {askForm}
        {searchButton}
        {aiButton}
      </div>
    </div>
  )
}
