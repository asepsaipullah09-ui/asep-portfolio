import { useEffect, useState } from 'react'
import { NAV } from '../data/portfolio.js'
import MagneticLink from './MagneticLink.jsx'

export default function Nav() {
  const [pill, setPill] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const on = () => {
      setPill(window.scrollY > 40)

      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0)

      const current = [...NAV].reverse().find(([, href]) => {
        const section = document.querySelector(href)
        return section && section.getBoundingClientRect().top <= 180
      })
      setActiveSection(current?.[1] || '')
    }

    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])

  const link = 'nav-link relative flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-gold'
  const dot = <i className="size-1.5 rounded-full bg-gold" />
  const closeMenu = (event) => event.currentTarget.closest('details')?.removeAttribute('open')

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-1 bg-white/10" aria-hidden="true">
        <div
          className="h-full bg-gold transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6">
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-3 py-2.5 transition-all duration-300 sm:px-5 sm:py-3 ${
            pill ? 'mt-3 border-white/10 bg-ink/70 backdrop-blur-md' : 'mt-10 border-transparent'
          }`}
        >
          <a href="#top" className="font-display text-3xl leading-none tracking-wide">
            A<span className="text-gold">•</span>S
          </a>
          <div className="flex items-center gap-8">
            {NAV.map(([text, href]) => (
              <a
                key={href}
                href={href}
                aria-current={activeSection === href ? 'location' : undefined}
                className={`${link} hidden md:flex ${activeSection === href ? 'text-gold' : ''}`}
              >
                {dot}<span>{text}</span>
              </a>
            ))}
            <details className="relative md:hidden">
              <summary className="cursor-pointer list-none font-mono text-xs font-bold tracking-widest">MENU +</summary>
              <div className="mobile-menu absolute right-0 top-full mt-4 flex min-w-44 flex-col gap-4 rounded-2xl border border-white/10 bg-ink/95 p-5 backdrop-blur-xl">
                {NAV.map(([text, href]) => (
                  <a
                    key={href}
                    href={href}
                    onClick={closeMenu}
                    aria-current={activeSection === href ? 'location' : undefined}
                    className={`${link} ${activeSection === href ? 'text-gold' : ''}`}
                  >
                    {dot}<span>{text}</span>
                  </a>
                ))}
              </div>
            </details>
            <MagneticLink href="#ask" className="soft-glow flex items-center gap-2 rounded-full bg-gold px-3 py-2 text-xs font-bold text-black sm:px-5 sm:py-2.5 sm:text-sm">
              <i className="size-1.5 rounded-full bg-black" />Hire me
            </MagneticLink>
          </div>
        </nav>
      </header>
    </>
  )
}
