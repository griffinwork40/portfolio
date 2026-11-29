// data/content.ts — SINGLE SOURCE OF TRUTH
// Facts re-verified 2026-11-28 by direct measurement (GitHub API, npm registry, source trees).
// Every number below carries a comment saying what it counts. NEVER edit a metric without re-measuring it.
// Voice lines come from Griffin's own published bios and posts (Threads, LinkedIn), not invented.

// --- Named contracts for the plain content objects. `satisfies` verifies shape
// without widening the `as const` literal types the components rely on.
// (projects / experience / sweBenchResult already carry explicit types below.) ---
type Identity = {
  name: string
  title: string
  location: string
  email: string
  phone: string
  github: string
  linkedin: string
  threads: string
  substack: string
  agentAfkUrl: string
  graisolUrl: string
  greeting: string
  hook: string
  tagline: string
  heroStat: string
}

type About = { paragraphs: readonly string[] }

type Skills = {
  languages: readonly string[]
  frameworks: readonly string[]
  aiAndAgents: readonly string[]
  dataAndInfra: readonly string[]
}

type Contact = {
  email: string
  phone: string
  github: string
  linkedin: string
  threads: string
  substack: string
  agentAfk: string
  graisol: string
}

type SiteMetadata = {
  title: string
  description: string
  url: string
  ogImage: string
  twitterHandle?: string
}

export const identity = {
  name: 'Griffin Long',
  title: 'Agentic AI Engineer | Technical Founder',
  location: 'Daytona Beach, FL (Remote-First)',
  email: 'griffinwork40@gmail.com',
  phone: '(978) 806-6657',
  github: 'https://github.com/griffinwork40',
  linkedin: 'https://linkedin.com/in/griffindev',
  threads: 'https://www.threads.com/@griffinlong.dev',
  substack: 'https://griffinlong.substack.com',
  agentAfkUrl: 'https://agentafk.com',
  graisolUrl: 'https://graisol.com',
  greeting: "Hey, I'm",
  // Personal hook: Griffin's LinkedIn headline, verbatim (read 2026-11-28).
  hook: "I use autonomous AI agents to build things I couldn't build alone.",
  // Voice line from his own LinkedIn post, one notch cleaner.
  tagline: "I want to find out how much one curious person with a laptop can actually do. So far, I haven't found the ceiling.",
  // Hero proof line. A closed date window, so it stays true even if nobody refreshes it.
  // Counts PRs merged into griffinwork40/agent-afk with a merge date of 2026-08-20..2026-11-28 UTC (2,506)
  // and those whose head branch starts with `afk/` (2,092), the default prefix of the runtime's
  // managed-worktree tool. It counts branches, not authorship. Measured 2026-11-28 via the GitHub pulls API.
  heroStat: '2,092 of 2,506 agent-afk PRs merged Aug 20 to Nov 28 came from agent worktree branches',
} as const satisfies Identity

// About: first-person story. Personal details come only from what Griffin has published about
// himself (line-cook origin, GRAIsol founded Mar 2025, and his Threads bio: "college dropout ...
// self-taught hacker. dad."). The goblin factory paragraph is drawn from his own LinkedIn post.
// NOTE: AboutSection highlights the first sentence, so paragraph 0 must keep its opening words.
// Numbers: 24,382 GitHub contributions 2025-03-01..2026-11-28 (GraphQL contributionsCollection, includes
// private); 1,646 agent-afk versions on npm; 13 public open-source projects on GitHub, 9 also on npm.
export const about = {
  paragraphs: [
    "I didn't take the traditional route into software. College dropout, self-taught, dad. I learned to build with AI while working as a line cook, experimenting with ChatGPT on the side until it turned into something real.",
    "In March 2025 I turned that into GRAIsol. Since then it's grown into roughly 24,000 GitHub contributions across 100+ repos: an open-source agent runtime (agent-afk) with 1,600+ npm releases, a native macOS terminal (Goblin Portal), 13 open-source projects, and fixes merged into other people's.",
    "These days I'm building myself an R&D department. I call it the goblin factory. I want to throw a half-formed idea at a computer and have it go figure out how to make it happen: do the research, get other agents involved, try things, and come back with something I can test. \"That would be sick\" is a perfectly good reason to start building something.",
    "The throughline: I don't out-type teams. I build and direct the agent tooling that lets one person take real shots at things they couldn't build alone, and then I check the work. Same energy I brought to the kitchen: high tempo, reliable under pressure, now pointed at shipping software end to end.",
  ],
} as const satisfies About

