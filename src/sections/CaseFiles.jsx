import Chapter from '../components/Chapter.jsx'
import { GITHUB, PROJECTS } from '../data/portfolio.js'

export default function CaseFiles({ repos }) {
  return (
    <section id="case-files" className="px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Chapter n="02" label="Case files" aside="what I've shipped" />
        {PROJECTS.map((project, index) => {
          const repo = repos.find((item) => item.name === project.repo)
          const stats = [
            [repo ? repo.stargazers_count : '—', 'Stars'],
            [repo ? repo.forks_count : '—', 'Forks'],
            [repo?.language || '—', 'Language'],
            [`#${index + 1}`, 'On the shelf'],
          ]

          return (
            <article key={project.repo} className="project-card reveal border-t border-white/15 py-14">
              <div className="grid gap-10 lg:grid-cols-2">
                <div>
                  <p className="font-display text-3xl text-gold">02.{index + 1}</p>
                  <h3 className="font-display text-5xl uppercase leading-none sm:text-6xl lg:text-7xl">{project.title}</h3>
                  <p className="mt-5 max-w-md text-white/70">{project.desc}</p>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[.22em] text-white/50">
                    Personal contribution <span className="ml-2 text-gold">{project.contribution}</span>
                  </p>
                  <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs font-bold uppercase tracking-widest">
                    <a href={project.live || `${GITHUB}/${project.repo}`} target="_blank" rel="noreferrer" className="project-link border-b-2 border-gold pb-1">
                      {project.live ? 'Live Demo' : 'Project repository'} →
                    </a>
                    <a href={`${GITHUB}/${project.repo}`} target="_blank" rel="noreferrer" className="project-link pb-1 text-white/60 hover:text-gold">
                      GitHub Repository ↗
                    </a>
                  </div>
                </div>
                <dl className="grid grid-cols-2 self-start">
                  {stats.map(([value, label], index) => (
                    <div key={label} className={`border-white/15 p-4 sm:p-6 ${index % 2 ? 'border-l' : ''} ${index > 1 ? 'border-t' : ''}`}>
                      <dt className="break-words font-display text-3xl leading-none text-gold sm:text-5xl">{value}</dt>
                      <dd className="mt-2 font-mono text-[11px] uppercase tracking-[.25em] text-white/50">{label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
                <div className="relative flex flex-wrap items-center gap-3 lg:flex-nowrap lg:justify-between">
                  <span className="absolute inset-x-0 top-1/2 hidden border-t-2 border-dashed border-gold lg:block" />
                  {project.stack.map((item, index) => (
                    <span
                      key={item}
                      className={`project-tech relative border px-4 py-3 font-mono text-xs font-bold uppercase ${
                        index === project.stack.length - 1 ? 'border-gold bg-gold text-black' : 'border-white/40 bg-ink'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <a
                  href={project.live || `${GITHUB}/${project.repo}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title}`}
                  className={`project-media group relative block w-full max-w-sm overflow-hidden border-8 border-paper shadow-2xl ${index % 2 ? '-rotate-2' : 'rotate-2'}`}
                >
                  <img
                    src={project.img}
                    alt={`${project.title} screenshot`}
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
