import EmailCta from './EmailCta.jsx'
import { INTRO } from './Loader.jsx'
import Typed from './Typed.jsx'
import DashboardWindow from '../dashboard/DashboardWindow.jsx'

// When each part of the opening starts, in ms after the loader hands over.
const START = { title: 100, text: 900, icon: 850, pill: 1300, dashboard: 1350 }
const at = (ms) => INTRO + ms

export default function Hero() {
  return (
    <section className="relative pt-28 pb-24 lg:pt-[208px] lg:pb-[145px]">
      <div aria-hidden="true" style={{ animationDelay: `${INTRO}ms` }} className="hero-bg absolute inset-0" />
      <div className="relative mx-auto max-w-[876px] px-5 text-center">
        <h1 className="text-[34px] leading-[1.15] font-medium tracking-[-0.015em] text-balance sm:text-5xl lg:leading-[68px]">
          <Typed text="Find Verified B2B Leads in Real Time" delay={at(START.title)} speed={22} />
        </h1>
        <p className="mt-[18px] text-base leading-[25px] tracking-[-0.015em] lg:text-lg lg:leading-[25px]">
          <Typed
            text="Mawsool’s AI Agent uses real-time search and access to 1B+ business contacts to find verified B2B prospects across MENA and global markets. Spend less time prospecting and more time closing deals."
            delay={at(START.text)} speed={5} />
        </p>
        <div style={{ '--icon': `${at(START.icon)}ms`, '--pill': `${at(START.pill)}ms` }} className="relative mx-auto mt-9 max-w-[460px]"><EmailCta /></div>
      </div>

      <div className="relative mt-12 lg:mt-9">
        <div style={{ animationDelay: `${at(START.dashboard)}ms` }} className="rise relative mx-auto max-w-[1202px] px-3 sm:px-5"><DashboardWindow /></div>
      </div>
    </section>
  )
}
