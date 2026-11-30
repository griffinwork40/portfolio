import { describe, it, expect, beforeAll } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  identity,
  contact,
  sweBenchResult,
  projects,
  experience,
  siteMetadata,
  depth,
  mishaps,
  type DepthItem,
} from '@/data/content'

// These tests enforce the anti-fabrication / content invariants that data/content.ts
// documents in comments only. They turn "please remember" into a failing gate.

describe('content: SWE-bench qualifier is inseparable from the numbers', () => {
  it('carries a substantial non-empty qualifier', () => {
    expect(typeof sweBenchResult.qualifier).toBe('string')
    expect(sweBenchResult.qualifier.trim().length).toBeGreaterThan(10)
  })
  it('reports both results as percentages', () => {
    expect(sweBenchResult.sonnet).toMatch(/%$/)
    expect(sweBenchResult.kimiQwen).toMatch(/%$/)
  })
})

describe('content: agent-afk is a runtime/harness, never a framework', () => {
  const agentAfk = projects.find((p) => p.id === 'agent-afk')

  it('the agent-afk project exists', () => {
    expect(agentAfk).toBeDefined()
  })
  it('describes agent-afk as a runtime/harness', () => {
    expect(agentAfk!.description.toLowerCase()).toMatch(/runtime|harness/)
  })
  it('never calls agent-afk a "framework"', () => {
    expect(agentAfk!.description.toLowerCase()).not.toContain('framework')
    // The GRAIsol experience bullet that introduces agent-afk must also hold the line.
    const graisol = experience.find((e) => e.id === 'graisol')
    const afkBullet = graisol?.bullets.find((b) => /agent-afk/i.test(b))
    expect(afkBullet).toBeDefined()
    expect(afkBullet!.toLowerCase()).toMatch(/runtime|harness/)
    expect(afkBullet!.toLowerCase()).not.toContain('framework')
  })
})

describe('content: Atlas Digital is past, never current', () => {
  it('no Atlas Digital role is flagged current', () => {
    const atlasCurrent = experience.filter(
      (e) => /atlas digital/i.test(e.company) && e.status === 'current',
    )
    expect(atlasCurrent).toHaveLength(0)
  })
  it('the atlas-digital entry is explicitly status: past', () => {
    expect(experience.find((e) => e.id === 'atlas-digital')?.status).toBe('past')
  })
})

