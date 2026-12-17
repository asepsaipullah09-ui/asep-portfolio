import { useEffect, useState } from 'react'
import MusicPlayer from './components/MusicPlayer.jsx'
import Nav from './components/Nav.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import { useGithub } from './hooks/useGithub.js'
import Ask from './sections/Ask.jsx'
import CaseFiles from './sections/CaseFiles.jsx'
import Hero from './sections/Hero.jsx'
import Record from './sections/Record.jsx'
import Subject from './sections/Subject.jsx'
import Toolkit from './sections/Toolkit.jsx'

export default function App() {
  const { user, repos, error: githubError, retry: retryGithub } = useGithub()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setIsLoading(false), reducedMotion ? 0 : 1350)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    document.documentElement.classList.add('js-motion')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }),
      { threshold: 0.1 }
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {isLoading && (
        <div className="loading-screen" aria-hidden="true">
          <span className="loading-word">ASEP</span>
          <i className="loading-line" />
        </div>
      )}
      <main className="site-shell min-h-screen overflow-x-hidden bg-ink text-white">
        <Nav />
        {githubError && (
          <div
            role="alert"
            className="fixed inset-x-3 top-24 z-40 mx-auto flex max-w-xl items-center justify-between gap-4 rounded-2xl border border-crimson/40 bg-ink/95 px-4 py-3 text-sm shadow-2xl backdrop-blur-md sm:inset-x-6"
          >
            <span className="text-white/80">{githubError} Showing saved profile totals.</span>
            <button
              type="button"
              onClick={retryGithub}
              className="shrink-0 border-b border-gold font-mono text-xs font-bold uppercase tracking-widest text-gold"
            >
              Try again
            </button>
          </div>
        )}
        <MusicPlayer />
        <Hero followers={user?.followers} />
        <Subject repoCount={user?.public_repos} />
        <CaseFiles repos={repos} />
        <Toolkit />
        <Record repos={repos} user={user} />
        <Ask />
        <SiteFooter />
      </main>
    </>
  )
}
