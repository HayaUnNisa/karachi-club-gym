import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { LogoMark } from '../ui/Logo'

const flick = { opacity: [0, 1, 0.2, 1, 0.5, 1], transition: { duration: 0.9, times: [0, 0.2, 0.3, 0.5, 0.6, 1] } }

/** First load: the club's sign switches on like a real neon tube, then the lights come up. */
export default function Preloader() {
  const [show, setShow] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1700)
    return () => clearTimeout(t)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-ink"
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center">
            <motion.div initial={{ opacity: 0 }} animate={flick}>
              <LogoMark className="h-16 w-auto" />
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ ...flick, transition: { ...flick.transition, delay: 0.35 } }} className="display neon mt-4 text-5xl">
              Karachi Club
            </motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 1 } }} className="display mt-1 text-xl text-white/85">
              My City My Gym
            </motion.p>
            <motion.div className="neon-line mt-6 w-56" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.9, duration: 0.6 }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