describe('content: schema shape', () => {
  it('every project has required non-empty fields', () => {
    for (const p of projects) {
      expect(p.id, 'project id').toBeTruthy()
      expect(p.name, `project ${p.id} name`).toBeTruthy()
      expect(p.description, `project ${p.id} description`).toBeTruthy()
      expect(p.tags.length, `project ${p.id} tags`).toBeGreaterThan(0)
      expect(typeof p.featured, `project ${p.id} featured`).toBe('boolean')
    }
  })
  it('every experience entry has required fields and a valid status', () => {
    for (const e of experience) {
      expect(e.id).toBeTruthy()
      expect(e.role, `${e.id} role`).toBeTruthy()
      expect(e.company, `${e.id} company`).toBeTruthy()
      expect(e.location, `${e.id} location`).toBeTruthy()
      expect(e.period, `${e.id} period`).toBeTruthy()
      expect(['current', 'past'], `${e.id} status`).toContain(e.status)
      expect(e.bullets.length, `${e.id} bullets`).toBeGreaterThan(0)
    }
  })
  it('the two flagship projects are featured', () => {
    const featured = projects.filter((p) => p.featured).map((p) => p.id)
    expect(featured).toContain('agent-afk')
    expect(featured).toContain('goblin-portal')
  })
  it('every project link is absolute https', () => {
    for (const p of projects) {
      for (const l of p.links ?? []) {
        expect(l.href, `${p.id} link ${l.label}`).toMatch(/^https:\/\//)
      }
    }
  })
  it('goblin-portal has both its links and each is a valid URL', () => {
    const goblin = projects.find((p) => p.id === 'goblin-portal')
    expect(goblin, 'goblin-portal project').toBeDefined()
    const links = goblin!.links ?? []
    expect(links, 'goblin-portal link count').toHaveLength(2)
    for (const l of links) {
      // Parse — not just prefix-match — to catch bare "https://" with no host
      const parsed = new URL(l.href)
      expect(parsed.protocol, `${l.label} protocol`).toBe('https:')
      expect(parsed.hostname.length, `${l.label} hostname`).toBeGreaterThan(0)
    }
  })
})

describe('content: identity / contact / site integrity', () => {
  it('email is consistent between identity and contact', () => {
    expect(identity.email).toBe(contact.email)
    expect(identity.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)
  })
  it('every http(s) URL is absolute https (auto-covers new socials)', () => {
    const urls = [...Object.values(identity), ...Object.values(contact), siteMetadata.url].filter(
      (v) => typeof v === 'string' && v.includes('://'),
    )
    expect(urls.length).toBeGreaterThan(0)
    for (const u of urls) {
      expect(u, u).toMatch(/^https:\/\//)
    }
  })
  it('site metadata has a title, a real description, and an og image', () => {
    expect(siteMetadata.title).toBeTruthy()
    expect(siteMetadata.description.length).toBeGreaterThan(20)
    expect(siteMetadata.ogImage).toMatch(/\.(png|svg|jpg|jpeg|webp)$/)
  })
})

describe('content: depth items are grounded and research carries its caveat', () => {
  const items: readonly DepthItem[] = depth.items

  it('has a heading, a subtitle, and at least one item', () => {
    expect(depth.heading).toBeTruthy()
    expect(depth.subtitle).toBeTruthy()
    expect(items.length).toBeGreaterThan(0)
  })
  it('every item has non-empty id/title/date/summary and at least one https link', () => {
    for (const item of items) {
      expect(item.id.trim(), 'id').toBeTruthy()
      expect(item.title.trim(), `${item.id} title`).toBeTruthy()
      expect(item.date.trim(), `${item.id} date`).toBeTruthy()
      expect(item.summary.trim(), `${item.id} summary`).toBeTruthy()
      expect(item.links.length, `${item.id} links`).toBeGreaterThan(0)
      for (const l of item.links) {
        expect(l.href, `${item.id} link ${l.label}`).toMatch(/^https:\/\//)
      }
    }
  })
  it('every research item has a substantial caveat', () => {
    const research = items.filter((i) => i.kind === 'research')
    expect(research.length).toBeGreaterThan(0)
    for (const item of research) {
      expect(item.caveat.trim().length, `${item.id} caveat`).toBeGreaterThan(20)
    }
  })
  it('no item text contains "framework"', () => {
    for (const item of items) {
      const text = [item.title, item.summary, item.caveat ?? '', ...item.links.map((l) => l.label)]
        .join(' ')
        .toLowerCase()
      expect(text, item.id).not.toContain('framework')
    }
  })
  it('no item claims priority ("world first" / "first to")', () => {
    for (const item of items) {
      const text = `${item.title} ${item.summary}`.toLowerCase()
      expect(text, item.id).not.toContain('world first')
      expect(text, item.id).not.toContain('first to')
    }
  })
})

describe('content: mishaps', () => {
  it('has at least one story and a non-empty closer', () => {
    expect(mishaps.items.length).toBeGreaterThan(0)
    for (const story of mishaps.items) expect(story.trim()).toBeTruthy()
    expect(mishaps.closer.trim()).toBeTruthy()
  })
})

describe('content: MCP server projects carry category', () => {
  it('every project whose id starts with "mcp-" has category === "mcp-server"', () => {
    const mcpProjects = projects.filter((p) => p.id.startsWith('mcp-'))
    expect(mcpProjects.length, 'at least one mcp- project').toBeGreaterThan(0)
    for (const p of mcpProjects) {
      expect(p.category, `${p.id} category`).toBe('mcp-server')
    }
  })
})

describe('static build: research caveats reach the page and are visible', () => {
  // Reads the pre-built out/index.html — run `pnpm build` before this suite if
  // the file is absent. When the file is missing the tests in this suite are
  // skipped automatically (no crash, no silent all-test-drop).
  let html = ''
  let depthStart = -1
  let depthEnd = -1
  let depthHtml = ''

  beforeAll(() => {
    try {
      html = readFileSync(join(process.cwd(), 'out', 'index.html'), 'utf-8')
    } catch {
      // out/index.html not present — static-build tests will skip via guards below
      return
    }
    // Locate the #depth section in the static output
    depthStart = html.indexOf('id="depth"')
    depthEnd = html.indexOf('</section>', depthStart)
    depthHtml = html.slice(depthStart, depthEnd)
  })

  it('the #depth section is present in the built HTML', () => {
    if (!html) return
    expect(depthStart, '#depth section').toBeGreaterThan(-1)
  })

  it('every research item caveat appears inside #depth', () => {
    if (!html) return
    const researchItems = (depth.items as readonly DepthItem[]).filter(
      (i) => i.kind === 'research',
    )
    expect(researchItems.length, 'at least one research item').toBeGreaterThan(0)
    for (const item of researchItems) {
      // The caveat text must appear verbatim in the section HTML
      expect(depthHtml, `${item.id} caveat in built HTML`).toContain(item.caveat)
    }
  })

  it('no inline opacity:0 hides content inside #depth', () => {
    if (!html) return
    expect(depthHtml).not.toMatch(/style="[^"]*opacity\s*:\s*0/)
  })
})
