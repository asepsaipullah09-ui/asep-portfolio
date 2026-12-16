import Chapter from '../components/Chapter.jsx'
import { ChannelIcon } from '../components/Icons.jsx'
import MagneticLink from '../components/MagneticLink.jsx'
import PullMeIn from '../components/PullMeIn.jsx'
import { EMAIL, GITHUB, LINKEDIN, USER } from '../data/portfolio.js'

export default function Ask() {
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
          {channels.map(([text, href]) => (
            <MagneticLink key={text} href={href} target={text === 'Email' ? undefined : '_blank'} rel="noreferrer" className="soft-glow flex items-center gap-3 rounded-full bg-ink px-8 py-4 font-bold text-white transition-colors hover:bg-crimson">
              <ChannelIcon name={text} />
              {text}
            </MagneticLink>
          ))}
        </div>
        <div className="mt-24 grid gap-6 border-t border-ink/20 pt-10 md:grid-cols-[1fr_2fr]">
          <h3 className="font-display text-4xl uppercase">Prefer it plain</h3>
          <dl>
            {channels.map(([text, href, detail]) => (
              <div key={text} className="grid grid-cols-[7.5rem_1fr] border-b border-ink/20 py-3 sm:grid-cols-[8.5rem_1fr]">
                <dt className="flex items-center gap-2 font-mono text-xs uppercase tracking-[.25em] text-ink/60">
                  <ChannelIcon name={text} />
                  {text}
                </dt>
                <dd><a href={href} className="break-all hover:text-crimson">{detail}</a></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
