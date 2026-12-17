import { useEffect, useRef } from 'react'
import { GITHUB_FALLBACK } from '../data/portfolio.js'

export default function Hero({ followers = GITHUB_FALLBACK.followers }) {
  const heroRef = useRef(null)
  const torchRef = useRef(null)
  const spotlightRef = useRef(null)
  const cursorRef = useRef(null)
  const rafRef = useRef(null)
  const spotlightTargetRef = useRef({ x: 0, y: 0 })
  const spotlightCurrentRef = useRef({ x: 0, y: 0 })
  const cursorTargetRef = useRef({ x: 0, y: 0 })
  const cursorCurrentRef = useRef({ x: 0, y: 0 })

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
  }, [])

  const animateSpotlight = () => {
    const spotlightTarget = spotlightTargetRef.current
    const spotlightCurrent = spotlightCurrentRef.current
    const cursorTarget = cursorTargetRef.current
    const cursorCurrent = cursorCurrentRef.current

    spotlightCurrent.x += (spotlightTarget.x - spotlightCurrent.x) * 0.18
    spotlightCurrent.y += (spotlightTarget.y - spotlightCurrent.y) * 0.18
    cursorCurrent.x += (cursorTarget.x - cursorCurrent.x) * 0.22
    cursorCurrent.y += (cursorTarget.y - cursorCurrent.y) * 0.22

    if (spotlightRef.current) {
      spotlightRef.current.style.setProperty('--spotlight-x', `${spotlightCurrent.x}px`)
      spotlightRef.current.style.setProperty('--spotlight-y', `${spotlightCurrent.y}px`)

      const reveal = spotlightRef.current.querySelector('.hero-surname-reveal')
      if (reveal) {
        const stageRect = spotlightRef.current.getBoundingClientRect()
        const revealRect = reveal.getBoundingClientRect()
        reveal.style.setProperty('--surname-x', `${spotlightCurrent.x - (revealRect.left - stageRect.left)}px`)
        reveal.style.setProperty('--surname-y', `${spotlightCurrent.y - (revealRect.top - stageRect.top)}px`)
      }
    }

    if (torchRef.current && heroRef.current) {
      const heroRect = heroRef.current.getBoundingClientRect()
      const torchRect = torchRef.current.getBoundingClientRect()
      torchRef.current.style.setProperty('--x', `${cursorCurrent.x - (torchRect.left - heroRect.left)}px`)
      torchRef.current.style.setProperty('--y', `${cursorCurrent.y - (torchRect.top - heroRect.top)}px`)
      torchRef.current.dataset.lit = '1'
    }

    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${cursorCurrent.x}px, ${cursorCurrent.y}px, 0)`
    }

    rafRef.current = requestAnimationFrame(animateSpotlight)
  }

  const spotlightMove = (event) => {
    const heroRect = event.currentTarget.getBoundingClientRect()
    const stageRect = spotlightRef.current?.getBoundingClientRect()
    cursorTargetRef.current = {
      x: event.clientX - heroRect.left,
      y: event.clientY - heroRect.top,
    }
    if (stageRect) {
      spotlightTargetRef.current = {
        x: event.clientX - stageRect.left,
        y: event.clientY - stageRect.top,
      }
    }
    if (spotlightRef.current) spotlightRef.current.dataset.active = '1'
    if (cursorRef.current) cursorRef.current.dataset.active = '1'
    if (!rafRef.current) rafRef.current = requestAnimationFrame(animateSpotlight)
  }

  const spotlightLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    if (spotlightRef.current) spotlightRef.current.dataset.active = '0'
    if (cursorRef.current) cursorRef.current.dataset.active = '0'
  }

  const move = (event) => {
    spotlightMove(event)

    const hero = heroRef.current
    if (hero) {
      const heroRect = hero.getBoundingClientRect()
      const x = (event.clientX - heroRect.left) / heroRect.width - 0.5
      const y = (event.clientY - heroRect.top) / heroRect.height - 0.5
      hero.style.setProperty('--hero-x', `${x * 16}px`)
      hero.style.setProperty('--hero-y', `${y * 16}px`)
      hero.style.setProperty('--hero-x-reverse', `${x * -8}px`)
      hero.style.setProperty('--hero-y-reverse', `${y * -8}px`)
    }
  }

  const leave = () => {
    spotlightLeave()
    if (torchRef.current) delete torchRef.current.dataset.lit
    const hero = heroRef.current
    if (hero) {
      hero.style.setProperty('--hero-x', '0px')
      hero.style.setProperty('--hero-y', '0px')
      hero.style.setProperty('--hero-x-reverse', '0px')
      hero.style.setProperty('--hero-y-reverse', '0px')
    }
  }

  const endTouch = (event) => {
    if (event.pointerType === 'touch') leave()
  }

  return (
    <section ref={heroRef} id="top" onPointerMove={move} onPointerLeave={leave} onPointerUp={endTouch} onPointerCancel={endTouch} className="hero-section relative flex min-h-screen flex-col justify-center px-6 pb-16 pt-32 lg:px-10">
      <div className="absolute inset-x-6 top-4 flex justify-between gap-4 font-mono text-[9px] uppercase tracking-[.18em] text-white/50 sm:text-[11px] sm:tracking-[.25em] lg:inset-x-10">
        <span>A portfolio in five chapters</span><span>Est. 2026</span>
      </div>
      <span ref={cursorRef} className="hero-custom-cursor" data-active="0" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div className="hero-copy spotlight-zone relative isolate">
          <div className="hero-name-wrap relative w-fit">
            <div ref={spotlightRef} className="hero-surname-stage" data-active="0" aria-hidden="true">
              <span className="hero-surname hero-surname-outline">SAEPULLAH</span>
              <span className="hero-surname hero-surname-reveal">SAEPULLAH</span>
              <span className="hero-surname-glow" />
            </div>
            <h1 className="hero-name relative z-10 font-display uppercase leading-[.85]">ASEP</h1>
          </div>
          <p className="mt-6 max-w-xl font-serif text-2xl italic leading-tight sm:text-3xl">
            Informatics Student / Developer. Building useful digital experiences across Web Development, Machine Learning, and IoT.
          </p>
          <p className="mt-10 font-mono text-xs font-bold uppercase tracking-[.25em] text-gold">Move the torch. Find the subject.</p>
        </div>
        <div className="hero-photo-wrap relative mx-auto w-full max-w-[500px]">
          <div ref={torchRef} className="torch relative aspect-square overflow-hidden rounded-full bg-[#0A0A0A]">
            <img src="/images/profile.jpg" alt="Portrait of Asep Saepullah" className="absolute inset-0 size-full object-cover opacity-20 grayscale" />
            <div className="torch-photo absolute inset-0">
              <img src="/images/profile.jpg" alt="" className="duo size-full object-cover" />
            </div>
          </div>
          <div className="hero-float absolute right-0 -top-5 w-32 -rotate-3 text-center text-crimson sm:-right-10 sm:top-[-2rem] sm:w-44">
            <svg viewBox="0 0 200 130" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="absolute inset-0 size-full">
              <path d="M32 66C26 28 120 8 172 30c30 14 18 58-22 72C100 120 30 108 24 74" />
            </svg>
            <p className="relative pt-5 font-display text-5xl leading-none text-white sm:pt-7 sm:text-6xl">{followers}</p>
            <p className="relative font-serif italic leading-none">people following along</p>
          </div>
          <div className="hero-float-delayed absolute -bottom-3 left-0 -rotate-6 bg-gold px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-widest text-black sm:px-6 sm:py-3 sm:text-xs">
            React + Tailwind — current stack
          </div>
        </div>
      </div>
      <p className="absolute inset-x-0 bottom-5 text-center font-mono text-[9px] uppercase tracking-[.2em] text-white/50 sm:bottom-6 sm:text-[11px] sm:tracking-[.3em]">↓ Five chapters below</p>
    </section>
  )
}
