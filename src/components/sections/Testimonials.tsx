import { motion } from 'framer-motion'
import { ArrowUpRight, Star } from 'lucide-react'
import { contact } from '../../data/site'
import { ease } from '../../lib/motion'
import SectionHeading from '../ui/SectionHeading'

/**
 * Real rating instead of invented testimonials: shows the club's Google score
 * and sends visitors to read the actual reviews on Google Maps.
 */
export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 lg:py-28">
      <div className="pointer-events-none absolute right-[-10%] top-1/2 h-[460px] w-[620px] -translate-y-1/2 rounded-full bg-brand/10 blur-[140px]" />
      <div className="container-site relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
        <SectionHeading eyebrow="What members say" lines={['Rated by', 'real members']}>
          Don’t take our word for it. See what Karachi Club members say about the gym, the trainers and the atmosphere on Google.
        </SectionHeading>

        <motion.a
          href={contact.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease }}
          className="marble group relative block overflow-hidden rounded-2xl border border-white/10 p-8 transition-all duration-500 hover:border-brand/60 hover:shadow-[0_0_40px_-8px_rgba(47,107,255,.7)] sm:p-10"
        >
          <span className="led-v absolute bottom-8 left-0 top-8 opacity-70" />
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">Google rating</p>
          <div className="mt-4 flex items-end gap-4">
            <span className="display neon text-[5.5rem] leading-none">{contact.googleRating.toFixed(1)}</span>
            <span className="mb-3 flex gap-1" aria-label={`${contact.googleRating} out of 5 stars`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-6 w-6 fill-led text-led [filter:drop-shadow(0_0_6px_rgba(255,201,74,.7))]" />
              ))}
            </span>
          </div>
          <p className="mt-3 text-sm text-white/70">Karachi Club GYM · Nazimabad, Karachi</p>
          <span className="btn btn-primary mt-8 w-full sm:w-auto">
            Read our Google reviews <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </motion.a>
      </div>
    </section>
  )
}
