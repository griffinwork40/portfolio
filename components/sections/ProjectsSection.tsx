'use client'
import { motion, useReducedMotion } from 'framer-motion'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import MetricBadge from '@/components/ui/MetricBadge'
import SectionHeading from '@/components/ui/SectionHeading'
import { projects, sweBenchResult, getProjectById, type Project } from '@/data/content'
import { cn, staggerContainer, fadeUp } from '@/lib/utils'

export default function ProjectsSection() {
  const prefersReduced = useReducedMotion()
  const headliners = new Set(['agent-afk', 'goblin-portal'])
  const featuredOther = projects.filter((p) => p.featured && !headliners.has(p.id))
  const mcpServers = projects.filter((p) => p.category === 'mcp-server')
  const other = projects.filter((p) => !p.featured && p.category !== 'mcp-server')

  const agentAfk = getProjectById('agent-afk')
  const goblinPortal = getProjectById('goblin-portal')

  return (
    <section id="projects" className="section-padding px-4" aria-labelledby="projects-heading">
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="projects-heading" index="02" subtitle="Open-source tools, production platforms, and the agent infrastructure behind them.">
          Things I&apos;ve built
        </SectionHeading>

        {/* Featured — bento headliners */}
        <motion.div
          className="grid lg:grid-cols-[3fr_2fr] gap-6 mb-10 items-stretch"
          variants={staggerContainer}
          initial={prefersReduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* agent-afk — MetricBadge enforces SWE-bench qualifier */}
          <motion.div variants={prefersReduced ? {} : fadeUp} className="h-full relative">
            <span aria-hidden="true" className="absolute -top-8 right-6 z-10 -rotate-3 font-display text-xl text-accent">flagship ✦</span>
            <Card className="glass-featured h-full flex flex-col gap-4 tilt-a">
              <div className="flex items-start justify-between">
                {/* D6: headliner title in Caveat display */}
                <h3 className="font-display text-3xl font-bold leading-none text-foreground">agent-afk</h3>
                <a href="https://agentafk.com" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 min-w-11 items-center justify-center -mr-2 -mt-2 text-xs text-accent hover:underline">
                  agentafk.com ↗<span className="sr-only"> (opens in new tab)</span>
                </a>
              </div>
              {/* CANONICAL description — never "framework" */}
              <p className="text-muted text-sm">{agentAfk.description}</p>
              {agentAfk.highlights && agentAfk.highlights.length > 0 && (
                <p className="text-xs leading-snug text-muted">
                  <span className="font-display text-base text-accent">recently shipped:</span>{' '}
                  {agentAfk.highlights.join(' · ')}
                </p>
              )}
              <div className="grid grid-cols-2 gap-3">
                {agentAfk.metrics!.map((m) => (
                  <div key={m.label} className="glass rounded-lg p-3">
                    <p className="text-xs text-muted uppercase tracking-wider">{m.label}</p>
                    <p className="text-lg font-bold text-foreground">{m.value}</p>
                  </div>
                ))}
              </div>
              {/* SWE-bench — MetricBadge always renders qualifier alongside value */}
              <div className="glass rounded-lg p-3">
                <MetricBadge
                  label="SWE-bench"
                  value={`${sweBenchResult.sonnet} Sonnet / ${sweBenchResult.kimiQwen} Kimi+Qwen`}
                  qualifier={sweBenchResult.qualifier}
                />
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {agentAfk.tags.map((t) => (
                  <Badge key={t} variant="accent">{t}</Badge>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Goblin Portal — second headliner */}
          <motion.div variants={prefersReduced ? {} : fadeUp} className="h-full">
            <Card className="h-full flex flex-col gap-4 tilt-b">
              {/* D6: headliner title in Caveat display */}
              <h3 className="font-display text-3xl font-bold leading-none text-foreground">{goblinPortal.name}</h3>
              <ProjectLinks project={goblinPortal} className="-mt-2" />
              <p className="text-muted text-sm leading-relaxed">{goblinPortal.description}</p>
              {goblinPortal.metrics && goblinPortal.metrics.length > 0 && (
                // 3-col compact row on mobile and desktop; values are short counts
                <div className="grid grid-cols-3 gap-3">
                  {goblinPortal.metrics.map((m) => (
                    <div key={m.label} className="glass rounded-lg p-2 sm:p-3">
                      <p className="text-xs text-muted uppercase tracking-wider">{m.label}</p>
                      <p className="whitespace-nowrap text-sm font-bold text-foreground sm:text-lg">{m.value}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex flex-wrap gap-2 mt-auto">
                {goblinPortal.tags.map((t) => (
                  <Badge key={t} variant="mono">{t}</Badge>
                ))}
              </div>
            </Card>
          </motion.div>
        </motion.div>

        {/* D2: Featured secondary — sm:2 col, lg:3 col only when length >= 3, gap-6 */}
        {/* F6: items-start so short cards don't stretch to match a taller sibling,
            avoiding a dead gap above the tags; mt-auto on tags still works per-card */}
        <motion.div
          className={cn(
            'grid gap-6 mb-10 items-start',
            featuredOther.length >= 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2',
          )}
          variants={staggerContainer}
          initial={prefersReduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true }}
        >
          {featuredOther.map((p, i) => (
            <motion.div key={p.id} variants={prefersReduced ? {} : fadeUp}>
              <Card className={cn('h-full flex flex-col gap-3', i % 2 ? 'tilt-b' : 'tilt-a')}>
                <div className="flex items-start justify-between">
                  {/* D6: featuredOther title */}
                  <h3 className="font-display text-2xl font-bold leading-none text-foreground">{p.name}</h3>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 min-w-11 items-center justify-center -mr-2 -mt-2 text-xs text-accent hover:underline">
                      ↗<span className="sr-only"> (opens in new tab)</span>
                    </a>
                  )}
                </div>
                <p className="text-sm text-muted">{p.description}</p>
                {p.links && p.links.length > 0 && <ProjectLinks project={p} />}
                {/* featuredOther keeps boxed chips (D7: only tail cards get marginalia) */}
                {p.metrics && p.metrics.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {p.metrics.map((m) => (
                      <div key={m.label} className="glass rounded-lg px-2 py-1">
                        <span className="text-xs text-muted uppercase">{m.label}</span>{' '}
                        <span className="text-sm font-bold text-foreground">{m.value}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="accent">{t}</Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* D6: Replace bare h3 "7 MCP Servers" with dashed-divider markup */}
        <div className="my-8 flex items-center gap-4" aria-hidden="true">
          <div className="flex-1 border-t-2 border-dashed border-divider" />
          <h3 className="font-display text-xl text-muted -rotate-1">{mcpServers.length} MCP Servers</h3>
          <div className="flex-1 border-t-2 border-dashed border-divider" />
        </div>

        {/* D2: MCP block flex-wrap, centering 2nd row of 3 at lg */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-10"
          variants={staggerContainer}
          initial={prefersReduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true }}
        >
          {mcpServers.map((p, i) => (
            <motion.div
              key={p.id}
              variants={prefersReduced ? {} : fadeUp}
              className="basis-full sm:basis-[calc(50%-0.375rem)] lg:basis-[calc(25%-0.5625rem)]"
            >
              <Card
                hover={false}
                className={cn(
                  'p-4 min-h-[4.75rem] flex flex-col justify-center',
                  ['tilt-a', 'tilt-b', 'tilt-c', 'tilt-d'][i % 4],
                )}
              >
                {/* D6: MCP name in Caveat display */}
                <p className="font-display text-xl leading-tight text-foreground">{p.name}</p>
                {p.metrics?.[0] && (
                  <p className="text-xs text-muted mt-1">{p.metrics[0].label}: {p.metrics[0].value}</p>
                )}
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* "more work" divider */}
        <div className="my-8 flex items-center gap-4" aria-hidden="true">
          <div className="flex-1 border-t-2 border-dashed border-divider" />
          <span className="font-display text-xl text-muted -rotate-1">more work</span>
          <div className="flex-1 border-t-2 border-dashed border-divider" />
        </div>

        {/* D2: tail cards — sm:2 col, lg:3 col only when length >= 3, gap-6; items-start prevents gaps */}
        <motion.div
          className={cn(
            'grid gap-6 items-start',
            other.length >= 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2',
          )}
          variants={staggerContainer}
          initial={prefersReduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true }}
        >
          {other.map((p, i) => (
            <motion.div key={p.id} variants={prefersReduced ? {} : fadeUp}>
              <Card className={cn('h-full flex flex-col gap-3', i % 2 ? 'tilt-b' : 'tilt-a')}>
                <div className="flex items-start justify-between">
                  {/* D6: tail title */}
                  <h3 className="font-display text-2xl font-bold leading-none text-foreground">{p.name}</h3>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 min-w-11 items-center justify-center -mr-2 -mt-2 text-xs text-accent hover:underline">
                      ↗<span className="sr-only"> (opens in new tab)</span>
                    </a>
                  )}
                </div>
                <p className="text-sm text-muted">{p.description}</p>
                {/* D7: tail cards — footer row: tags left, marginalia metrics right; all metrics rendered */}
                <div className="mt-auto flex items-end justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.slice(0, 3).map((t) => (
                      <Badge key={t} variant="muted">{t}</Badge>
                    ))}
                  </div>
                  {p.metrics && p.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-x-3 gap-y-1 justify-end shrink-0">
                      {p.metrics.map((m) => (
                        <span
                          key={m.label}
                          className="-rotate-3 font-display text-lg leading-none text-accent-secondary"
                        >
                          {m.value} {m.label.toLowerCase()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Extra project links (e.g. site + source). Each opens in a new tab with the
// sr-only suffix used across the site.
function ProjectLinks({ project, className }: { project: Project; className?: string }) {
  if (!project.links || project.links.length === 0) return null
  return (
    <ul className={cn('flex flex-wrap gap-x-4', className)}>
      {project.links.map((l) => (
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
  )
}
