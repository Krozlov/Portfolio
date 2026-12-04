export const NAME = 'Stefan Luciano Kencana'

export const skills = [
  { name: 'Backend Systems', tag: 'Node.js, Go, REST/gRPC APIs', pct: 92 },
  { name: 'Databases & Data Modeling', tag: 'PostgreSQL, Redis, query tuning', pct: 85 },
  { name: 'System Design', tag: 'caching, queues, scaling patterns', pct: 80 },
  { name: 'DevOps & Infra', tag: 'Docker, CI/CD, AWS basics', pct: 78 },
  { name: 'Testing & Reliability', tag: 'unit/integration tests, observability', pct: 75 },
  { name: 'Frontend', tag: 'React, TypeScript, just enough CSS', pct: 70 },
]

export const experience = [
  {
    hash: '#a1f9c3d',
    date: '2025, present',
    branch: 'main',
    role: 'Backend Engineer Intern',
    org: 'Company Name, Remote',
    bullets: [
      "Rebuilt a REST API's pagination and caching layer, cutting median response time by 40%.",
      'Wrote integration tests that caught three production bound bugs before release.',
      'Set up a CI pipeline so every pull request gets linted, tested, and previewed automatically.',
    ],
  },
  {
    hash: '#7b2e881',
    date: '2024',
    branch: 'feature/campus',
    role: 'Teaching Assistant, Web & Application Development',
    org: 'Binus University',
    bullets: [
      'Guided 40+ students through full stack labs covering Next.js, PostgreSQL, and Docker.',
      'Wrote grading rubrics and debugging guides that cut office hour repeat questions in half.',
    ],
  },
  {
    hash: '#3d90aa1',
    date: '2023',
    branch: 'side-project',
    role: 'Freelance Web Developer',
    org: 'Self employed',
    bullets: [
      'Shipped five small business websites end to end, from database schema to deployment.',
      'Learned, the hard way, why staging environments exist.',
    ],
  },
]

export type ProjectStatus = 'production' | 'active'

export type PortfolioProject = {
  name: string
  displayName: string
  status: ProjectStatus
  hook: string
  desc: string
  tags: string[]
  links: { label: string; href: string }[]
  accent: string
  stationZ: number
}

export const projects: PortfolioProject[] = [
  {
    name: 'cholerawatch',
    displayName: 'CholeraWatch',
    status: 'active',
    hook: 'Satellite floods + health data → outbreak risk you can explain to policymakers.',
    desc:
      'ML forecasting of flood-driven cholera risk in Bangladesh, combining satellite climate data with health surveillance. Explainable models plus a RAG-grounded Qwen assistant for decision support.',
    tags: ['Python', 'FastAPI', 'ML', 'RAG', 'Ollama'],
    links: [{ label: 'source', href: 'https://github.com/Krozlov/CholeraWatch' }],
    accent: '#6fb3f2',
    stationZ: 0,
  },
  {
    name: 'prostruct',
    displayName: 'ProStruct',
    status: 'active',
    hook: 'Distributed protein jobs — Transformer model, Redis queue, live worker dashboard.',
    desc:
      'Distributed pipeline for protein binding-site prediction and variant effect scoring — custom Transformer, Redis task queue with DLQ, multi-process workers, and a live WebSocket dashboard.',
    tags: ['Python', 'PyTorch', 'Redis', 'WebSockets'],
    links: [{ label: 'source', href: 'https://github.com/Krozlov/ProStruct' }],
    accent: '#5fd39b',
    stationZ: -12,
  },
  {
    name: 'restcomm',
    displayName: 'RestComm',
    status: 'production',
    hook: 'Seniors trade skills locally — listings, discovery, WhatsApp handoff.',
    desc:
      'Community marketplace where seniors share skills and services — photo listings, simple discovery, and direct WhatsApp contact so connections stay human and dignified.',
    tags: ['Next.js', 'Prisma', 'TypeScript', 'PostgreSQL'],
    links: [{ label: 'source', href: 'https://github.com/Krozlov/RestComm' }],
    accent: '#f5b955',
    stationZ: -24,
  },
  {
    name: 'mandaphone',
    displayName: 'Mandaphone',
    status: 'production',
    hook: '5k+ HSK words in staged flashcards — web, desktop, and mobile builds.',
    desc:
      'HSK 2.0 Mandarin vocabulary trainer — 5,000+ words in staged flashcards, easy/hard modes across Hanzi, Pinyin, and meaning, with Electron and mobile builds.',
    tags: ['React', 'TypeScript', 'Capacitor', 'Electron'],
    links: [{ label: 'source', href: 'https://github.com/Krozlov/Mandaphone' }],
    accent: '#8b7cf6',
    stationZ: -36,
  },
  {
    name: 'mochimates',
    displayName: 'MochiMates',
    status: 'active',
    hook: 'Godot desktop companions — presence states, not another chat window.',
    desc:
      'Transparent desktop buddies on Windows — Godot 4 habitat, presence-driven states, sprite animation, and platform badges so friends feel close without another chat app.',
    tags: ['Godot 4', 'GDScript', 'Desktop', 'Presence'],
    links: [{ label: 'source', href: 'https://github.com/Krozlov/MochiMates' }],
    accent: '#f1706f',
    stationZ: -48,
  },
]

export const navTabs = [
  { id: 'hero', label: 'whoami.sh' },
  { id: 'runthrough', label: 'walkthrough.scene' },
  { id: 'about', label: 'about.tsx' },
  { id: 'skills', label: 'skills.json' },
  { id: 'experience', label: 'experience.log' },
  { id: 'projects', label: 'projects/' },
  { id: 'contact', label: 'contact.sh' },
]
