import { useEffect, useRef, useState } from 'react'

const USER = 'asepsaipullah09-ui'
const GITHUB = `https://github.com/${USER}`
const LINKEDIN = 'https://www.linkedin.com/in/asep-saepullah-9a0382388/'
const EMAIL = 'asep.saipullah09@gmail.com'

const NAV = [
  ['Ch. Subject', '#subject'],
  ['Case files', '#case-files'],
  ['Toolkit', '#toolkit'],
  ['Record', '#record'],
]

const PROJECTS = [
  {
    repo: 'pos-warung-bizpoint',
    title: 'POS Warung Bizpoint',
    desc: 'A web-based cashier and foodcourt management application featuring separate access roles for cashiers, kitchen staff, and owners.',
    img: '/images/projects/pos-warung-bizpoint.webp',
    live: 'https://pos-warung-bizpoint.vercel.app/',
    stack: ['HTML', 'CSS', 'JavaScript'],
    contribution: 'Personal project',
  },
  {
    repo: 'warung-digital',
    title: 'Warung Digital',
    desc: 'A web-based warung management system featuring financial dashboards, inventory monitoring, stock management, and daily business reporting.',
    img: '/images/projects/warung-digital.webp',
    live: 'https://warung-digital-llac.vercel.app/',
    stack: ['Next.js', 'React', 'Supabase', 'Tailwind CSS', 'TypeScript'],
    contribution: 'Personal project',
  },
  {
    repo: 'dashboard-iot',
    title: 'SoilNex',
    desc: 'An ESP32-based soil monitoring system that observes soil pH, moisture, and temperature, with pump control and fertilizer recommendations.',
    img: '/images/projects/soilnex-dashboard.webp',
    stack: ['ESP32', 'Wokwi', 'ThingSpeak', 'IoT', 'JavaScript'],
    contribution: 'Personal project',
  },
]

const TOOLKIT = [
  ['HTML & CSS', 'Foundation'], ['JavaScript', 'Foundation'], ['React', 'Learning'],
  ['Tailwind CSS', 'Learning'], ['Python', 'Beginner'], ['C++', 'Foundation'],
  ['SQL', 'Foundation'], ['Machine Learning', 'Exploring'], ['Git & GitHub', 'Project use'],
  ['Visual Studio Code', 'Daily tool'], ['ESP32 & Wokwi', 'Project use'], ['ThingSpeak', 'Project use'],
]
const TILT = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2']

