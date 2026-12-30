import { useEffect, useState } from 'react'
import logo from '../assets/logos/mawsool.svg'

// How long the page waits before the hero starts, in ms. The loader is still lifting at that point,
// so the two overlap a little. The loader's own steps are in index.css (.loader).
export const INTRO = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2250

// Logo mark appears, slides left while the name reveals, the color leaves to both sides, then the sheet lifts.
export default function Loader() {
  const [done, setDone] = useState(INTRO === 0)

  useEffect(() => {
    document.documentElement.style.overflow = done ? '' : 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [done])

  if (done) return null
  return (
    <div aria-hidden="true" className="fixed inset-0 z-50 overflow-hidden">
      <div className="loader absolute inset-0 grid place-items-center bg-white" onAnimationEnd={(e) => e.animationName === 'loader-lift' && setDone(true)}>
        <div className="loader-bg absolute inset-0" />
        {/* The window widens from the mark to the full logo, staying centered */}
        <div className="loader-logo relative overflow-hidden"><img src={logo} alt="" className="block h-full w-auto max-w-none" /></div>
      </div>
    </div>
  )
}
