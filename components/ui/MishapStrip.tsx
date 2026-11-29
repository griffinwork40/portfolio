'use client'
import { motion, useReducedMotion } from 'framer-motion'
import { mishaps } from '@/data/content'
import { cn, fadeUp, instantVisible } from '@/lib/utils'

// "the agents are not perfect": sits at the compress transition next to the
// oops polaroid, but never depends on it (the polaroid is desktop-only).
export default function MishapStrip({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.aside
      aria-labelledby="mishaps-heading"
      className={cn('glass tilt-c p-5 sm:p-6', className)}
      variants={prefersReduced ? instantVisible : fadeUp}
      initial={prefersReduced ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
    >
      <h2 id="mishaps-heading" className="font-display text-3xl font-bold leading-none text-foreground">
        {mishaps.heading}
      </h2>
      <ul className="mt-4 space-y-3">
        {mishaps.items.map((story) => (
          <li key={story} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
            {/* hand-drawn bullet dot, as in the Now list */}
            <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent-secondary" />
            <span>{story}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 font-display text-2xl text-foreground">
        <span className="marker">{mishaps.closer}</span>
      </p>
    </motion.aside>
  )
}