// SWE-bench result — qualifier is structurally inseparable from the numbers.
// NEVER render sonnet or kimiQwen without also rendering qualifier.
export type SWEBenchResult = {
  readonly sonnet: string       // "72.2%"
  readonly kimiQwen: string     // "77.8%"
  readonly qualifier: string    // full caveat string — always shown with numbers
}

export const sweBenchResult: SWEBenchResult = {
  sonnet: '72.2%',
  kimiQwen: '77.8%',
  qualifier: '36-instance non-networked subset, own-harness eval, web tools disabled',
} as const

export type ProjectMetric = {
  readonly label: string
  readonly value: string
}

export type ProjectLink = { readonly label: string; readonly href: string }

export type Project = {
  readonly id: string
  readonly name: string
  // description uses exact wording — agent-afk must say "runtime/harness", NOT "framework"
  readonly description: string
  readonly url?: string
  readonly metrics?: readonly ProjectMetric[]
  readonly tags: readonly string[]
  readonly featured: boolean
  readonly links?: readonly ProjectLink[]      // extra links beyond `url` (e.g. site + source)
  readonly highlights?: readonly string[]      // short "recently shipped" items
  readonly category?: 'mcp-server'             // replaces the id.startsWith('mcp-') grouping hack
}

export const projects: readonly Project[] = [
  {
    id: 'agent-afk',
    name: 'agent-afk',
    // CANONICAL: "open-source TypeScript agentic coding-agent runtime/harness" — never "framework"
    description: 'open-source TypeScript agentic coding-agent runtime/harness',
    url: 'https://agentafk.com',
    // Measured 2026-11-28. These move daily, so they are floors, not exact counts.
    //   source LOC: 396,313 lines of non-test .ts/.tsx under src/ on origin/main (tests add ~605K more)
    //   npm versions: 1,646 on the registry
    //   commits: 6,249 on main (GitHub commits API; the local checkout is shallow and undercounts)
    //   merged PRs: 3,381 (GitHub search API, all time)
    metrics: [
      { label: 'source LOC', value: '~396K TS/TSX' },
      { label: 'npm versions', value: '1,600+' },
      { label: 'commits', value: '6,200+' },
      { label: 'merged PRs', value: '3,300+' },
    ],
    // sweBenchResult attached separately — MetricBadge enforces qualifier display
    tags: ['TypeScript', 'Node.js', 'MCP', 'Agentic AI', 'Apache-2.0'],
    featured: true,
    // merged PRs #5168 (2026-11-21), #4315 (2026-11-17), #4285 (2026-11-16)
    highlights: ['Agent Client Protocol v1', 'LSP install + code actions', 'continuable isolated subagent chains'],
  },
  {
    id: 'agent-grai',
    name: 'AgentGRAI',
    description: 'Built a modular Next.js / React AI lead-intelligence and outbound platform with multi-stage enrichment, async queue architecture, a Gmail outbound engine, and an AI SDR layer. Earlier work, no longer the focus.',
    metrics: [
      { label: 'LOC', value: '~369K' },
      { label: 'commits', value: '~1,900' },
      { label: 'timeframe', value: '~5 months' },
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Redis'],
    featured: true,
  },
  {
    id: 'mcp-elevenlabs',
    name: 'ElevenLabs Voice MCP',
    description: 'MCP server for ElevenLabs voice synthesis',
    metrics: [{ label: 'tools', value: '23' }],
    tags: ['MCP', 'TypeScript', 'ElevenLabs'],
    featured: false,
    category: 'mcp-server',
  },
  {
    id: 'mcp-clickup',
    name: 'ClickUp MCP',
    description: 'MCP server for ClickUp task management',
    metrics: [{ label: 'tools', value: '19' }],
    tags: ['MCP', 'TypeScript', 'ClickUp'],
    featured: false,
    category: 'mcp-server',
  },
  {
    id: 'mcp-cursor-agent',
    name: 'Cursor Agent MCP',
    description: 'MCP server for Cursor Agent with SSE on Vercel',
    metrics: [{ label: 'merged PRs', value: '40' }],
    tags: ['MCP', 'TypeScript', 'Vercel', 'SSE'],
    featured: false,
    category: 'mcp-server',
  },
  {
    id: 'mcp-e2b',
    name: 'E2B MCP',
    description: 'MCP server for E2B sandboxed code execution (GitHub-only)',
    tags: ['MCP', 'TypeScript', 'E2B'],
    featured: false,
    category: 'mcp-server',
  },
  {
    id: 'mcp-twilio',
    name: 'Twilio MCP',
    description: 'MCP server for Twilio messaging',
    tags: ['MCP', 'TypeScript', 'Twilio'],
    featured: false,
    category: 'mcp-server',
  },
  {
    id: 'mcp-smartlead',
    name: 'Smartlead MCP',
    description: 'MCP server for Smartlead outbound',
    tags: ['MCP', 'TypeScript', 'Smartlead'],
    featured: false,
    category: 'mcp-server',
  },
  {
    id: 'mcp-gpt-image',
    name: 'GPT Image MCP',
    description: 'MCP server for GPT image generation',
    tags: ['MCP', 'TypeScript', 'OpenAI'],
    featured: false,
    category: 'mcp-server',
  },
  {
    id: 'substack-cli',
    name: 'substack-cli',
    description: 'Full Python CLI wrapping Substack\'s unofficial API with write-safety gates and destructive-op guards',
    url: 'https://github.com/griffinwork40/substack-cli',
    // Measured 2026-11-28 on the default branch: 6,764 non-test Python lines (incl. launcher),
    // 687 `def test_` definitions, 74 Typer leaf commands.
    metrics: [
      { label: 'LOC', value: '~6,760' },
      { label: 'tests', value: '687' },
      { label: 'commands', value: '74' },
    ],
    tags: ['Python', 'Substack API', 'CLI'],
    featured: true,
  },
  {
    id: 'goblin-portal',
    name: 'Goblin Portal',
    // "No AI features" is the repo's own stated design constraint (README). "a fast, quiet window for
    // agents to run in" is Griffin's wording from a LinkedIn post. Features confirmed in source on
    // origin/main 2026-11-28. No language count: the editor maps 23 extension groups onto 8 families,
    // so a single "N languages" figure would be arguable.
    description: 'Native macOS terminal in Swift 6 / AppKit, with no Electron, no Xcode project, and no AI features by design: a fast, quiet window for agents to run in. File-tree sidebar with git status badges, a syntax-highlighted editor, a Source Control panel with side-by-side diffs, split panes, shell integration, a CLI, Metal rendering, and 10 color themes gated by 560 contrast assertions',
    url: 'https://goblinportal.app',
    // Measured 2026-11-28: 205 .swift files under app/Sources/GoblinPortal on origin/main;
    // 44 published GitHub releases (latest v1.27.1); 10 registered palettes.
    metrics: [
      { label: 'source files', value: '205' },
      { label: 'releases', value: '44' },
      { label: 'color themes', value: '10' },
    ],
    tags: ['Swift 6', 'AppKit', 'SwiftTerm', 'Metal'],
    featured: true,
    links: [{ label: 'goblinportal.app', href: 'https://goblinportal.app' }, { label: 'source', href: 'https://github.com/griffinwork40/goblin-portal' }],
  },
  {
    id: 'x-api-cli',
    name: 'x-api-cli',
    description: 'Full TypeScript CLI for the X/Twitter API v2 with OAuth 1.0a, OAuth 2.0, and Bearer auth',
    url: 'https://github.com/griffinwork40/x-api-cli',
    // Measured 2026-11-28: 3,961 non-test TypeScript source lines.
    metrics: [
      { label: 'source LOC', value: '~3,960' },
    ],
    tags: ['TypeScript', 'X API', 'CLI'],
    featured: false,
  },
  {
    id: 'ga-cli',
    name: 'ga-cli',
    description: 'Python CLI for the Google Analytics 4 API covering properties, reports, acquisition, referrers, and trends',
    url: 'https://github.com/griffinwork40/ga-cli',
    // Measured 2026-11-28: 660 Python source lines (launcher script excluded).
    metrics: [
      { label: 'LOC', value: '~660' },
    ],
    tags: ['Python', 'Google Analytics', 'CLI'],
    featured: false,
  },
  {
    id: 'outlook-cli',
    name: 'outlook-cli',
    description: 'TypeScript CLI for Outlook mail over the Microsoft Graph API, published to npm: read, search, send, reply, draft, and organize, with zero runtime dependencies and a dry-run on every mutating command',
    url: 'https://github.com/griffinwork40/outlook-cli',
    // Measured 2026-11-28: 21 registered top-level commands, 44 test files, npm 1.0.1.
    metrics: [
      { label: 'commands', value: '21' },
      { label: 'test files', value: '44' },
    ],
    tags: ['TypeScript', 'Microsoft Graph', 'CLI'],
    featured: false,
  },
  {
    id: 'writ-ts',
    name: 'writ-ts',
    description: 'Independent TypeScript implementation of the Writ protocol for cross-vendor agent delegation (spec v0.1 verifier and executor), written from the specification alone by an AI coding agent under my direction',
    url: 'https://github.com/griffinwork40/writ-ts',
    // Measured 2026-11-28 from the repo: runs the upstream corpus of 213 verifier vectors and 22 executor scenarios.
    metrics: [
      { label: 'verifier vectors', value: '213' },
      { label: 'scenarios', value: '22' },
    ],
    tags: ['TypeScript', 'Agent protocols'],
    featured: false,
  },
  {
    id: 'agent-framework',
    name: 'agent-framework',
    description: 'Claude Code / agent-afk plugin for autonomous task execution through composable skills, subagents, and hooks',
    tags: ['Python', 'Claude Code', 'agent-afk'],
    featured: false,
  },
  {
    id: 'gadscli',
    name: 'gadscli',
    description: 'Async Rust CLI for the Google Ads API, published to npm',
    tags: ['Rust', 'Google Ads', 'npm'],
    featured: false,
  },
  {
    id: 'ab-platform',
    name: 'A/B Experimentation Platform',
    description: '5-service Docker Compose system with chi-squared significance from scratch, SHA-256 user bucketing, and database-level race-condition handling',
    metrics: [{ label: 'services', value: '5' }],
    tags: ['Fastify', 'Next.js', 'PostgreSQL', 'Docker'],
    featured: false,
  },
  {
    id: 'on-device-ai',
    name: 'On-Device AI Tools',
    description: 'Local macOS menu-bar dictation (mlx-whisper) and system-wide inline ghost-text completion (MLX Swift) for Apple Silicon',
    tags: ['Swift', 'MLX', 'Apple Silicon', 'Python'],
    featured: false,
  },
] as const

// Typed lookup for featured projects — throws a descriptive error at build time
// if an id is renamed/removed, instead of the silent `find(...)!` non-null assertion.
export function getProjectById(id: string): Project {
  const project = projects.find((p) => p.id === id)
  if (!project) throw new Error(`content: no project found with id "${id}"`)
  return project
}

export const skills = {
  languages: ['TypeScript', 'JavaScript', 'Python', 'Rust', 'Swift', 'SQL'],
  frameworks: ['Node.js', 'Next.js', 'React', 'Astro', 'Fastify', 'Tailwind CSS', 'AppKit'],
  aiAndAgents: [
    'agent-afk', 'Claude Agent SDK', 'OpenAI API', 'Model Context Protocol (MCP)',
    'Agent Client Protocol (ACP)', 'Language Server Protocol (LSP)',
    'Agentic orchestration', 'Multi-agent systems', 'Prompt engineering',
    'LLM evals', 'Playwright automation', 'Local models (MLX, llama.cpp, Ollama, LM Studio)',
  ],
  dataAndInfra: [
    'PostgreSQL', 'Supabase', 'Firebase', 'Redis', 'Upstash QStash',
    'Docker', 'Vercel', 'Railway', 'Stripe', 'Twilio', 'ElevenLabs',
    'Google APIs', 'Sentry', 'PostHog', 'Self-hosted CI/CD',
  ],
} as const satisfies Skills

export type ExperienceStatus = 'current' | 'past'

export type ExperienceEntry = {
  readonly id: string
  readonly role: string
  readonly company: string
  readonly companyUrl?: string
  readonly location: string
  readonly period: string
  readonly status: ExperienceStatus  // 'past' drives past-tense rendering in Timeline
  readonly bullets: readonly string[]
}

export const experience: readonly ExperienceEntry[] = [
  {
    id: 'capital-mischief',
    // Griffin has no formal title here: he is a contractor doing a wide range of work (his words, 2026-11-28).
    role: 'Contract Engineer',
    company: 'Capital Mischief / R360 / Charlie Garcia',
    location: 'Remote (Daytona Beach)',
    period: 'Jul 2026 – Present',
    status: 'current',
    bullets: [
      // 6,545 non-test Python lines across cm_desk, cm_repurpose, cm_monitor (measured 2026-11-28).
      // "Over 22,000 subscribers" is the publisher's own public wording. No revenue figures here.
      'Built a daily editorial intelligence pipeline (~6,500 LOC Python across 3 packages, excluding tests) for a finance Substack with over 22,000 subscribers: prep, editorial judgment, brief generation, essay drafting, publish verdicts, and post-hoc scorecards.',
      'Designed deterministic anti-fabrication guards that drop any AI-drafted content whose facts, numbers, or named entities are not verbatim in the author\'s published words; human-in-the-loop approval required before anything ships.',
      // Task and channel counts removed: they could not be re-verified from one machine on 2026-11-28.
      'Built and run the automated cron/daemon tasks that deliver daily research briefs, analytics pulses, desk dashboards, and Monday team briefings to the team\'s Telegram channels.',
      'Built a 4-panel HTML desk dashboard (fleet health, workflows, review queue, signal desk) with daily email delivery; packaged all systems as an agent-afk plugin with 100+ test functions.',
    ],
  },
  {
    id: 'graisol',
    role: 'Founder and AI Systems Engineer',
    company: 'GRAIsol',
    companyUrl: 'https://graisol.com',
    location: 'Daytona Beach, FL',
    period: 'Mar 2025 – Present',
    status: 'current',
    bullets: [
      'Built and open-sourced agent-afk (agentafk.com), a TypeScript agentic coding-agent runtime/harness: ~396K source LOC, 6,200+ commits, 1,600+ published npm versions, Apache-2.0.',
      'Built Goblin Portal (goblinportal.app), a native macOS terminal in Swift 6 / AppKit with no AI features by design: 44 releases, Metal rendering, a built-in editor, and a Source Control panel.',
      'Landed fixes upstream in other people\'s projects (mlx-vlm, inferay, the Writ protocol spec) and published AI-assisted, machine-checked math results, including Lean-verified Shannon capacity lower bounds recorded in Terence Tao\'s optimization-problems repository via a merged PR.',
      'Architected AgentGRAI, a modular Next.js / React AI lead-intelligence and outbound platform (~369K LOC, ~1,900 commits in ~5 months): multi-stage enrichment on async QStash queues, a Gmail outbound engine with AI reply classification, and an AI SDR layer with ICP scoring and human-handoff routing.',
      'Published 13 open-source projects on GitHub, 9 of them also on npm: 7 MCP servers (ElevenLabs Voice – 23 tools, ClickUp – 19 tools, Cursor Agent – 40 merged PRs / SSE on Vercel, E2B, Twilio, Smartlead, GPT Image), plus agent-afk, gadscli, substack-cli, x-api-cli, ga-cli, and outlook-cli.',
      'Ran a one-person AI-leveraged studio delivering 30+ client and product builds.',
      'Accumulated ~24,000 GitHub contributions across 100+ repos since Mar 2025.',
    ],
  },
  {
    id: 'atlas-digital',
    role: 'AI Systems Engineer (Contract)',
    company: 'Atlas Digital',
    location: 'Remote',
    period: 'Oct 2025 – Mar 2026',
    status: 'past',  // PAST — use past tense in rendering; never say "current"
    bullets: [
      'Embedded directly with client leadership to design and deploy an end-to-end CRM and agent automation pipeline: lead intake, enrichment, scoring, qualification, and outbound handoff in production.',
      'Built customer-facing agent workflows on Claude Agent SDK and OpenAI with structured fallback/retry logic and production observability; owned architecture end-to-end from design through deployment.',
    ],
  },
  {
    id: 'independent',
    role: 'Independent AI Consultant',
    company: 'Remote',
    location: 'Remote',
    period: '2026',
    status: 'current',
    bullets: [
      'Fuly Kids (fulykids.com): Diagnosed recurring LLM over-spend in FulyScan (AI food-scanning nutrition tool); shipped fix via merged PR adding Supabase/Postgres caching so repeat scans reuse stored results instead of re-invoking Claude.',
      'adside.ai: Delivered prioritized UX and product audit covering onboarding friction, cognitive overload, missing agency-facing tooling, data-freshness gaps, agent latency, and strategic positioning.',
    ],
  },
] as const

// "Now" section — a living snapshot. Update when priorities shift.
// Keep it real and short — this is the pulse check visitors see.
type NowItem = { readonly text: string; readonly link?: string }
type Now = { readonly updated: string; readonly items: readonly NowItem[] }

export const now = {
  updated: 'Nov 2026',
  // Written the way Griffin posts: casual, lowercase. Facts as of 2026-11-28:
  // agent-afk 6.x on npm with a median of 7 publishes per active day over the last 90 days;
  // Goblin Portal latest release v1.27.1.
  items: [
    { text: 'shipping agent-afk v6, usually several npm releases a day', link: 'https://agentafk.com' },
    { text: 'building Goblin Portal (v1.27), the terminal my agents run in', link: 'https://goblinportal.app' },
    { text: 'contracting for Capital Mischief / Charlie Garcia', link: '#experience' },
    { text: 'running the goblin factory: sending agents after things out of my depth, then checking what comes back', link: '#depth' },
    { text: 'based in Daytona Beach, FL. remote-first' },
  ],
} as const satisfies Now

export const contact = {
  email: 'griffinwork40@gmail.com',
  phone: '(978) 806-6657',
  github: 'https://github.com/griffinwork40',
  linkedin: 'https://linkedin.com/in/griffindev',
  threads: 'https://www.threads.com/@griffinlong.dev',
  substack: 'https://griffinlong.substack.com',
  agentAfk: 'https://agentafk.com',
  graisol: 'https://graisol.com',
} as const satisfies Contact

export const siteMetadata = {
  title: 'Griffin Long — Agentic AI Engineer',
  description: "I'm Griffin. I use autonomous AI agents to build things I couldn't build alone: an open-source agent runtime, a native macOS terminal, and fixes merged into other people's projects.",
  url: 'https://griffinlong.dev',
  ogImage: '/og.webp',
  twitterHandle: undefined,
} as const satisfies SiteMetadata

export type DepthLink = { readonly label: string; readonly href: string }
type DepthBase = {
  readonly id: string
  readonly title: string
  readonly date: string
  readonly summary: string
  readonly links: readonly DepthLink[]
}
// Research items MUST carry a caveat, and the section must always render it next to the claim
// (same structural rule as SWEBenchResult.qualifier). Upstream items may carry one.
export type DepthItem =
  | (DepthBase & { readonly kind: 'upstream'; readonly caveat?: string })
  | (DepthBase & { readonly kind: 'research'; readonly caveat: string })

// "Out of my depth": things built with agents that were then reviewed, merged, or machine-checked by
// someone else. Every state below was verified on 2026-11-28 with `gh pr view` (state, mergedAt, mergedBy)
// and the GitHub compare API (release inclusion). Wording is deliberately narrow: "merged" means merged,
// never "endorsed"; research items never claim priority.
export const depth = {
  heading: 'Out of my depth',
  subtitle: "Things I couldn't have built alone, checked by people and proof checkers who could.",
  items: [
    {
      id: 'mlx-vlm',
      kind: 'upstream',
      title: 'GPU decode fixes merged into mlx-vlm',
      date: 'Oct 2026',
      summary: "Two fixes for running models locally on Apple silicon. One stops Qwen3.5's batched decoder from copying its whole attention cache on every generated token when prompts are unevenly padded. The other fixes quantized-math precision mismatches on MLX 0.32.4. Both were reviewed, merged, and shipped in v0.7.9.",
      caveat: "Speedup quoted from the first PR's own benchmark: 100.6 to 146.8 tokens per second (+46%) for two concurrent long-context requests. Not independently reproduced.",
      links: [
        { label: 'PR #2510', href: 'https://github.com/Neywa-Labs/mlx-vlm/pull/2510' },
        { label: 'PR #2527', href: 'https://github.com/Neywa-Labs/mlx-vlm/pull/2527' },
      ],
    },
    {
      id: 'inferay',
      kind: 'upstream',
      title: 'agent-afk as a chat provider in inferay',
      date: 'Nov 2026',
      summary: "inferay, another developer's project, merged my PR adding agent-afk as a selectable chat provider over Agent Client Protocol v1, reusing its existing UI for tool calls, file diffs, and approvals. Shipped in v0.1.125.",
      links: [{ label: 'PR #15', href: 'https://github.com/raymondreaming/inferay/pull/15' }],
    },
    {
      id: 'shannon-capacity',
      kind: 'research',
      title: 'Shannon capacity lower bounds for C13, C15, and C19',
      date: 'Oct 2026',
      summary: 'Lean-verified lower bounds for the Shannon capacity of three odd cycles, each slightly above the previous best I could find cited. Terence Tao merged the PR that records them in his optimization-problems repository.',
      caveat: 'AI-assisted. The improvements are tiny (the largest is about 0.000006) and use existing techniques. Nobody outside has rebuilt the Lean proofs yet, and a merge records a result, it does not endorse it.',
      links: [
        { label: 'proofs', href: 'https://github.com/griffinwork40/shannon-capacity-c15-c19' },
        { label: 'PR #228', href: 'https://github.com/teorth/optimizationproblems/pull/228' },
      ],
    },
    {
      id: 'weighing-matrices',
      kind: 'research',
      title: 'Three symmetric weighing matrices: SW(25,16), SW(27,16), SW(29,16)',
      date: 'Oct 2026',
      summary: "Explicit constructions for the three orders that a 2025 paper (Rosin, arXiv:2505.23881) listed as the remaining open cases for weight 16. Each matrix is published so anyone can check it, and SW(25,16) passes the paper author's own verifier.",
      caveat: 'AI-assisted. Each matrix passes an exact integer check. I make no claim to be first: someone may have constructed these before and I have not found it.',
      links: [{ label: 'results and matrices', href: 'https://agentafk.com/results' }],
    },
    {
      id: 'writ-protocol',
      kind: 'upstream',
      title: 'Spec clarifications merged into the Writ protocol',
      date: 'Oct 2026',
      summary: 'A merged spec PR clarifying what counts toward nesting depth and what a revoke reply reports for calls that were never accepted. Filed alongside writ-ts, an independent TypeScript implementation built from the spec alone.',
      links: [
        { label: 'PR #25', href: 'https://github.com/pete-builds/writ-protocol/pull/25' },
        { label: 'writ-ts', href: 'https://github.com/griffinwork40/writ-ts' },
      ],
    },
  ],
} as const satisfies { heading: string; subtitle: string; items: readonly DepthItem[] }

// "The agents are not perfect": both stories are Griffin's own, from his public posts.
// The 134-agent incident happened 2026-08-09.
export const mishaps = {
  heading: 'the agents are not perfect',
  items: [
    "Back in August one of my agents ran my own CLI with a subcommand that doesn't exist. The CLI treated it as a prompt and quietly started a new agent, which had questions too. Within seconds there were 134 of them. The fix includes a note asking them, nicely, to stop summoning more of themselves.",
    'Twice in one week an agent committed its own commit-message file to my terminal project. Both cleanup commits are titled "chore: remove accidentally committed commit message file", which reads like a sign taped to a breakroom fridge.',
  ],
  closer: 'You still have to check the work.',
} as const
