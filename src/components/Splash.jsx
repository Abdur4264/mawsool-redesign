// Shared hover for the main buttons: white spreads out from where the cursor enters,
// and shrinks back to where it leaves.
const setPoint = (e) => {
  const b = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - b.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - b.top}px`)
}

// Spread these on the button, add `splashClass`, and put <Splash /> inside it.
export const splashEvents = { onPointerEnter: setPoint, onPointerLeave: setPoint }

// The background turns white only after the splash has filled the button (0.6s), so no cyan edge is left.
export const splashClass =
  'group relative isolate overflow-hidden rounded-full bg-brand font-semibold whitespace-nowrap [transition:box-shadow_0.4s,background-color_0.05s] hover:bg-white hover:[transition:box-shadow_0.4s,background-color_0.05s_0.6s] hover:shadow-[0_4px_18px_rgb(4_20_92/0.16)]'

export const Splash = () => (
  <span aria-hidden="true" className="absolute top-[var(--y,50%)] left-[var(--x,50%)] -z-10 aspect-square w-[215%] -translate-1/2 scale-0 rounded-full bg-white transition-[scale] duration-700 ease-[cubic-bezier(0.45,0.05,0.35,1)] group-hover:scale-100" />
)