function ToolIcon({ name }) {
  const shared = 'h-9 w-9 shrink-0'

  if (name === 'HTML & CSS') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <path fill="#E5242A" d="M6 4h36l-3.3 37L24 46 9.3 41z" />
        <path fill="#FFC900" d="M24 42V8h15l-2.8 31z" />
        <path fill="#FFFFFF" d="M14 14h20l-.6 6H21l.6 6h11.2l-.8 9-8 2.2-8-2.2-.6-6h6l.2 2.2 2.4.7 2.4-.7.3-3H14.8z" />
      </svg>
    )
  }

  if (name === 'JavaScript') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <rect width="48" height="48" rx="5" fill="#FFC900" />
        <path fill="#000000" d="M31.2 35.5c1.1 1.8 2.5 3.1 5 3.1 2.1 0 3.4-.9 3.4-2.2 0-1.5-1.4-2.1-3.7-3l-1.3-.5c-3.7-1.6-6.1-3.5-6.1-7.7 0-3.8 2.9-6.7 7.5-6.7 3.3 0 5.6 1.1 7.3 4l-4 2.6c-.9-1.6-1.8-2.2-3.3-2.2-1.5 0-2.5.9-2.5 2.2 0 1.5 1 2.1 3.2 3l1.3.5c4.3 1.8 6.8 3.7 6.8 8 0 4.6-3.6 7.1-8.5 7.1-4.8 0-7.9-2.3-9.4-5.3zM13.7 35.8c.8 1.4 1.5 2.6 3.3 2.6 1.7 0 2.8-.7 2.8-3.3V18.9h5.1v16.3c0 5.3-3.1 7.7-7.6 7.7-4.1 0-6.4-2.1-7.6-4.7z" />
      </svg>
    )
  }

  if (name === 'React') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <g fill="none" stroke="#FFFFFF" strokeWidth="2">
          <ellipse cx="24" cy="24" rx="21" ry="8" />
          <ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(120 24 24)" />
        </g>
        <circle cx="24" cy="24" r="4" fill="#FFFFFF" />
      </svg>
    )
  }

  if (name === 'Tailwind CSS') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <path fill="#FFFFFF" d="M24 10c-7 0-11 3.5-12 10.5 3-3.5 6.5-4.8 10.5-3.8 2.3.6 3.9 2.2 5.7 4 2.9 2.9 6.2 6.2 13.3 6.2 7 0 11-3.5 12-10.5-3 3.5-6.5 4.8-10.5 3.8-2.3-.6-3.9-2.2-5.7-4-2.9-2.9-6.2-6.2-13.3-6.2zM12 26.5c-7 0-11 3.5-12 10.5 3-3.5 6.5-4.8 10.5-3.8 2.3.6 3.9 2.2 5.7 4 2.9 2.9 6.2 6.2 13.3 6.2 7 0 11-3.5 12-10.5-3 3.5-6.5 4.8-10.5 3.8-2.3-.6-3.9-2.2-5.7-4-2.9-2.9-6.2-6.2-13.3-6.2z" transform="scale(.75) translate(8 2)" />
      </svg>
    )
  }

  if (name === 'Python') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <path fill="#FFFFFF" d="M24 4c-9 0-8.5 4-8.5 4v4h8.7v1.2H12S6 12.7 6 24s5.2 10.8 5.2 10.8h3.1v-5.2s-.2-5.2 5.1-5.2h8.7s4.9.1 4.9-4.7V9.2S34.1 4 24 4zm-4.8 3.3a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6z" />
        <path fill="#FFC900" d="M24 44c9 0 8.5-4 8.5-4v-4h-8.7v-1.2H36s6 .5 6-10.8-5.2-10.8-5.2-10.8h-3.1v5.2s.2 5.2-5.1 5.2h-8.7s-4.9-.1-4.9 4.7v10.5S13.9 44 24 44zm4.8-3.3a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6z" />
      </svg>
    )
  }

  if (name === 'C++') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <circle cx="24" cy="24" r="21" fill="#0A0A0A" />
        <path fill="#FFFFFF" d="M29 17.5a9 9 0 1 0 0 13l-3.5-3.2a4.5 4.5 0 1 1 0-6.6z" />
        <path fill="#FFFFFF" d="M35 19v4h4v3h-4v4h-3v-4h-4v-3h4v-4zm8 0v4h4v3h-4v4h-3v-4h-4v-3h4v-4z" />
      </svg>
    )
  }

  if (name === 'SQL') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <ellipse cx="24" cy="10" rx="17" ry="7" fill="#FFC900" />
        <path fill="#FFC900" d="M7 10v10c0 4 7.6 7 17 7s17-3 17-7V10c0 4-7.6 7-17 7S7 14 7 10z" />
        <path fill="#FFC900" d="M7 20v10c0 4 7.6 7 17 7s17-3 17-7V20c0 4-7.6 7-17 7S7 24 7 20z" />
      </svg>
    )
  }

  if (name === 'Machine Learning') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <path fill="none" stroke="#FFC900" strokeWidth="2.5" d="M18 8c-6 0-10 4-10 9 0 3 1.5 5.5 4 7-2 2-3 4.5-2 7 1 4 5 7 10 6 2 5 8 6 11 2 5 1 9-3 9-8 3-2 4-6 2-9 2-4 0-8-4-10-1-5-6-8-11-6-3-3-6-3-9-2z" />
        <circle cx="18" cy="18" r="2" fill="#FFC900" /><circle cx="31" cy="18" r="2" fill="#FFC900" />
        <circle cx="24" cy="30" r="2" fill="#FFC900" /><path stroke="#FFC900" strokeWidth="2" d="M18 18l6 12 7-12M24 30v8" />
      </svg>
    )
  }

  if (name === 'Git & GitHub') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <path fill="#E5242A" d="M44.7 21.4 26.6 3.3a4.2 4.2 0 0 0-5.9 0L16.4 7.6l5.1 5.1a5 5 0 0 1 6.3 6.4l4.9 4.9a5 5 0 1 1-3 3l-4.6-4.6v12a5 5 0 1 1-4.1-.1V21.7a5 5 0 0 1-2.7-6.5l-5-5L3.3 20.7a4.2 4.2 0 0 0 0 5.9l18.1 18.1a4.2 4.2 0 0 0 5.9 0l17.4-17.4a4.2 4.2 0 0 0 0-5.9z" />
      </svg>
    )
  }

  if (name === 'Visual Studio Code') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <path fill="#007ACC" d="m35.5 2-17.3 16L8.5 10 2 13v22l6.5 3 9.7-8 17.3 16L46 41V7z" />
        <path fill="#0A0A0A" d="M34 12 24 24l10 12z" />
        <path fill="#3BA9F2" d="m34 12 8 4v16l-8 4z" />
      </svg>
    )
  }

  if (name === 'ESP32 & Wokwi') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <rect x="10" y="10" width="28" height="28" rx="3" fill="#FFC900" />
        <rect x="16" y="16" width="16" height="16" rx="2" fill="#000000" />
        <g fill="#FFC900"><path d="M14 4h3v6h-3zM21 4h3v6h-3zM28 4h3v6h-3zM35 4h3v6h-3zM14 38h3v6h-3zM21 38h3v6h-3zM28 38h3v6h-3zM35 38h3v6h-3zM4 14h6v3H4zM4 21h6v3H4zM4 28h6v3H4zM4 35h6v3H4zM38 14h6v3h-6zM38 21h6v3h-6zM38 28h6v3h-6zM38 35h6v3h-6z" /></g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
      <path fill="none" stroke="#FFC900" strokeWidth="3" d="M9 34c7-2 8-10 14-10 5 0 6 8 16 8" />
      <circle cx="9" cy="34" r="4" fill="#FFC900" /><circle cx="23" cy="24" r="4" fill="#FFC900" /><circle cx="39" cy="32" r="4" fill="#FFC900" />
      <path fill="#FFC900" d="M8 9h32v4H8zM8 15h18v4H8z" />
    </svg>
  )
}

