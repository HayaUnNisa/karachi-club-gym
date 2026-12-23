import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const io = [0.76, 0, 0.24, 1] as const

/**
 * "Lights out, neon on": leaving a page, the lights go out and a blue neon tube
 * flickers on across the middle of the screen. The next page opens out from that tube,
 * the two dark halves parting like the room lighting up.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.5, delay: 0.55 } }}
        exit={{ opacity: 1, transition: { duration: 0.95 } }}
      >
        {children}
      </motion.div>

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
        {/* lights out (leaving) */}
        <motion.div
          className="absolute inset-0 bg-ink"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 1, transition: { duration: 0.35, ease: 'easeIn' } }}
        />
        {/* the two halves of the dark room that part on arrival */}
        <motion.div
          className="absolute inset-x-0 top-0 h-1/2 bg-ink"
          initial={{ y: '0%' }}
          animate={{ y: '-101%', transition: { duration: 0.75, ease: io, delay: 0.45 } }}
          exit={{ y: '-101%' }}
        />
        <motion.div
          className="absolute inset-x-0 bottom-0 h-1/2 bg-ink"
          initial={{ y: '0%' }}
          animate={{ y: '101%', transition: { duration: 0.75, ease: io, delay: 0.45 } }}
          exit={{ y: '101%' }}
        />
        {/* the neon tube */}
        <motion.div
          className="neon-line absolute inset-x-0 top-[calc(50%-1.5px)] !h-[3px]"
          initial={{ opacity: 1, scaleX: 1 }}
          animate={{ opacity: [1, 0.3, 1, 0], scaleX: 1, transition: { duration: 0.9, times: [0, 0.2, 0.35, 1] } }}
          exit={{
            scaleX: [0, 1, 1, 1, 1, 1],
            opacity: [0, 1, 0.15, 1, 0.4, 1],
            transition: { duration: 0.6, delay: 0.3, times: [0, 0.3, 0.45, 0.6, 0.75, 1] },
          }}
        />
      </div>
    </>
  )
}
