import { useEffect, useRef, useState } from 'react'
import { INTRO } from '../components/Loader.jsx'

// Turns true once, the first time the element scrolls into view (and never while the loader still covers the page).
export default function useInView(margin = '0px 0px -15% 0px') {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setSeen(true)
      io.disconnect()
    }, { rootMargin: margin })
    const wait = setTimeout(() => io.observe(ref.current), Math.max(0, INTRO - performance.now()))
    return () => { clearTimeout(wait); io.disconnect() }
  }, [margin])

  return [ref, seen]
}
