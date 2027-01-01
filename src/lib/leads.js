// Sample data for the demo dashboard: made-up people and companies. Replace with your API when it is ready.
const rows = `Faisal Alharbi|Qimmah Cloud|Software|Sales Manager|140|Riyadh|#3FA66B
Noura Alotaibi|Rawda Ledger|Fintech|Marketing Director|120|Riyadh|#C8334A
Omar Haddad|Falconry Freight|Logistics|Operations Manager|310|Dubai|#7A5AF0
Reem Alghamdi|Hijaz Cartline|E-commerce|Sales Manager|85|Jeddah|#F0A52B
Khaled Alqahtani|Wadi Sungrid|Renewable Energy|Procurement Manager|240|Riyadh|#1E9E8A
Mariam Fathy|Nile Codeyard|Software|Product Lead|60|Cairo|#56B7E6
Sultan Alzahrani|Zafir Buildcrew|Construction|Project Director|450|Jeddah|#2B2F36
Layla Mansour|Marsa Medline|Healthcare|Sales Director|150|Dubai|#8C3FC4
Youssef Nabil|Delta Haulmate|Logistics|Sales Manager|180|Cairo|#E3262E
Huda Alshehri|Nakhla Classhub|Education|Marketing Manager|42|Riyadh|#D2475C
Tariq Samaan|Creekside Paylane|Fintech|Sales Lead|95|Dubai|#3C7D70
Abeer Bakr|Corniche Staybook|Tourism|Operations Director|130|Jeddah|#2E8FC9
Majed Aldosari|Najdline Cargo|Logistics|Sales Manager|220|Riyadh|#1F6B4A
Salma Hegazy|Lotus Shopgrid|Retail|Marketing Lead|50|Cairo|#111111
Hassan Darwish|Dunepeak Homes|Real Estate|Sales Director|75|Dubai|#DB3B36
Rana Alamoudi|Redreef Foodworks|Food and Beverage|Procurement Lead|160|Jeddah|#FF4D6A
Karim Shawky|Papyrus Telelink|Telecommunications|Product Manager|350|Cairo|#B89B7A`

const COUNTRY = { Riyadh: 'Saudi Arabia', Jeddah: 'Saudi Arabia', Dubai: 'UAE', Cairo: 'Egypt' }

const UNIS = ['State University', 'City College', 'Institute of Technology', 'School of Design']

export const LEADS = rows.split('\n').map((r, i) => {
  const [name, company, industry, job, employees, city, color] = r.split('|')
  const country = COUNTRY[city]
  const yearsPosition = (i * 3) % 6 + 1
  const yearsCompany = yearsPosition + (i % 3)
  return {
    id: i, name, company, industry, job, employees: +employees, city, country, location: `${city}, ${country}`, color,
    seniority: /Lead/.test(job) ? 'Lead' : /Director/.test(job) ? 'Director' : 'Manager',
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
  { key: 'job', label: 'Job Title', icon: 'briefcase', type: 'text', placeholder: 'e.g. Sales Manager' },
  { key: 'industry', label: 'Industry', icon: 'industry', type: 'multi', options: options('industry') },
  { key: 'size', label: '# Of Employees', icon: 'employees', type: 'multi', options: Object.keys(SIZES) },
  { key: 'company', label: 'Company', icon: 'company', type: 'text', placeholder: 'e.g. Najdline Cargo' },
  { key: 'location', label: 'Company Location', icon: 'location', type: 'multi', options: options('location') },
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
    const all = [l.name, l.company, l.industry, l.job, l.location, l.seniority].join(' ')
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
  const generic = ['industry', 'sector', 'solutions', 'energy', 'and', 'real']
  const mentioned = (list) => list.filter((o) => {
    const o1 = o.toLowerCase()
    return q.includes(o1) || o1.split(/[^a-z]+/).some((w) => w.length > 3 && !generic.includes(w) && new RegExp(`\\b${w}\\b`).test(q))
  })
  const industry = mentioned(options('industry'))
  // A city picks that city. A country picks all its cities.
  const places = { 'Saudi Arabia': /\b(saudi|ksa)\b/, UAE: /\b(uae|emirates)\b/, Egypt: /\begypt\b/ }
  const cities = Object.keys(COUNTRY).filter((c) => q.includes(c.toLowerCase()))
  const named = cities.length ? cities : Object.keys(COUNTRY).filter((c) => places[COUNTRY[c]].test(q))
  const location = named.map((c) => `${c}, ${COUNTRY[c]}`)
  if (industry.length) out.industry = industry
  if (location.length) out.location = location
  if (/\bleads?\b.*\brole|\bteam leads?\b/.test(q)) out.seniority = ['Lead']
  else if (/\bmanagers?\b/.test(q)) out.seniority = ['Manager']
  else if (/\bdirectors?\b/.test(q)) out.seniority = ['Director']
  const team = q.match(/\b(sales|marketing|operations|procurement|product|project)\b/)
  if (team) out.job = team[1]
  const over = q.match(/(?:over|more than|above|at least)\s+(\d+)/)
  const under = q.match(/(?:under|less than|below|fewer than)\s+(\d+)/)
  if (over) out.size = Object.keys(SIZES).filter((s) => SIZES[s][1] > +over[1])
  if (under) out.size = Object.keys(SIZES).filter((s) => SIZES[s][0] < +under[1])
  return out
}
