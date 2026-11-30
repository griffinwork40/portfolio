'use client'
import { motion, useReducedMotion } from 'framer-motion'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import SectionHeading from '@/components/ui/SectionHeading'
import { depth, type DepthItem } from '@/data/content'
import { cn, staggerContainer, fadeUp, instantVisible } from '@/lib/utils'

const KIND_LABEL: Record<DepthItem['kind'], string> = {
  upstream: 'merged upstream',
  research: 'research',
}

const TILTS = ['tilt-a', 'tilt-b', 'tilt-c', 'tilt-d']

// Widened to the DepthItem union so `caveat` is reachable on every item; the
// type still forces research items to carry one.
const items: readonly DepthItem[] = depth.items

export default function DepthSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section id="depth" className="section-padding px-4" aria-labelledby="depth-heading">
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="depth-heading" index="03" subtitle={depth.subtitle}>
          {depth.heading}
        </SectionHeading>

        {/* items-start so a short card doesn't stretch to match a taller sibling */}
        <motion.ul
          className="grid gap-6 md:grid-cols-2 items-start"
          variants={staggerContainer}
          initial={prefersReduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {items.map((item, i) => (
            <motion.li key={item.id} variants={prefersReduced ? instantVisible : fadeUp}>
              <Card className={cn('h-full flex flex-col gap-3', TILTS[i % TILTS.length])}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Badge variant={item.kind === 'research' ? 'muted' : 'accent'}>{KIND_LABEL[item.kind]}</Badge>
                  <span className="-rotate-2 font-display text-lg leading-none text-accent-secondary">{item.date}</span>
                </div>
                <h3 className="font-display text-2xl font-bold leading-tight text-foreground">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.summary}</p>
                {/* The caveat sits directly under the claim, always rendered and
                    visible at every breakpoint (same rule as MetricBadge's qualifier).
                    Research items carry a required caveat — render unconditionally so
                    an empty string cannot silently suppress it. Upstream items carry an
                    optional caveat — keep the truthiness guard. */}
                {item.kind === 'research' ? (
                  <p className="border-l-2 border-dashed border-divider pl-3 text-xs leading-snug text-muted">
                    {item.caveat}
                  </p>
                ) : item.caveat && (
                  <p className="border-l-2 border-dashed border-divider pl-3 text-xs leading-snug text-muted">
                    {item.caveat}
                  </p>
                )}
                <ul className="mt-auto flex flex-wrap gap-x-4">
                  {item.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center text-xs text-accent hover:underline"
                      >
                        {l.label} ↗<span className="sr-only"> (opens in new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
