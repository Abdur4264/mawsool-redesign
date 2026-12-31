import { useState } from 'react'
import Icon from './Icon.jsx'
import { Splash, splashClass, splashEvents } from './Splash.jsx'

export default function EmailCta() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle') // idle | error | done

  const submit = (e) => {
    e.preventDefault()
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())
    // TODO: send `email` to your sign-up endpoint here.
    setState(ok ? 'done' : 'error')
  }

  return (
    <div className="mx-auto w-full max-w-[460px]">
      <form onSubmit={submit} noValidate
        className={`cta-pill mx-auto flex h-16 w-full items-center justify-end rounded-full border bg-white/55 pr-1.5 pl-4 shadow-soft backdrop-blur-[20px] transition focus-within:bg-white/80 focus-within:shadow-[0_10px_34px_rgb(4_20_92/0.16)] sm:pl-[22px] ${state === 'error' ? 'border-red-400' : 'border-white/90'}`}>
        <Icon name="mail" className="cta-fade" />
        <input type="email" autoComplete="email" aria-label="Work email" aria-invalid={state === 'error'} aria-describedby="email-msg" placeholder="Enter your work email" value={email}
          onChange={(e) => { setEmail(e.target.value); setState('idle') }}
          className="cta-fade ml-2.5 h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-ink/70" />
        <button type="submit" {...splashEvents} className={`${splashClass} cta-button flex h-[52px] shrink-0 items-center justify-end gap-3.5 pr-1.5 pl-6 max-sm:w-[52px] max-sm:justify-center max-sm:p-0`}>
          <Splash />
          {/* Phones show only the arrow; the label stays for screen readers */}
          <span className="cta-fade whitespace-nowrap max-sm:sr-only">Sign up for free</span>
          <span className="cta-circle relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-white transition-colors duration-500 group-hover:bg-brand max-sm:bg-brand">
            <Icon name="arrow-up-right" className="transition-transform duration-300 group-hover:translate-x-7 group-hover:-translate-y-7" />
            <Icon name="arrow-up-right" className="absolute -translate-x-7 translate-y-7 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
          </span>
        </button>
      </form>
      <p id="email-msg" role="status" className={`absolute mt-1.5 w-full max-w-[460px] text-center text-sm font-medium ${state === 'error' ? 'text-red-700' : 'text-[#006a88]'}`}>
        {state === 'error' && 'Please enter a valid work email.'}
        {state === 'done' && 'Thanks! Your email looks good.'}
      </p>
    </div>
  )
}
