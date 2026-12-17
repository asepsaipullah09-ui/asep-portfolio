import Chapter from '../components/Chapter.jsx'
import { GITHUB, GITHUB_FALLBACK, PROJECTS } from '../data/portfolio.js'

export default function Record({ repos, user }) {
  const list = repos.filter((repo) => !repo.fork).slice(0, 5)
  const rows = list.length
    ? list.map((repo) => ({ name: repo.name, stars: repo.stargazers_count, desc: repo.description || repo.language || 'Repository' }))
    : PROJECTS.map((project) => ({ name: project.repo, stars: 0, desc: project.stack.join(' · ') }))

  return (
    <section id="record" className="reveal bg-gold px-6 py-28 text-black lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Chapter n="04" label="The record" aside="open on GitHub" accent="text-black" muted="text-black/60" />
        <div className="grid gap-14 lg:grid-cols-2">
          <ol className="relative border-l-2 border-black pl-10">
            {rows.map((row) => (
              <li key={row.name} className="relative mb-9">
                <span className="absolute -left-[3.15rem] top-2 size-4 rounded-full border-2 border-black bg-gold" />
                <p className="font-mono text-xs font-bold">★ {row.stars}</p>
                <a href={`${GITHUB}/${row.name}`} target="_blank" rel="noreferrer" className="break-words font-display text-3xl uppercase leading-tight hover:underline sm:text-4xl">
                  {row.name.replace(/-/g, ' ')}
                </a>
                <p className="text-black/70">{row.desc}</p>
              </li>
            ))}
          </ol>
          <dl className="grid grid-cols-2 self-start border-b-2 border-black">
            {[
              [user?.followers ?? GITHUB_FALLBACK.followers, 'Followers'],
              [user?.public_repos ?? GITHUB_FALLBACK.public_repos, 'Repositories'],
            ].map(([value, label], index) => (
              <div key={label} className={`py-6 ${index ? 'border-l-2 border-black pl-6' : ''}`}>
                <dt className="font-display text-7xl leading-none">{value}</dt>
                <dd className="mt-2 font-mono text-[11px] font-bold uppercase tracking-[.25em]">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
