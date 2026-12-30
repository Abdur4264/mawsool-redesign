import useInView from '../lib/useInView.js'
import Typed from './Typed.jsx'

const files = import.meta.glob('../assets/logos/*.{svg,png}', { eager: true, import: 'default' })
const src = (f) => files[`../assets/logos/${f}`]

// [name, file, display width]
const ROW_1 = [
  ['Omniful', 'omniful.svg', 118], ['Youxel', 'youxel.svg', 118], ['Snapchat', 'snapchat.svg', 102],
  ['Salla', 'salla.svg', 118], ['T2', 't2.svg', 118], ['SEDCO', 'sedco.svg', 118],
  ['WalaPlus', 'walaplus.svg', 118], ['Penguin IN', 'penguin.svg', 118], ['IBEA', 'ibea.svg', 118],
]
const ROW_2 = [
  ['Titanium Groups', 'titanium.png', 127], ['Moola', 'moola.png', 104], ['Liana', 'liana.svg', 118],
  ['HAL Simplify', 'hal.png', 118], ['Cyberwise', 'cyberwise.svg', 118], ['Open CX', 'opencx.svg', 92],
  ['Tamkeen Technologies', 'tamkeen.svg', 118], ['Multiplyers VC', 'multiplyers.png', 118], ['Axelerated Solutions', 'axelerated.svg', 118],
]

// The list is repeated 4 times and slides by half, so the loop has no visible jump on wide screens.
function Marquee({ logos, reverse }) {
  return (
    <div className="flex w-max animate-marquee" style={{ animationDirection: reverse ? 'reverse' : 'normal' }}>
      {[0, 1, 2, 3].map((copy) => (
        <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0">
          {logos.map(([name, file, width]) => (
            <li key={name} className="mr-3.5 grid h-[76px] w-[168px] place-items-center rounded-[18px] bg-white shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgb(4_20_92/0.16)]">
              <img src={src(file)} alt={copy ? '' : name} width={width} style={{ width }} className="h-auto" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

export default function Clients() {
  const [titleRef, titleSeen] = useInView()
  const [logosRef, logosSeen] = useInView()

  return (
    <section aria-labelledby="clients-title" className="bg-white pt-10 pb-24 lg:pt-[90px] lg:pb-[177px]">
      <div ref={titleRef} className="px-5 text-center">
        <h2 id="clients-title" className="text-3xl leading-tight font-medium tracking-[-0.015em] sm:text-[40px] sm:leading-[48px]">
          <Typed play={titleSeen} text="Actual Clients, Not Just Fluff" speed={24} />
        </h2>
        <p className="mt-3.5 text-base leading-[26px] text-ink/70 sm:text-lg">
          <Typed play={titleSeen} text="Companies like Snapchat, Salla and SEDCO use Mawsool to find verified B2B leads." delay={720} speed={10} />
        </p>
      </div>
      {/* The rows roll in like trains, each from the side it is travelling from */}
      <div ref={logosRef} className="mt-3 overflow-hidden">
        <div className={`train ${logosSeen ? '' : 'translate-x-full'}`}><Marquee logos={ROW_1} /></div>
        <div className={`train -mt-[66px] ${logosSeen ? '' : '-translate-x-full'}`}><Marquee logos={ROW_2} reverse /></div>
      </div>
    </section>
  )
}
