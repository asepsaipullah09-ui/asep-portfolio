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
  },
  {
    repo: 'warung-digital',
    title: 'Warung Digital',
    desc: 'A web-based warung management system featuring financial dashboards, inventory monitoring, stock management, and daily business reporting.',
    img: '/images/projects/warung-digital.webp',
    live: 'https://warung-digital-llac.vercel.app/',
    stack: ['Next.js', 'React', 'Supabase', 'Tailwind CSS', 'TypeScript'],
  },
  {
    repo: 'dashboard-iot',
    title: 'SoilNex',
    desc: 'An ESP32-based soil monitoring system that observes soil pH, moisture, and temperature, with pump control and fertilizer recommendations.',
    img: '/images/projects/soilnex-dashboard.webp',
    stack: ['ESP32', 'Wokwi', 'ThingSpeak', 'IoT', 'JavaScript'],
  },
]

const TOOLKIT = [
  ['HTML & CSS', 'Foundation'], ['JavaScript', 'Foundation'], ['React', 'Learning'],
  ['Tailwind CSS', 'Learning'], ['Python', 'Beginner'], ['C++', 'Foundation'],
  ['SQL', 'Foundation'], ['Machine Learning', 'Exploring'], ['Git & GitHub', 'Project use'],
  ['Visual Studio Code', 'Daily tool'], ['ESP32 & Wokwi', 'Project use'], ['ThingSpeak', 'Project use'],
]
const TILT = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2']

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
  useEffect(() => {
    const on = () => setPill(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const link = 'flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-gold'
  const dot = <i className="size-1.5 rounded-full bg-gold" />
  const closeMenu = (event) => event.currentTarget.closest('details')?.removeAttribute('open')
  return (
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
            <a key={h} href={h} className={`${link} hidden md:flex`}>{dot}{t}</a>
          ))}
          <details className="relative md:hidden">
            <summary className="cursor-pointer list-none font-mono text-xs font-bold tracking-widest">MENU +</summary>
            <div className="absolute right-0 top-full mt-4 flex min-w-44 flex-col gap-4 rounded-2xl border border-white/10 bg-ink/95 p-5">
              {NAV.map(([t, h]) => (
                <a key={h} href={h} onClick={closeMenu} className={link}>{dot}{t}</a>
              ))}
            </div>
          </details>
          <a href="#ask" className="flex items-center gap-2 rounded-full bg-gold px-3 py-2 text-xs font-bold text-black sm:px-5 sm:py-2.5 sm:text-sm">
            <i className="size-1.5 rounded-full bg-black" />Hire me
          </a>
        </div>
      </nav>
    </header>
  )
}

