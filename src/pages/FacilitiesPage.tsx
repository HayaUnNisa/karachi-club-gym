import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import PageHero from '../components/layout/PageHero'
import Icon from '../components/ui/Icon'
import RevealImage from '../components/ui/RevealImage'
import SectionHeading from '../components/ui/SectionHeading'
import { images } from '../data/images'
import { contact, facilities } from '../data/site'
import { ease } from '../lib/motion'

const todayKey = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date().getDay()]
const [weekdays, sunday] = contact.hours
const week = [
  ...['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((label) => ({ key: label.slice(0, 3), label, time: weekdays.time })),
  { key: 'Sun', label: 'Sunday', time: sunday.time },
]

export default function FacilitiesPage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 900)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      <PageHero crumb="Facilities" eyebrow="Our facilities" lines={['Everything you need', 'in one place']} image={images.facilityFunctional}
        text="Train in a modern, spacious environment designed for all fitness levels, from heavy lifting to conditioning." />

      <section className="bg-ink py-20 lg:py-28">
        <div className="container-site space-y-20 lg:space-y-28">
          {facilities.map((f, i) => (
            <article id={f.slug} key={f.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={i % 2 ? 'lg:order-2' : ''}>
                <RevealImage src={f.image} alt={f.title} from={i % 2 ? 'right' : 'left'} className="aspect-[4/3]" />
              </div>
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.9, ease, delay: 0.15 }}>
                <span className="grid h-14 w-14 place-items-center rounded-xl bg-brand/15 text-brand"><Icon name={f.icon} className="h-7 w-7" /></span>
                <h2 className="display mt-6 text-4xl sm:text-5xl">{f.title}</h2>
                <p className="mt-2 text-sm font-semibold text-brand-soft">{f.short}</p>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/70">{f.long}</p>
              </motion.div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-mist py-20 text-ink lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:items-center">
          <SectionHeading tone="light" eyebrow="Opening hours" lines={['When to', 'train']}>
            Open every day of the week. Late nights Monday to Saturday, and evenings on Sunday.
          </SectionHeading>
          <ul className="divide-y divide-ink/10 overflow-hidden rounded-xl border border-ink/10 bg-white">
            {week.map((d) => {
              const today = d.key === todayKey
              return (
                <motion.li
                  key={d.key}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, ease }}
                  className={`flex items-center justify-between gap-4 px-6 py-4 ${today ? 'bg-brand/[0.08]' : ''}`}
                >
                  <span className="flex items-center gap-3 text-base font-bold">
                    {d.label}
                    {today && <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Today</span>}
                  </span>
                  <span className="flex items-center gap-2 text-sm font-semibold text-ink/70"><Clock className="h-4 w-4 text-brand" />{d.time}</span>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
