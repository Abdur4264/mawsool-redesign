// Sample data for the demo dashboard. Replace with your API when it is ready.
const rows = `Jony Stive|FusionFlight|IT Industry|UI Designer|100|California|#3FA66B
Ava Chen|DesignWave|Tech Solutions|User Interface Designer|120|New York|#C8334A
Liam Johnson|PixelPerfect|Finance Sector|Product Innovator|110|Texas|#7A5AF0
Sophia Lee|CreativeHub|E-commerce|Product Designer|130|Florida|#F0A52B
Khaled Alqahtani|Aramco|Oil and Gas|Assistant Manager|140|Washington|#1E9E8A
Mia Wong|Artistry|Healthcare|Web Designer|125|Illinois|#56B7E6
Ethan Brown|NextGen Designs|Automotive|Digital Experience Designer|150|Michigan|#2B2F36
Isabella Martinez|VisualForge|Education|Instructional Designer|115|Nevada|#8C3FC4
Liam Carter|Innovative Solutions|Automotive|User Experience Designer|42|Michigan|#E3262E
Noah Thompson|Creative Minds|Aerospace|Creative Solutions Lead|350|Florida|#D2475C
Oliver Smith|Visionary Tech|Biotechnology|Digital Product Designer|111|Michigan|#3C7D70
Aiden Johnson|FutureWave Energy|Cybersecurity|Interface Designer|4|Michigan|#2E8FC9
Lucas Williams|Pioneering Concepts|Renewable Energy|Visual Experience Designer|150|Michigan|#1F6B4A
Mason Brown|Dynamic Innovations|Automotive|Interaction Designer|50|Illinois|#111111
Elijah Davis|Synergy Designs|E-commerce|User-Centric Product Designer|45|Michigan|#DB3B36
James Wilson|Next Horizons|Artificial Intelligence|Design Thinking Lead|90|Texas|#FF4D6A
Benjamin Taylor|Eureka Creations|Telecommunications|Product Experience Designer|80|California|#B89B7A`

const UNIS = ['State University', 'City College', 'Institute of Technology', 'School of Design']

export const LEADS = rows.split('\n').map((r, i) => {
  const [name, company, industry, job, employees, country, color] = r.split('|')
  const yearsPosition = (i * 3) % 6 + 1
  const yearsCompany = yearsPosition + (i % 3)
  return {
    id: i, name, company, industry, job, employees: +employees, country, color,
    seniority: /Lead/.test(job) ? 'Lead' : /Manager/.test(job) ? 'Manager' : 'Individual contributor',
    yearsPosition, yearsCompany, yearsTotal: yearsCompany + 2 + (i * 5) % 9,
    jobChanged: i % 4 === 0,
    university: UNIS[i % 4],
  }
})

export const TOTAL_CONTACTS = 5852630
export const TOTAL_PAGES_OF = 512

const SIZES = { '1–50': [1, 50], '51–100': [51, 100], '101–200': [101, 200], '201+': [201, Infinity] }
const options = (key) => [...new Set(LEADS.map((l) => l[key]))].sort()

// type: multi = tick boxes, text = typed words, min = slider, bool = switch
export const FILTERS = [
  { key: 'job', label: 'Job Title', icon: 'briefcase', type: 'text', placeholder: 'e.g. Designer' },
  { key: 'industry', label: 'Industry', icon: 'industry', type: 'multi', options: options('industry') },
  { key: 'size', label: '# Of Employees', icon: 'employees', type: 'multi', options: Object.keys(SIZES) },
  { key: 'company', label: 'Company', icon: 'company', type: 'text', placeholder: 'e.g. Aramco' },
  { key: 'country', label: 'Company Location', icon: 'location', type: 'multi', options: options('country') },
  { key: 'seniority', label: 'Seniority', icon: 'seniority', type: 'multi', options: options('seniority') },
  { key: 'keywords', label: 'Keywords', icon: 'keyword', type: 'text', placeholder: 'Any word in the lead' },
  { key: 'behavior', label: 'Behavioral Keyword Targeting', icon: 'hash', type: 'text', placeholder: 'e.g. energy', advanced: true },
  { key: 'jobChanged', label: 'Job Change', icon: 'job-change', type: 'bool', text: 'Changed jobs recently', help: 'Show only people who recently moved to a new job.', advanced: true },
  { key: 'yearsPosition', label: 'Years In Current Position', icon: 'user-plus', type: 'min', max: 6, advanced: true },
  { key: 'yearsCompany', label: 'Years In Current Company', icon: 'company-plus', type: 'min', max: 8, advanced: true },
  { key: 'yearsTotal', label: 'Total Years Of Experience', icon: 'experience', type: 'min', max: 15, advanced: true },
  { key: 'university', label: 'University', icon: 'university', type: 'multi', options: UNIS, advanced: true },
]

export const isSet = (v) => (Array.isArray(v) ? v.length > 0 : typeof v === 'string' ? v.trim() !== '' : Boolean(v))
export const countSet = (f) => Object.values(f).filter(isSet).length

const has = (text, words) => words.toLowerCase().trim().split(/\s+/).every((w) => text.toLowerCase().includes(w))

export function applyFilters(filters) {
  return LEADS.filter((l) => {
    const all = [l.name, l.company, l.industry, l.job, l.country, l.seniority].join(' ')
    return FILTERS.every(({ key, type }) => {
      const v = filters[key]
      if (!isSet(v)) return true
      if (key === 'size') return v.some((s) => l.employees >= SIZES[s][0] && l.employees <= SIZES[s][1])
      if (key === 'keywords' || key === 'behavior') return has(all, v)
      if (type === 'multi') return v.includes(l[key])
      if (type === 'text') return has(l[key], v)
      if (type === 'min') return l[key] >= v
      return l[key] === true
    })
  })
}

// Turns a plain sentence into filters. This is a simple word match, standing in for the real AI agent.
export function queryToFilters(text) {
  const q = text.toLowerCase()
  const out = {}
  const generic = ['industry', 'sector', 'solutions', 'energy', 'and']
  const mentioned = (list) => list.filter((o) => {
    const o1 = o.toLowerCase()
    return q.includes(o1) || o1.split(/[^a-z]+/).some((w) => w.length > 3 && !generic.includes(w) && new RegExp(`\\b${w}\\b`).test(q))
  })
  const industry = mentioned(options('industry'))
  const country = options('country').filter((c) => q.includes(c.toLowerCase()))
  if (industry.length) out.industry = industry
  if (country.length) out.country = country
  if (/\bleads?\b.*\brole|\bteam leads?\b/.test(q)) out.seniority = ['Lead']
  else if (/\bmanagers?\b/.test(q)) out.seniority = ['Manager']
  const role = q.match(/\b(ui|web|product|interface|interaction|digital|visual|instructional)\s+designers?\b/)
  if (role) out.job = `${role[1]} designer`
  else if (/\bdesigners?\b/.test(q)) out.job = 'designer'
  const over = q.match(/(?:over|more than|above|at least)\s+(\d+)/)
  const under = q.match(/(?:under|less than|below|fewer than)\s+(\d+)/)
  if (over) out.size = Object.keys(SIZES).filter((s) => SIZES[s][1] > +over[1])
  if (under) out.size = Object.keys(SIZES).filter((s) => SIZES[s][0] < +under[1])
  return out
}
