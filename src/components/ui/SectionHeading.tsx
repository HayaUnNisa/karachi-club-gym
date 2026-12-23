import { motion } from 'framer-motion'
import { fadeUp, inView, lineReveal } from '../../lib/motion'

type Props = {
  eyebrow: string
  lines: [string, string]
  tone?: 'dark' | 'light'
  align?: 'left' | 'center'
  inline?: boolean
  size?: 'md' | 'lg'
  children?: React.ReactNode
}

const flickerOn = {
  hidden: { opacity: 0.12 },
  show: { opacity: [0.12, 1, 0.25, 1, 0.55, 1], transition: { delay: 0.35, duration: 0.9, times: [0, 0.2, 0.3, 0.5, 0.62, 1] } },
}

/** Eyebrow + two-tone headline; the second line switches on like a neon sign. */
export default function SectionHeading({ eyebrow, lines, tone = 'dark', align = 'left', inline, size = 'md', children }: Props) {
  const base = tone === 'dark' ? 'text-white' : 'text-ink'
  const glow = tone === 'dark' ? 'neon' : 'text-brand'
  const sizes = size === 'lg' ? 'text-[2.5rem] sm:text-[3.2rem] lg:text-[3.1rem] xl:text-[3.4rem]' : 'text-[1.95rem] sm:text-[2.3rem] lg:text-[2.35rem]'
  return (
    <motion.div {...inView} className={align === 'center' ? 'text-center' : ''}>
      <motion.p variants={fadeUp} className={`eyebrow ${tone === 'dark' ? 'text-white/70' : 'text-ink/60'}`}>
        {eyebrow}
      </motion.p>
      <h2 className={`display mt-4 ${sizes} ${base}`}>
        {inline ? (
          <span className="block overflow-hidden pb-1">
            <motion.span variants={lineReveal} className="inline-block">
              {lines[0]} <motion.span variants={flickerOn} className={`inline-block ${glow}`}>{lines[1]}</motion.span>
            </motion.span>
          </span>
        ) : (
          lines.map((l, i) => (
            <span key={l} className="block overflow-hidden px-2 -mx-2 pb-1">
              <motion.span variants={lineReveal} custom={i} className="inline-block">
                {i === 1 ? <motion.span variants={flickerOn} className={`inline-block ${glow}`}>{l}</motion.span> : l}
              </motion.span>
            </span>
          ))
        )}
      </h2>
      {children && (
        <motion.div variants={fadeUp} custom={3} className={`mt-5 max-w-md text-[15px] leading-relaxed ${tone === 'dark' ? 'text-white/70' : 'text-ink/65'} ${align === 'center' ? 'mx-auto' : ''}`}>
          {children}
        </motion.div>
      )}
    </motion.div>
  )
}