function ChannelIcon({ name }) {
  const shared = 'h-7 w-7 shrink-0'
  if (name === 'GitHub') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={shared} fill="currentColor">
        <path d="M12 .7a11.4 11.4 0 0 0-3.6 22.2c.6.1.8-.2.8-.5v-2.2c-3.4.7-4.1-1.4-4.1-1.4-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.4 3.6 1.1.1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 0 1 1.3-3.3c-.1-.3-.6-1.6.1-3.3 0 0 1-.3 3.4 1.3a11.8 11.8 0 0 1 6.2 0c2.4-1.6 3.4-1.3 3.4-1.3.7 1.7.2 3 .1 3.3a4.7 4.7 0 0 1 1.3 3.3c0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5A11.4 11.4 0 0 0 12 .7z" />
      </svg>
    )
  }
  if (name === 'LinkedIn') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={shared}>
        <rect width="24" height="24" rx="4" fill="#0A0A0A" />
        <path fill="#FFFFFF" d="M7.1 9.5H4.4V19h2.7zm-.1-3.1a1.6 1.6 0 1 0-3.2 0 1.6 1.6 0 0 0 3.2 0zM19.6 13.4c0-3-1.6-4.4-3.8-4.4-1.8 0-2.6 1-3 1.7V9.5h-2.7V19h2.7v-4.7c0-1.2.2-2.4 1.8-2.4 1.5 0 1.5 1.4 1.5 2.5V19h2.7z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={shared} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

