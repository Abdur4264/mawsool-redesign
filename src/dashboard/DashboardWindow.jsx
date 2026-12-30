import { useLayoutEffect, useRef, useState } from 'react'
import Icon from '../components/Icon.jsx'
import Dashboard from './Dashboard.jsx'

const BASE_W = 1440
const BASE_H = 1024

// Glass window around the dashboard. The dashboard is laid out at 1440x1024 and zoomed to fit;
// on small screens it switches to a stacked layout instead.
export default function DashboardWindow() {
  const box = useRef(null)
  const [width, setWidth] = useState(1132)

  useLayoutEffect(() => {
    const read = () => setWidth(box.current.clientWidth)
    read()
    const ro = new ResizeObserver(read)
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])

  const compact = width < 860

  return (
    <div className="rounded-[22px] border border-white/80 bg-white/35 px-2 pb-2 shadow-panel backdrop-blur-[28px] sm:rounded-[32px] sm:px-3.5 sm:pb-3.5">
      {/* Window bar: decoration only */}
      <div aria-hidden="true" className="pointer-events-none flex h-12 items-center justify-between px-2 select-none">
        <div className="flex gap-[7px]">
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => <span key={c} className="size-[11px] rounded-full" style={{ background: c }} />)}
        </div>
        <span className="grid size-7 place-items-center rounded-full bg-white/50"><Icon name="expand" size={14} /></span>
      </div>
      <div ref={box} className="overflow-hidden rounded-[16px] bg-white sm:rounded-[18px]">
        <div style={compact ? undefined : { width: BASE_W, height: BASE_H, zoom: width / BASE_W }}>
          <Dashboard compact={compact} />
        </div>
      </div>
    </div>
  )
}
