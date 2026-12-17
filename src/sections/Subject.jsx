import Chapter from '../components/Chapter.jsx'
import { GITHUB_FALLBACK, USER } from '../data/portfolio.js'

export default function Subject({ repoCount = GITHUB_FALLBACK.public_repos }) {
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
              {rows.map(([key, value]) => (
                <div key={key} className="grid grid-cols-[7rem_1fr] border-b border-white/15 py-4 sm:grid-cols-[9rem_1fr]">
                  <dt className="font-mono text-xs uppercase tracking-[.25em] text-white/50">{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
