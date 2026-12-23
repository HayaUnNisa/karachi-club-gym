import { Heart } from 'lucide-react'
import { LogoMark } from './Logo'

/** A wall of neon signs from the club: slogans glowing in blue with the odd pink and warm LED one. */
const signs: { text: string; tone: 'blue' | 'white' | 'pink' }[] = [
  { text: 'No Pain No Gain', tone: 'blue' },
  { text: 'I ♥ Karachi', tone: 'white' },
  { text: 'My City My Gym', tone: 'blue' },
  { text: 'Transformation Experts', tone: 'white' },
  { text: 'Welcome to Karachi Club', tone: 'pink' },
]

function Sign({ text, tone }: (typeof signs)[number]) {
  const cls = tone === 'pink' ? 'neon-pink' : tone === 'white' ? 'neon-white' : 'neon'
  const [a, b] = text.split('♥')
  return (
    <span className={`display text-3xl sm:text-4xl ${cls}`}>
      {b !== undefined ? (
        <>
          {a}
          <Heart className="mx-1 inline h-7 w-7 -translate-y-0.5 fill-brand text-brand [filter:drop-shadow(0_0_8px_rgba(47,107,255,.9))]" />
          {b}
        </>
      ) : (
        text
      )}
    </span>
  )
}

export default function Marquee() {
  const row = [...signs, ...signs]
  return (
    <div className="relative overflow-hidden bg-ink py-7" aria-hidden="true">
      <div className="neon-line absolute inset-x-0 top-0 opacity-80" />
      <div className="led-h absolute inset-x-[10%] bottom-0 opacity-70" />
      <div className="flex w-max animate-marquee items-center gap-12 whitespace-nowrap">
        {[...row, ...row].map((s, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className={i % 3 === 1 ? 'animate-flicker' : ''}><Sign {...s} /></span>
            <LogoMark className="h-6 w-auto opacity-80" />
          </span>
        ))}
      </div>
    </div>
  )
}
