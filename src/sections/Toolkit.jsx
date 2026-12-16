import Chapter from '../components/Chapter.jsx'
import { ToolIcon } from '../components/Icons.jsx'
import { TILT, TOOLKIT } from '../data/portfolio.js'

export default function Toolkit() {
  return (
    <section id="toolkit" className="reveal px-6 pb-28 pt-12 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Chapter n="03" label="Toolkit" aside="what's on the bench" />
        <h2 className="font-display text-6xl uppercase leading-none sm:text-7xl lg:text-8xl">
          The <span className="font-serif normal-case italic">toolkit</span>
        </h2>
        <div className="mt-12 flex flex-wrap gap-4">
          {TOOLKIT.map(([name, status], index) => (
            <div
              key={name}
              style={{ '--reveal-delay': `${index * 70}ms` }}
              className={`toolkit-card flex items-center gap-4 border border-white/10 bg-[#0A0A0A] px-5 py-4 transition-colors hover:border-gold ${TILT[index % 4]}`}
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
