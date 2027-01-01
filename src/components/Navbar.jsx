import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logos/mawsool.svg'
import Icon from './Icon.jsx'
import { Splash, splashClass, splashEvents } from './Splash.jsx'

// Placeholder links: point each `href` at the real page.
const NAV = [
  {
    label: 'Product',
    items: [
      { label: 'Data', text: '1B+ verified business contacts', icon: 'data', href: '#' },
      { label: 'CRM Integration', text: 'Send leads straight to your CRM', icon: 'crm', href: '#' },
      { label: 'API', text: 'Build with Mawsool’s data', icon: 'api', href: '#' },
    ],
  },
  { label: 'Compare', href: '#' },
  {
    label: 'Resources',
    items: [
      { label: 'Blog', text: 'Guides on B2B sales and leads', icon: 'blog', href: '#' },
      { label: 'Tools', text: 'Helpful tools for prospecting', icon: 'tools', href: '#' },
    ],
  },
  { label: 'Pricing', href: '#' },
]

const Arrow = ({ open }) => (
  <Icon name="chevron-down" size={18} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
)

// Dropdown list. One highlight glides between the items with a soft spring instead of each item switching on and off.
function Menu({ items, onPick }) {
  const [spot, setSpot] = useState({ top: 0, height: 0, glide: false })
  const [on, setOn] = useState(false)

  const moveTo = (e) => {
    const { offsetTop: top, offsetHeight: height } = e.currentTarget
    setSpot({ top, height, glide: on }) // the first one fades in place, the next ones glide
    setOn(true)
  }

  return (
    <div className="relative" onPointerLeave={() => setOn(false)} onBlur={() => setOn(false)}>
      {/* Always on the page, so it can fade in the first time too */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 rounded-2xl bg-brand/30"
        style={{
          height: spot.height,
          transform: `translateY(${spot.top}px)`,
          opacity: on ? 1 : 0,
          transition: `opacity 0.4s ease${spot.glide ? ', transform 0.55s cubic-bezier(0.34, 1.3, 0.5, 1)' : ''}`,
        }} />
      {items.map((item) => (
        <a key={item.label} href={item.href} onClick={onPick} onPointerEnter={moveTo} onFocus={moveTo} className="group relative flex items-center gap-3 rounded-2xl p-3 focus-visible:outline-none">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/80 bg-white/60 transition-colors duration-400 group-hover:bg-white group-focus-visible:bg-white">
            <Icon name={item.icon} size={20} />
          </span>
          <span>
            <span className="block text-[15px] font-semibold">{item.label}</span>
            <span className="block text-sm text-ink/75">{item.text}</span>
          </span>
        </a>
      ))}
    </div>
  )
}

const DemoButton = ({ className = '' }) => (
  <a href="#" {...splashEvents} className={`${splashClass} inline-flex h-[53px] items-center justify-center px-[38px] ${className}`}>
    <Splash />
    Book a Demo
  </a>
)

// Language switch, as on Mawsool's own site. Point it at the Arabic page.
const ARABIC = { href: '#', lang: 'ar', dir: 'rtl', 'aria-label': 'العربية, switch to Arabic' }

export default function Navbar() {
  const [open, setOpen] = useState(null) // which dropdown is open
  const [mobile, setMobile] = useState(false)
  const ref = useRef(null)

  const closeAll = () => { setOpen(null); setMobile(false) }

  useEffect(() => {
    const onDown = (e) => { if (!ref.current?.contains(e.target)) closeAll() }
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      ref.current?.querySelector('[aria-expanded="true"]')?.focus()
      closeAll()
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const toggle = (label) => setOpen((o) => (o === label ? null : label))

  return (
    <header ref={ref} className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 pt-5 lg:px-[50px] lg:pt-[35px]">
        {/* Clicking the logo reloads the page and plays the opening again */}
        <a href="#" aria-label="Mawsool, reload page" onClick={(e) => { e.preventDefault(); window.location.reload() }}><img src={logo} alt="Mawsool" width="173" height="30" className="w-36 lg:w-[173px]" /></a>

        <nav aria-label="Main" className="hidden items-center gap-[5px] lg:flex">
          {NAV.map((n) =>
            n.items ? (
              <div key={n.label} className="relative">
                <button type="button" aria-expanded={open === n.label} onClick={() => toggle(n.label)}
                  className="flex items-center gap-1 px-3 py-2 focus-visible:outline-none">
                  <span className="grow-line">{n.label}</span> <Arrow open={open === n.label} />
                </button>
                {open === n.label && (
                  <div className="animate-pop absolute top-full left-1/2 mt-2 -ml-[165px] w-[330px] rounded-3xl glass p-2">
                    <Menu items={n.items} onPick={closeAll} />
                  </div>
                )}
              </div>
            ) : (
              <a key={n.label} href={n.href} className="px-3 py-2 focus-visible:outline-none"><span className="grow-line">{n.label}</span></a>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-[34px] lg:flex">
          <a {...ARABIC} className="py-2 focus-visible:outline-none"><span className="grow-line">العربية</span></a>
          <a href="#" className="py-2 focus-visible:outline-none"><span className="grow-line">Login</span></a>
          <DemoButton />
        </div>

        <button type="button" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} onClick={() => { setMobile(!mobile); setOpen(null) }}
          className="grid size-11 place-items-center rounded-full border border-line bg-white/80 transition-colors hover:bg-ice lg:hidden">
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition-all duration-200 ${mobile ? 'top-[5px] rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition-all duration-200 ${mobile ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
          </span>
        </button>
      </div>

      {mobile && (
        <nav aria-label="Mobile" className="animate-pop mx-5 mt-3 glass rounded-3xl p-3 lg:hidden">
          {NAV.map((n) =>
            n.items ? (
              <div key={n.label}>
                <button type="button" aria-expanded={open === n.label} onClick={() => toggle(n.label)} className="flex w-full items-center justify-between rounded-xl p-3 font-medium hover:bg-brand/20 focus-visible:bg-brand/20 focus-visible:outline-none">
                  {n.label} <Arrow open={open === n.label} />
                </button>
                {open === n.label && <Menu items={n.items} onPick={closeAll} />}
              </div>
            ) : (
              <a key={n.label} href={n.href} onClick={closeAll} className="block rounded-xl p-3 font-medium hover:bg-brand/20 focus-visible:bg-brand/20 focus-visible:outline-none">{n.label}</a>
            ),
          )}
          <a {...ARABIC} dir="ltr" onClick={closeAll} className="block rounded-xl p-3 font-medium hover:bg-brand/20 focus-visible:bg-brand/20 focus-visible:outline-none">العربية</a>
          <a href="#" onClick={closeAll} className="block rounded-xl p-3 font-medium hover:bg-brand/20 focus-visible:bg-brand/20 focus-visible:outline-none">Login</a>
          <DemoButton className="mt-2 w-full" />
        </nav>
      )}
    </header>
  )
}
