import { Link } from 'react-router-dom'

/**
 * Karachi Club mark, redrawn from the club's signage: blue "K" chevrons and a white "C"
 * held between two dumbbells. Swap for the official SVG when the client sends it.
 */
export function LogoMark({ className = 'h-7 w-auto', glow = true }: { className?: string; glow?: boolean }) {
  return (
    <svg viewBox="0 0 132 52" className={className} aria-hidden="true" style={glow ? { filter: 'drop-shadow(0 0 6px rgba(47,107,255,.65))' } : undefined}>
      {/* left dumbbell */}
      <g fill="#fff">
        <rect x="2" y="17" width="5" height="18" rx="1.5" />
        <rect x="9" y="12" width="6" height="28" rx="1.5" />
        <rect x="17" y="8" width="6" height="36" rx="1.5" />
        <rect x="23" y="23" width="10" height="6" />
      </g>
      {/* blue K chevrons */}
      <g fill="#2F6BFF">
        <polygon points="52,4 64,4 47,26 64,48 52,48 35,26" />
        <polygon points="68,10 77,10 63,26 77,42 68,42 54,26" fill="#6F9BFF" />
      </g>
      {/* white C with the notch */}
      <path d="M99 8 H87 Q76 8 76 19 V33 Q76 44 87 44 H99 V36 H88 Q85 36 85 33 V19 Q85 16 88 16 H92 L99 8 Z" fill="#fff" />
      {/* right dumbbell */}
      <g fill="#fff">
        <rect x="99" y="23" width="10" height="6" />
        <rect x="109" y="8" width="6" height="36" rx="1.5" />
        <rect x="117" y="12" width="6" height="28" rx="1.5" />
        <rect x="125" y="17" width="5" height="18" rx="1.5" />
      </g>
    </svg>
  )
}

export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="group inline-flex items-center gap-2.5" aria-label="Karachi Club GYM home">
      <LogoMark className="h-8 w-auto transition-transform duration-500 group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[22px] font-extrabold uppercase italic tracking-wide text-brand-soft [text-shadow:0_0_12px_rgba(47,107,255,.7)]">
          Karachi Club
        </span>
        <span className="mt-0.5 font-display text-[11px] font-bold italic tracking-[0.08em] text-white/80">My City My Gym</span>
      </span>
    </Link>
  )
}
