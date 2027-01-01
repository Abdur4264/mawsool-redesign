import Icon from '../components/Icon.jsx'

export default function LeadDrawer({ lead, saved, onSave, onClose, compact }) {
  const facts = [
    ['Company', lead.company], ['Industry', lead.industry], ['Location', lead.location], ['Employees', lead.employees],
    ['Seniority', lead.seniority], ['Years in position', lead.yearsPosition], ['Years at company', lead.yearsCompany],
    ['Total experience', `${lead.yearsTotal} years`], ['University', lead.university],
  ]
  return (
    <div role="dialog" aria-label={`${lead.name} details`} onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose() } }}
      className={`animate-drawer absolute z-20 flex flex-col rounded-2xl border border-line bg-white p-6 shadow-2xl ${compact ? 'inset-x-3 bottom-3' : 'top-6 right-6 bottom-[50px] w-[360px]'}`}>
      <button type="button" autoFocus aria-label="Close" onClick={onClose} className="absolute top-4 right-4 rounded-full p-2 transition-colors hover:bg-ice"><Icon name="close" size={16} /></button>
      <span className="grid size-14 place-items-center rounded-full text-lg font-medium text-white" style={{ background: lead.color }}>{lead.name.split(' ').map((w) => w[0]).join('')}</span>
      <h4 className="mt-4 text-xl font-medium">{lead.name}</h4>
      <p className="text-sm text-muted">{lead.job}</p>
      {lead.jobChanged && <span className="mt-3 w-fit rounded-full bg-ice px-3 py-1 text-xs font-medium">Changed jobs recently</span>}
      <dl className="mt-5 flex-1 divide-y divide-line border-y border-line text-sm">
        {facts.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2.5"><dt className="text-muted">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}
      </dl>
      <button type="button" onClick={onSave} className={`mt-5 flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-medium transition duration-200 hover:-translate-y-0.5 active:translate-y-0 ${saved ? 'bg-ice text-navy hover:bg-cyan/40' : 'bg-navy text-white hover:bg-[#0a2188] hover:shadow-lg'}`}>
        <Icon name="star" filled={saved} size={16} /> {saved ? 'Saved · click to remove' : 'Save to list'}
      </button>
    </div>
  )
}
