import { useEffect, useState } from 'react'

// Types `text` out letter by letter. The full text is always on the page (the untyped part is just
// see-through), so nothing jumps while typing and screen readers get the whole sentence.
// delay = ms before typing starts, speed = ms per letter, play = false holds it back
export default function Typed({ text, delay = 0, speed = 35, play = true }) {
  const [count, setCount] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 0))
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!play || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame
    const start = performance.now() + delay
    const tick = (now) => {
      const n = Math.max(0, Math.min(text.length, Math.floor((now - start) / speed)))
      setStarted(now >= start)
      setCount(n)
      if (n < text.length) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [text, delay, speed, play])

  const typing = started && count < text.length
  return (
    <>
      <span>{text.slice(0, count)}</span>
      {typing && <span aria-hidden="true" className="relative"><span className="absolute bottom-[0.02em] left-px h-[0.95em] w-[max(2px,0.05em)] rounded-full bg-brand-dark" /></span>}
      <span className="opacity-0">{text.slice(count)}</span>
    </>
  )
}
