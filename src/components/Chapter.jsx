export default function Chapter({ n, label, aside, accent = 'text-gold', muted = 'text-white/50' }) {
  return (
    <div className="mb-10 flex flex-col items-start justify-between gap-3 sm:mb-14 sm:flex-row sm:items-baseline sm:gap-4">
      <p className={`font-mono text-xs uppercase tracking-[.3em] ${muted}`}>
        <b className={`font-display text-2xl font-normal tracking-normal ${accent}`}>CH. {n}</b>
        <span className="ml-3">{label}</span>
      </p>
      <p className={`font-serif text-xl italic ${muted}`}>{aside}</p>
    </div>
  )
}
