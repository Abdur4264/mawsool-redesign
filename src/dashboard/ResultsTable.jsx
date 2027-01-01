import { useEffect, useState } from 'react'
import Icon from '../components/Icon.jsx'
import { TOTAL_CONTACTS, TOTAL_PAGES_OF } from '../lib/leads.js'

const COLS = [
  ['name', 'Name', 122], ['name', 'LinkedIn URL', 122], ['company', 'Company', 134], ['industry', 'Industry', 118],
  ['job', 'Job Title', 124], ['employees', '# of Employees', 110], ['country', 'Country', 88],
]
const GRID = { gridTemplateColumns: COLS.map(([, , w]) => `${w}fr`).join(' ') }

export default function ResultsTable({ compact, leads, filtered, loading, saved, activeId, onOpen, onClear }) {
  const [sort, setSort] = useState(null) // { col, dir }
  const [picked, setPicked] = useState(null) // rows per page, once the visitor chooses
  const size = picked ?? (compact ? 5 : 17) // phones start short
  const [page, setPage] = useState(0)

  useEffect(() => setPage(0), [leads.length, size, sort])

  const sorted = sort
    ? [...leads].sort((a, b) => {
        const k = COLS[sort.col][0]
        return (typeof a[k] === 'number' ? a[k] - b[k] : a[k].localeCompare(b[k])) * sort.dir
      })
    : leads
  const pages = Math.max(1, Math.ceil(sorted.length / size))
  const rows = sorted.slice(page * size, (page + 1) * size)
  const onSort = (col) => setSort((s) => (s?.col !== col ? { col, dir: 1 } : s.dir === 1 ? { col, dir: -1 } : null))
  const pager = 'grid size-7 place-items-center rounded-lg bg-[#e9eaeb] transition-colors enabled:hover:bg-cyan disabled:opacity-40'

  return (
    <div className={`flex min-w-0 flex-1 flex-col rounded-2xl border border-line bg-panel px-4 pt-4 pb-3 ${compact ? 'min-h-[372px]' : ''}`}>
      <div className="flex items-center gap-3">
        <span className="rounded-lg border border-line bg-white px-3.5 py-2 text-[13px] leading-[15px]">
          Total Results: <b className="font-medium">{(filtered ? leads.length : TOTAL_CONTACTS).toLocaleString('en-US')}</b>
        </span>
        {filtered && <button type="button" onClick={onClear} className="text-[13px] text-[#0072a3] hover:underline">Clear filters</button>}
      </div>

      <div className="thin-scroll mt-2 min-h-0 flex-1 overflow-x-auto overflow-y-hidden">
        <div role="table" aria-label="Leads" aria-busy={loading} className={compact ? 'min-w-[820px]' : ''}>
          <div role="row" style={GRID} className="grid h-[34px] items-center border-b border-line text-[11px] text-muted">
            {COLS.map(([, label], i) => (
              <div role="columnheader" key={label} aria-sort={sort?.col === i ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none'}>
                <button type="button" onClick={() => onSort(i)} className={`flex items-center gap-[3px] whitespace-nowrap hover:text-dash ${sort?.col === i ? 'font-medium text-navy' : ''}`}>
                  {label}
                  {sort?.col === i ? <Icon name="chevron-down" size={12} className={sort.dir === 1 ? 'rotate-180' : ''} /> : <Icon name="sort" size={11} />}
                </button>
              </div>
            ))}
          </div>

          {loading && Array.from({ length: Math.min(size, 10) }, (_, i) => (
            <div key={i} style={GRID} className="grid h-[45px] items-center border-b border-line">
              {COLS.map(([, l]) => <span key={l} className="h-3 w-3/4 animate-pulse rounded bg-line" />)}
            </div>
          ))}

          {!loading && rows.map((l) => (
            <div role="row" key={l.id} style={GRID} tabIndex={0} aria-label={`Open ${l.name}`} onClick={() => onOpen(l)} onKeyDown={(e) => e.key === 'Enter' && onOpen(l)}
              className={`grid h-[45px] cursor-pointer items-center border-b border-line text-xs transition-colors focus-visible:-outline-offset-2 [&>*]:truncate [&>*]:pr-2.5 ${activeId === l.id ? 'bg-ice' : 'hover:bg-ice/60'}`}>
              <span role="cell" className="font-medium">{l.name}{saved.includes(l.id) && <span className="ml-1 inline-block align-[-1px] text-[#e0a100]"><Icon name="star" filled size={12} /></span>}</span>
              <span role="cell" className="flex items-center gap-2"><span className="grid size-4 shrink-0 place-items-center rounded-[3px] bg-[#0a66c2] text-white"><Icon name="link" size={12} /></span><u className="truncate underline-offset-2">{l.name}</u></span>
              <span role="cell" className="flex items-center gap-2"><span className="size-4 shrink-0 rounded-full" style={{ background: l.color }} /><span className="truncate">{l.company}</span></span>
              <span role="cell">{l.industry}</span>
              <span role="cell">{l.job}</span>
              <span role="cell">{l.employees}</span>
              <span role="cell" className="!pr-0">{l.country}</span>
            </div>
          ))}
        </div>
        {!loading && rows.length === 0 && (
          <div className="grid place-items-center gap-3 py-24 text-center">
            <p className="font-medium">No leads match these filters</p>
            <button type="button" onClick={onClear} className="rounded-xl bg-navy px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#0a2188]">Clear filters</button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2.5 pt-3 text-[13px]">
        <label htmlFor="page-size">Showing</label>
        <span className="relative">
          <select id="page-size" value={size} onChange={(e) => setPicked(+e.target.value)} className="h-7 cursor-pointer appearance-none rounded-lg bg-[#e9eaeb] pr-7 pl-3 font-medium transition-colors hover:bg-cyan">
            {[5, 12, 17].map((n) => <option key={n}>{n}</option>)}
          </select>
          <Icon name="chevron-down" size={14} className="pointer-events-none absolute top-[7px] right-2" />
        </span>
        out of {filtered ? leads.length : TOTAL_PAGES_OF}
        {pages > 1 && (
          <span className="ml-auto flex items-center gap-2">
            <button type="button" aria-label="Previous page" disabled={page === 0} onClick={() => setPage(page - 1)} className={pager}><Icon name="chevron-down" size={14} className="rotate-90" /></button>
            {page + 1} / {pages}
            <button type="button" aria-label="Next page" disabled={page >= pages - 1} onClick={() => setPage(page + 1)} className={pager}><Icon name="chevron-down" size={14} className="-rotate-90" /></button>
          </span>
        )}
      </div>
    </div>
  )
}