function useGithub() {
  const [data, setData] = useState({ user: null, repos: [] })
  useEffect(() => {
    const ctl = new AbortController()
    const get = (path) =>
      fetch(`https://api.github.com/users/${USER}${path}`, { signal: ctl.signal }).then((response) => {
        if (!response.ok) {
          throw new Error(`GitHub API request failed (${response.status})`)
        }
        return response.json()
      })
    Promise.all([get(''), get('/repos?per_page=100&sort=pushed')])
      .then(([user, repos]) => setData({ user, repos: Array.isArray(repos) ? repos : [] }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error('Unable to load GitHub profile data.', error)
        }
      })
    return () => ctl.abort()
  }, [])
  return data
}

function MagneticLink({ children, className = '', ...props }) {
  const ref = useRef(null)

  const move = (event) => {
    if (event.pointerType === 'touch' || !window.matchMedia('(hover: hover)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) * 0.16
    const y = (event.clientY - rect.top - rect.height / 2) * 0.16
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }

  const reset = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <a
      {...props}
      ref={ref}
      className={className}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </a>
  )
}

const Chapter = ({ n, label, aside, accent = 'text-gold', muted = 'text-white/50' }) => (
  <div className="mb-10 flex flex-col items-start justify-between gap-3 sm:mb-14 sm:flex-row sm:items-baseline sm:gap-4">
    <p className={`font-mono text-xs uppercase tracking-[.3em] ${muted}`}>
      <b className={`font-display text-2xl font-normal tracking-normal ${accent}`}>CH. {n}</b>
      <span className="ml-3">{label}</span>
    </p>
    <p className={`font-serif text-xl italic ${muted}`}>{aside}</p>
  </div>
)

function Nav() {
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
            {NAV.map(([t, h]) => (
              <a
                key={h}
                href={h}
                aria-current={activeSection === h ? 'location' : undefined}
                className={`${link} hidden md:flex ${activeSection === h ? 'text-gold' : ''}`}
              >
                {dot}<span>{t}</span>
              </a>
            ))}
            <details className="relative md:hidden">
              <summary className="cursor-pointer list-none font-mono text-xs font-bold tracking-widest">MENU +</summary>
              <div className="mobile-menu absolute right-0 top-full mt-4 flex min-w-44 flex-col gap-4 rounded-2xl border border-white/10 bg-ink/95 p-5 backdrop-blur-xl">
                {NAV.map(([t, h]) => (
                  <a
                    key={h}
                    href={h}
                    onClick={closeMenu}
                    aria-current={activeSection === h ? 'location' : undefined}
                    className={`${link} ${activeSection === h ? 'text-gold' : ''}`}
                  >
                    {dot}<span>{t}</span>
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

function MusicPlayer() {
  const audioRef = useRef(null)
  const buttonRef = useRef(null)
  const manuallyStoppedRef = useRef(false)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    let cancelled = false
    audio.muted = false

    const cleanupListeners = () => {
      document.removeEventListener('pointerdown', unlockAudio)
      document.removeEventListener('keydown', unlockAudio)
    }

    const unlockAudio = async (event) => {
      cleanupListeners()
      if (cancelled || manuallyStoppedRef.current) return
      if (event?.target instanceof Node && buttonRef.current?.contains(event.target)) return

      audio.muted = false
      try {
        await audio.play()
        if (!cancelled) {
          setIsPlaying(true)
        }
      } catch (playError) {
        if (!cancelled) {
          console.error('Unable to play the background music.', playError)
        }
      }
    }

    audio.play()
      .then(() => {
        if (!cancelled) {
          setIsPlaying(true)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsPlaying(false)
          document.addEventListener('pointerdown', unlockAudio, { once: true })
          document.addEventListener('keydown', unlockAudio, { once: true })
        }
      })

    return () => {
      cancelled = true
      cleanupListeners()
      audio.pause()
    }
  }, [])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      manuallyStoppedRef.current = true
      audio.pause()
      setIsPlaying(false)
      return
    }

    manuallyStoppedRef.current = false
    try {
      audio.muted = false
      await audio.play()
      setIsPlaying(true)
    } catch (playError) {
      console.error('Unable to play the background music.', playError)
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/let-him-cook.mp3"
        loop
        autoPlay
        playsInline
        preload="auto"
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <button
        ref={buttonRef}
        type="button"
        onClick={toggleMusic}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Turn off Let Him Cook music' : 'Turn on Let Him Cook music'}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-white/15 bg-ink/90 px-4 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-2xl backdrop-blur-md transition-colors hover:border-gold hover:text-gold sm:bottom-7 sm:right-7"
      >
        <span className="flex h-5 items-end gap-0.5" aria-hidden="true">
          <i className={`w-0.5 rounded-full bg-gold ${isPlaying ? 'music-bar music-bar-one' : 'h-1'}`} />
          <i className={`w-0.5 rounded-full bg-gold ${isPlaying ? 'music-bar music-bar-two' : 'h-2'}`} />
          <i className={`w-0.5 rounded-full bg-gold ${isPlaying ? 'music-bar music-bar-three' : 'h-1.5'}`} />
        </span>
        {isPlaying ? 'Music off' : 'Music on'}
      </button>
    </>
  )
}

function Hero({ followers }) {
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

  const move = (e) => {
    spotlightMove(e)

    const hero = heroRef.current
    if (hero) {
      const heroRect = hero.getBoundingClientRect()
      const x = (e.clientX - heroRect.left) / heroRect.width - 0.5
      const y = (e.clientY - heroRect.top) / heroRect.height - 0.5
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

function Subject({ repoCount }) {
  const rows = [
    ['Studying', 'Informatics'],
    ['Focus', 'Web Development'],
    ['Exploring', 'Machine Learning, IoT'],
    ['On GitHub', `@${USER}`],
    ['Status', 'Open to learn, build & collaborate'],
  ]
  return (
    <section id="subject" className="reveal bg-black px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Chapter n="01" label="The subject" aside="who, exactly" />
        <div className="grid gap-14 lg:grid-cols-[minmax(0,420px)_1fr]">
          <figure>
            <div className="bg-gold"><img src="/images/profile.jpg" alt="Asep Saepullah" className="duo aspect-[4/5] w-full object-cover" /></div>
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[.25em] text-white/50">Fig. 02 — Asep Saepullah</figcaption>
          </figure>
          <div>
            <p className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Asep, an Informatics student with a strong interest in technology and{' '}
              <mark className="bg-gold px-1 text-black">software development</mark>. {repoCount} public repositories so far, and the next one is already open.
            </p>
            <dl className="mt-12 border-t border-white/15">
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] border-b border-white/15 py-4 sm:grid-cols-[9rem_1fr]">
                  <dt className="font-mono text-xs uppercase tracking-[.25em] text-white/50">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

function CaseFiles({ repos }) {
  return (
    <section id="case-files" className="px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Chapter n="02" label="Case files" aside="what I've shipped" />
        {PROJECTS.map((p, i) => {
          const g = repos.find((r) => r.name === p.repo)
          const stats = [
            [g ? g.stargazers_count : '—', 'Stars'],
            [g ? g.forks_count : '—', 'Forks'],
            [g?.language || '—', 'Language'],
            [`#${i + 1}`, 'On the shelf'],
          ]
          return (
            <article key={p.repo} className="project-card reveal border-t border-white/15 py-14">
              <div className="grid gap-10 lg:grid-cols-2">
                <div>
                  <p className="font-display text-3xl text-gold">02.{i + 1}</p>
                  <h3 className="font-display text-5xl uppercase leading-none sm:text-6xl lg:text-7xl">{p.title}</h3>
                  <p className="mt-5 max-w-md text-white/70">{p.desc}</p>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[.22em] text-white/50">
                    Personal contribution <span className="ml-2 text-gold">{p.contribution}</span>
                  </p>
                  <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs font-bold uppercase tracking-widest">
                    <a href={p.live || `${GITHUB}/${p.repo}`} target="_blank" rel="noreferrer" className="project-link border-b-2 border-gold pb-1">
                      {p.live ? 'Live Demo' : 'Project repository'} →
                    </a>
                    <a href={`${GITHUB}/${p.repo}`} target="_blank" rel="noreferrer" className="project-link pb-1 text-white/60 hover:text-gold">
                      GitHub Repository ↗
                    </a>
                  </div>
                </div>
                <dl className="grid grid-cols-2 self-start">
                  {stats.map(([v, k], j) => (
                    <div key={k} className={`border-white/15 p-4 sm:p-6 ${j % 2 ? 'border-l' : ''} ${j > 1 ? 'border-t' : ''}`}>
                      <dt className="break-words font-display text-3xl leading-none text-gold sm:text-5xl">{v}</dt>
                      <dd className="mt-2 font-mono text-[11px] uppercase tracking-[.25em] text-white/50">{k}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
                <div className="relative flex flex-wrap items-center gap-3 lg:flex-nowrap lg:justify-between">
                  <span className="absolute inset-x-0 top-1/2 hidden border-t-2 border-dashed border-gold lg:block" />
                  {p.stack.map((s, j) => (
                    <span
                      key={s}
                      className={`project-tech relative border px-4 py-3 font-mono text-xs font-bold uppercase ${
                        j === p.stack.length - 1 ? 'border-gold bg-gold text-black' : 'border-white/40 bg-ink'
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <a
                  href={p.live || `${GITHUB}/${p.repo}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${p.title}`}
                  className={`project-media group relative block w-full max-w-sm overflow-hidden border-8 border-paper shadow-2xl ${i % 2 ? '-rotate-2' : 'rotate-2'}`}
                >
                  <img
                    src={p.img}
                    alt={`${p.title} screenshot`}
                    loading="lazy"
                    className="w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="project-overlay absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-transparent to-transparent p-5 font-mono text-xs font-bold uppercase tracking-widest text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    Open project ↗
                  </span>
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function Toolkit() {
  return (
    <section id="toolkit" className="reveal px-6 pb-28 pt-12 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Chapter n="03" label="Toolkit" aside="what's on the bench" />
        <h2 className="font-display text-6xl uppercase leading-none sm:text-7xl lg:text-8xl">
          The <span className="font-serif normal-case italic">toolkit</span>
        </h2>
        <div className="mt-12 flex flex-wrap gap-4">
          {TOOLKIT.map(([name, status], i) => (
            <div
              key={name}
              style={{ '--reveal-delay': `${i * 70}ms` }}
              className={`toolkit-card flex items-center gap-4 border border-white/10 bg-[#0A0A0A] px-5 py-4 transition-colors hover:border-gold ${TILT[i % 4]}`}
            >
              <ToolIcon name={name} />
              <div>
                <p className="font-mono text-sm font-bold">{name}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-white/50">{status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Record({ repos, user }) {
  const list = repos.filter((r) => !r.fork).slice(0, 5)
  const rows = list.length
    ? list.map((r) => ({ name: r.name, stars: r.stargazers_count, desc: r.description || r.language || 'Repository' }))
    : PROJECTS.map((p) => ({ name: p.repo, stars: 0, desc: p.stack.join(' · ') }))
  return (
    <section id="record" className="reveal bg-gold px-6 py-28 text-black lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Chapter n="04" label="The record" aside="open on GitHub" accent="text-black" muted="text-black/60" />
        <div className="grid gap-14 lg:grid-cols-2">
          <ol className="relative border-l-2 border-black pl-10">
            {rows.map((r) => (
              <li key={r.name} className="relative mb-9">
                <span className="absolute -left-[3.15rem] top-2 size-4 rounded-full border-2 border-black bg-gold" />
                <p className="font-mono text-xs font-bold">★ {r.stars}</p>
                <a href={`${GITHUB}/${r.name}`} target="_blank" rel="noreferrer" className="break-words font-display text-3xl uppercase leading-tight hover:underline sm:text-4xl">
                  {r.name.replace(/-/g, ' ')}
                </a>
                <p className="text-black/70">{r.desc}</p>
              </li>
            ))}
          </ol>
          <dl className="grid grid-cols-2 self-start border-b-2 border-black">
            {[[user?.followers ?? 9, 'Followers'], [user?.public_repos ?? 15, 'Repositories']].map(([v, k], i) => (
              <div key={k} className={`py-6 ${i ? 'border-l-2 border-black pl-6' : ''}`}>
                <dt className="font-display text-7xl leading-none">{v}</dt>
                <dd className="mt-2 font-mono text-[11px] font-bold uppercase tracking-[.25em]">{k}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function PullMeIn({ href, label }) {
  const ref = useRef(null)
  const ropeRef = useRef(null)
  const rafRef = useRef(null)
  const dragRef = useRef({
    active: false,
    dragged: false,
    startX: 0,
    startY: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
  })

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
  }, [])

  const render = (x, y) => {
    if (!ref.current) return
    const rotation = x * 0.025 + y * 0.012
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg)`

    if (ropeRef.current) {
      const stretch = Math.max(0, Math.min(1, (Math.abs(x) + Math.abs(y)) / 180))
      const controlX = 80 + x * 0.25
      const controlY = 42 + y * 0.18
      const endX = 80 + x
      const endY = 120 + y
      ropeRef.current.setAttribute(
        'd',
        `M80 9 C${controlX} ${controlY}, ${80 + x * 0.12} ${82 + y * 0.22}, ${endX} ${endY}`
      )
      ropeRef.current.style.strokeWidth = `${3 + stretch * 2}`
    }
  }

  const springBack = () => {
    const drag = dragRef.current
    drag.vx += -drag.x * 0.14
    drag.vy += -drag.y * 0.14
    drag.vx *= 0.72
    drag.vy *= 0.72
    drag.x += drag.vx
    drag.y += drag.vy
    render(drag.x, drag.y)

    if (Math.abs(drag.x) < 0.15 && Math.abs(drag.y) < 0.15 && Math.abs(drag.vx) < 0.15 && Math.abs(drag.vy) < 0.15) {
      drag.x = 0
      drag.y = 0
      drag.vx = 0
      drag.vy = 0
      render(0, 0)
      rafRef.current = null
      return
    }
    rafRef.current = requestAnimationFrame(springBack)
  }

  const pointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const drag = dragRef.current
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    drag.active = true
    drag.dragged = false
    drag.startX = event.clientX - drag.x
    drag.startY = event.clientY - drag.y
    drag.lastX = drag.x
    drag.lastY = drag.y
    drag.lastTime = performance.now()
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const pointerMove = (event) => {
    const drag = dragRef.current
    if (!drag.active) return
    event.preventDefault()
    const now = performance.now()
    const dt = Math.max(8, now - drag.lastTime)
    const nextX = Math.max(-140, Math.min(140, event.clientX - drag.startX))
    const nextY = Math.max(-120, Math.min(120, event.clientY - drag.startY))
    drag.vx = ((nextX - drag.lastX) / dt) * 16
    drag.vy = ((nextY - drag.lastY) / dt) * 16
    drag.x = nextX
    drag.y = nextY
    drag.lastX = nextX
    drag.lastY = nextY
    drag.lastTime = now
    if (Math.abs(nextX) + Math.abs(nextY) > 7) drag.dragged = true
    render(nextX, nextY)
  }

  const pointerUp = (event) => {
    const drag = dragRef.current
    if (!drag.active) return
    drag.active = false
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    rafRef.current = requestAnimationFrame(springBack)
  }

  const click = (event) => {
    if (dragRef.current.dragged) {
      event.preventDefault()
      dragRef.current.dragged = false
    }
  }

  return (
    <div className="elastic-drag-wrap relative h-[250px] w-[204px]">
      <svg
        viewBox="-40 -10 240 240"
        className="elastic-rope pointer-events-none absolute left-1/2 top-0 h-[240px] w-[240px] -translate-x-1/2 overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <path
          ref={ropeRef}
          d="M80 9 C80 40, 80 82, 80 120"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g className="suction-cup">
          <ellipse cx="80" cy="0" rx="13" ry="9" fill="#F3EFE5" stroke="currentColor" strokeWidth="3" />
          <ellipse cx="80" cy="0" rx="7" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".5" />
          <circle cx="80" cy="8" r="3" fill="#FFC900" stroke="currentColor" strokeWidth="2" />
        </g>
      </svg>
      <a
        ref={ref}
        href={href}
        aria-label={label}
        draggable="false"
        className="elastic-drag absolute left-1/2 top-[112px] block w-[204px] -translate-x-1/2"
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerUp}
        onClick={click}
      >
        <span className="-mt-1 block rounded-full bg-gold px-8 py-5 text-center font-display text-3xl uppercase shadow-[0_8px_0_#000000] sm:px-12 sm:py-6 sm:text-4xl">Hire me</span>
      </a>
    </div>
  )
}

function Ask() {
  const channels = [
    ['GitHub', GITHUB, `github.com/${USER}`],
    ['LinkedIn', LINKEDIN, 'linkedin.com/in/asep-saepullah-9a0382388'],
    ['Email', `mailto:${EMAIL}`, EMAIL],
  ]
  return (
    <section id="ask" className="bg-paper px-6 py-28 text-ink lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Chapter n="05" label="The ask" aside="your move" accent="text-ink" muted="text-ink/60" />
        <h2 className="text-center font-display text-[clamp(3rem,11vw,9rem)] uppercase leading-[.9]">
          Pull me into <span className="font-serif normal-case italic text-crimson">something</span> worth building
        </h2>
        <div className="mt-12 flex flex-col items-center justify-center gap-8 sm:mt-16 sm:flex-row sm:items-start sm:gap-10">
          <PullMeIn href={`mailto:${EMAIL}`} label="Hire Asep by email" />
          <p className="font-display text-6xl uppercase leading-none sm:mt-24 sm:text-7xl lg:text-8xl">
            <span className="font-serif normal-case italic">let's </span>
            <span className="text-crimson">Talk</span>
          </p>
        </div>
        <p className="mt-20 text-center font-mono text-xs uppercase tracking-[.3em] text-ink/60">Deal. Pick a channel:</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {channels.map(([t, h]) => (
            <MagneticLink key={t} href={h} target={t === 'Email' ? undefined : '_blank'} rel="noreferrer" className="soft-glow flex items-center gap-3 rounded-full bg-ink px-8 py-4 font-bold text-white transition-colors hover:bg-crimson">
              <ChannelIcon name={t} />
              {t}
            </MagneticLink>
          ))}
        </div>
        <div className="mt-24 grid gap-6 border-t border-ink/20 pt-10 md:grid-cols-[1fr_2fr]">
          <h3 className="font-display text-4xl uppercase">Prefer it plain</h3>
          <dl>
            {channels.map(([t, h, text]) => (
              <div key={t} className="grid grid-cols-[7.5rem_1fr] border-b border-ink/20 py-3 sm:grid-cols-[8.5rem_1fr]">
                <dt className="flex items-center gap-2 font-mono text-xs uppercase tracking-[.25em] text-ink/60">
                  <ChannelIcon name={t} />
                  {t}
                </dt>
                <dd><a href={h} className="break-all hover:text-crimson">{text}</a></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const { user, repos } = useGithub()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setIsLoading(false), reducedMotion ? 0 : 1350)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    document.documentElement.classList.add('js-motion')
    if (!('IntersectionObserver' in window)) return els.forEach((e) => e.classList.add('is-visible'))
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('is-visible'), io.unobserve(e.target))),
      { threshold: 0.1 }
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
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
      <MusicPlayer />
      <Hero followers={user?.followers ?? 9} />
      <Subject repoCount={user?.public_repos ?? 15} />
      <CaseFiles repos={repos} />
      <Toolkit />
      <Record repos={repos} user={user} />
      <Ask />
      <footer className="flex flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-8 text-xs text-white/50 sm:flex-row lg:px-10">
        <a href="#top" className="font-display text-2xl text-white">A<span className="text-gold">•</span>S</a>
        <p>DESIGNED & BUILT BY ASEP © 2026</p>
        <a href="#top" className="font-mono font-bold tracking-widest text-gold">BACK TO TOP ↑</a>
      </footer>
      </main>
    </>
  )
}