function Hero({ followers }) {
  const ref = useRef(null)
  const move = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
    el.dataset.lit = '1'
  }
  const leave = () => ref.current && delete ref.current.dataset.lit
  return (
    <section id="top" onMouseMove={move} onMouseLeave={leave} className="relative flex min-h-screen flex-col justify-center px-6 pb-16 pt-32 lg:px-10">
      <div className="absolute inset-x-6 top-4 flex justify-between gap-4 font-mono text-[9px] uppercase tracking-[.18em] text-white/50 sm:text-[11px] sm:tracking-[.25em] lg:inset-x-10">
        <span>A portfolio in five chapters</span><span>Est. 2026</span>
      </div>
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-[clamp(5.5rem,22vw,19rem)] uppercase leading-[.85]">Asep</h1>
          <p className="mt-6 max-w-xl font-serif text-2xl italic leading-tight sm:text-3xl">
            Informatics Student / Developer. Building useful digital experiences across Web Development, Machine Learning, and IoT.
          </p>
          <p className="mt-10 font-mono text-xs font-bold uppercase tracking-[.25em] text-gold">Move the torch. Find the subject.</p>
        </div>
        <div className="relative mx-auto w-full max-w-[500px]">
          <div ref={ref} className="torch relative aspect-square overflow-hidden rounded-full bg-[#0c0c0c]">
            <img src="/images/profile.jpg" alt="Portrait of Asep Saepullah" className="absolute inset-0 size-full object-cover opacity-20 grayscale" />
            <div className="torch-photo absolute inset-0">
              <img src="/images/profile.jpg" alt="" className="duo size-full object-cover" />
            </div>
          </div>
          <div className="absolute right-0 -top-5 w-32 -rotate-3 text-center text-crimson sm:-right-10 sm:top-[-2rem] sm:w-44">
            <svg viewBox="0 0 200 130" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="absolute inset-0 size-full">
              <path d="M32 66C26 28 120 8 172 30c30 14 18 58-22 72C100 120 30 108 24 74" />
            </svg>
            <p className="relative pt-5 font-display text-5xl leading-none text-white sm:pt-7 sm:text-6xl">{followers}</p>
            <p className="relative font-serif italic leading-none">people following along</p>
          </div>
          <div className="absolute -bottom-3 left-0 -rotate-6 bg-gold px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-widest text-black sm:px-6 sm:py-3 sm:text-xs">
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
    <section id="subject" className="reveal bg-[#101010] px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Chapter n="01" label="The subject" aside="who, exactly" />
        <div className="grid gap-14 lg:grid-cols-[minmax(0,420px)_1fr]">
          <figure>
            <div className="bg-[#e0a200]"><img src="/images/profile.jpg" alt="Asep Saepullah" className="duo aspect-[4/5] w-full object-cover" /></div>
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
            <article key={p.repo} className="reveal border-t border-white/15 py-14">
              <div className="grid gap-10 lg:grid-cols-2">
                <div>
                  <p className="font-display text-3xl text-gold">02.{i + 1}</p>
                  <h3 className="font-display text-5xl uppercase leading-none sm:text-6xl lg:text-7xl">{p.title}</h3>
                  <p className="mt-5 max-w-md text-white/70">{p.desc}</p>
                  <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs font-bold uppercase tracking-widest">
                    <a href={p.live || `${GITHUB}/${p.repo}`} target="_blank" rel="noreferrer" className="border-b-2 border-gold pb-1">
                      Open the file →
                    </a>
                    <a href={`${GITHUB}/${p.repo}`} target="_blank" rel="noreferrer" className="pb-1 text-white/60 hover:text-gold">
                      Source code ↗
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
                      className={`relative border px-4 py-3 font-mono text-xs font-bold uppercase ${
                        j === p.stack.length - 1 ? 'border-gold bg-gold text-black' : 'border-white/40 bg-ink'
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <img
                  src={p.img}
                  alt={`${p.title} screenshot`}
                  loading="lazy"
                  className={`w-full max-w-sm border-8 border-paper shadow-2xl ${i % 2 ? '-rotate-2' : 'rotate-2'}`}
                />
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
            <div key={name} className={`border border-white/10 bg-[#1a1a1a] px-5 py-4 transition-colors hover:border-gold ${TILT[i % 4]}`}>
              <p className="font-mono text-sm font-bold">{name}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-white/50">{status}</p>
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
          <a href={`mailto:${EMAIL}`} aria-label="Hire Asep by email" className="pull block">
            <svg viewBox="0 0 120 120" className="mx-auto h-28 w-24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M60 0v20M60 20C30 40 26 84 28 120M60 20c30 20 34 64 32 100" />
            </svg>
            <span className="-mt-1 block rounded-full bg-gold px-8 py-5 font-display text-3xl uppercase shadow-[0_8px_0_#0d0d0d] sm:px-12 sm:py-6 sm:text-4xl">Hire me</span>
          </a>
          <p className="font-display text-6xl uppercase leading-none sm:mt-24 sm:text-7xl lg:text-8xl">
            <span className="font-serif normal-case italic">let's </span>
            <span className="text-crimson">Talk</span>
          </p>
        </div>
        <p className="mt-20 text-center font-mono text-xs uppercase tracking-[.3em] text-ink/60">Deal. Pick a channel:</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {channels.map(([t, h]) => (
            <a key={t} href={h} target={t === 'Email' ? undefined : '_blank'} rel="noreferrer" className="rounded-full bg-ink px-8 py-4 font-bold text-white transition-colors hover:bg-crimson">
              {t}
            </a>
          ))}
        </div>
        <div className="mt-24 grid gap-6 border-t border-ink/20 pt-10 md:grid-cols-[1fr_2fr]">
          <h3 className="font-display text-4xl uppercase">Prefer it plain</h3>
          <dl>
            {channels.map(([t, h, text]) => (
              <div key={t} className="grid grid-cols-[6rem_1fr] border-b border-ink/20 py-3 sm:grid-cols-[7rem_1fr]">
                <dt className="font-mono text-xs uppercase tracking-[.25em] text-ink/60">{t}</dt>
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
    <main className="min-h-screen overflow-x-hidden bg-ink text-[#f5f2e8]">
      <Nav />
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
  )
}
