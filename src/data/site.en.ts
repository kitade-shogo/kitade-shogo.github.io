import { site as ja, type Site } from './site';

// 英語版の文言。リンク・論文の書誌情報など言語に依存しないものは site.ts から引き継ぐ。

// 原書がある本、または英語版が出ている本の英題。ここに無い本は日本語の書名のまま表示する
const bookTitles: Record<string, string> = {
  'ドメイン駆動設計をはじめよう': 'Learning Domain-Driven Design',
  'ソフトウェアアーキテクチャの基礎': 'Fundamentals of Software Architecture',
  'システム設計の面接試験': 'System Design Interview',
  'リーダブルコード': 'The Art of Readable Code',
  'UNIX という考え方': 'The UNIX Philosophy',
  'Google のソフトウェアエンジニアリング': 'Software Engineering at Google',
  'SRE サイトリライアビリティエンジニアリング': 'Site Reliability Engineering',
  '入門 OpenTelemetry': 'Learning OpenTelemetry',
  'CODE コードから見たコンピュータのからくり 第 2 版':
    'Code: The Hidden Language of Computer Hardware and Software, 2nd Edition',
  '教養としてのコンピューターサイエンス講義': 'Understanding the Digital World',
  'アンダースタンディング コンピュテーション': 'Understanding Computation',
  '初めての SQL 第 3 版': 'Learning SQL, 3rd Edition',
  'マンガでわかるデータベース': 'The Manga Guide to Databases',
  'メタプログラミング Ruby 第 2 版': 'Metaprogramming Ruby 2',
  'React ハンズオンラーニング 第 2 版': 'Learning React, 2nd Edition',
  'ノンデザイナーズ・デザインブック 第 4 版': "The Non-Designer's Design Book, 4th Edition",
  'LLM のプロンプトエンジニアリング': 'Prompt Engineering for LLMs',
  'プロダクトマネージャーのしごと 第 2 版': 'Product Management in Practice, 2nd Edition',
  'ユーザーストーリーマッピング': 'User Story Mapping',
  'ユニコーン企業のひみつ': 'Competing with Unicorns',
  'スーパーエンジニアへの道': 'Becoming a Technical Leader',
  '新版 考える技術・書く技術': 'The Minto Pyramid Principle',
  'エッセンシャル思考': 'Essentialism',
  'ザ・ゴール': 'The Goal',
  '世界はシステムで動く': 'Thinking in Systems',
  'ZERO to ONE': 'Zero to One',
};
const bookGroups: Record<string, string> = {
  '設計・アーキテクチャ': 'Design & Architecture',
  'SRE・インフラ': 'SRE & Infrastructure',
  'コンピュータ・ネットワーク': 'Computers & Networking',
  'データベース': 'Databases',
  'TypeScript / Web フロントエンド': 'TypeScript / Web Frontend',
  'AI・データ': 'AI & Data',
  'プロダクト・チーム・キャリア': 'Product, Teams & Career',
  '広告・マーケティング': 'Advertising & Marketing',
  '思考法・ビジネス': 'Thinking & Business',
};
const bookTitle = (t: string) => bookTitles[t] ?? t;

// site.favorites と同じ順
const favoriteNotes = [
  'The chapters on load balancing, handling overload, and cascading failures (around 20–22) taught me the most.',
  'It builds up from telegraphs and relays to logic circuits and a CPU, and showed me how fun it is to understand computers from the bottom up.',
  'Optimizing anything but the bottleneck never makes the whole faster. I now look for the constraint first, in performance work and in how a team works.',
  'Knowing how pipelines and caches behave changes the way I look at code on the hot path.',
  'There are no right answers in architecture, only trade-offs. It gave me a vocabulary of architecture styles.',
];

export const siteEn: Site = {
  ...ja,
  tagline: 'Building high-throughput ad delivery systems that are fast, reliable, and cost-efficient.',
  intro:
    "I'm a backend and infrastructure engineer working on an advertising platform (DSP). I design and run an ad delivery system on GKE that handles 20,000 requests per second with p99 latency under 100 ms, using Go and Terraform. I studied industrial chemistry at Kyoto University before moving into software, and have since worked my way through Rails, TypeScript, and Go. I care about understanding databases and distributed systems from first principles and turning that into sound design decisions.",

  work: [
    {
      company: 'Marketing technology company · Ad delivery platform',
      title: 'Backend / infrastructure for an ad delivery platform (DSP)',
      period: '2025.12 – Present',
      role: 'Backend / Infrastructure Engineer',
      summary:
        'I work on the delivery platform of a video ad DSP. My main areas are the Go ad server that responds to RTB bid requests and its surrounding microservices, infrastructure as code for GCP / GKE with Terraform, and Kubernetes / Argo operations. My work ranges from SLO design, security hardening, and launching new measurement services to the admin console, web ad SDK, and data platform.',
      points: [
        'Build features for the Go ad server and improve its performance, holding the requirement of 20,000 req/s at p99 under 100 ms',
        'Defined monthly SLOs for bidding availability and latency, and set up burn-rate alerts and load-balancer-based dashboards per SSP',
        'Designed graceful degradation that keeps bidding running when Redis / Valkey or the ML inference server fails, with metrics and alerts on command failure rates as seen by the application',
        'Took a view-through measurement service for web ads and a click retargeting service from design doc through implementation, infrastructure, and staged rollout (Go / Valkey / Pub/Sub / BigQuery / dbt)',
        'Migrated from Istio to Cloud Service Mesh, and upgraded Cloud SQL from PostgreSQL 9.6 / 11 to 17, with rehearsals and clones ready for rollback',
      ],
      tags: ja.work[0].tags,
    },
    {
      company: 'Freelance (alongside my main job) · Startup',
      title: 'Desktop application development',
      period: '2026.05 – 2026.12',
      role: 'Software Engineer',
      summary:
        'Alongside my main job, I worked as a contractor on a desktop app that records and visualizes work done on a PC. I focused on the data collection component written in Rust and on screen analysis, and also covered areas from the UI to security CI.',
      points: [
        'Improved the accuracy and stability of extracting information from screens and windows',
        'Designed and improved the logic that collects user interaction events',
        'Added desktop UI features and localization',
        'Set up security scanning in CI and a process for managing dependencies',
      ],
      tags: ja.work[1].tags,
    },
    {
      company: 'Marketing technology company · Development division',
      title: 'Design, development, and operation of a compliance review SaaS for ad creatives',
      period: '2025.03 – 2025.11',
      role: 'Full-stack Engineer',
      summary:
        "A multi-tenant SaaS providing creative management, approval flows, and review workflows that follow Japan's pharmaceutical, misleading-representation, and specified commercial transaction laws. I worked on it from design to operation in a small team of one PdM and three engineers.",
      points: [
        'Designed and built multi-tenant authentication with Clerk, including cross-domain authentication using Satellite Domains and role-based access control',
        'Planned and implemented the PostgreSQL indexing strategy, and reduced CPU usage by tuning the Cloud SQL connection pool',
        'Built production and development environments on Google Cloud (Cloud Run / Cloud SQL / Cloud Storage / Vision API) and set up CI/CD',
        'Designed and implemented approval workflow management, and established the release flow',
        'Set up the team to use AI in development, including documentation written for AI and AI code review',
      ],
      tags: ja.work[2].tags,
    },
    {
      company: 'Vertical SaaS company for commercial real estate · Enterprise division',
      title: 'Backend / frontend development of a vertical SaaS for commercial facilities',
      period: '2023.11 – 2025.02',
      role: 'Backend Engineer',
      summary:
        'API development and maintenance for a SaaS that covers the whole leasing process for commercial facilities: tenant recruitment, negotiation, contracts, billing, and payment management. I handled detailed design, implementation, testing, releases, and incident response in a team of two PdMs and nine engineers.',
      points: [
        'Delivered whole user stories across frontend and backend, and reduced rework by discussing specs with PdMs',
        'Refactored legacy code step by step, moving from the old architecture to the new one while keeping the API compatible',
        'Built infrastructure for newly onboarded companies: AWS provisioning with Terraform, CI/CD for release branches, and integration of Vercel / Auth0 / SendGrid / Sentry / Redash',
        'Made reviews more efficient by documenting API parameters, test steps, and concerns in each PR',
      ],
      tags: ja.work[3].tags,
    },
  ],

  approach: [
    {
      title: 'Move forward under uncertainty',
      body: 'When a spec is vague, I go and ask, and work it out with PdMs and stakeholders. I start small, validate, and correct course early.',
    },
    {
      title: "Don't draw lines between areas",
      body: 'I work across frontend, backend, and infrastructure on whatever the product needs. I have repeatedly picked up new technologies quickly, including Hono, Terraform, and GCP.',
    },
    {
      title: "Invest in the team's productivity",
      body: 'I also put effort into things beyond my own output: reviewer-friendly PRs, documented design decisions, hiring interviews, mentoring interns, and writing for the tech blog.',
    },
  ],

  education: [
    { school: 'RUNTEQ', detail: 'Programming bootcamp', status: '', period: '2022 – 2023' },
    {
      school: 'Kyoto University, Faculty of Engineering / Graduate School of Engineering',
      detail: "Bachelor's degree in Industrial Chemistry · Graduate studies in Energy and Hydrocarbon Chemistry",
      status: '', // 日本語版と同じく、大学院の修了/中退は表示しない
      period: '2017 – 2022',
    },
  ],

  publications: [
    {
      ...ja.publications[0],
      note: 'Co-author (third author). Research on the synthesis and structural transformation of lanthanide hydride sulfides.',
    },
  ],

  projects: [
    {
      ...ja.projects[0],
      desc: 'Competed in ISUCON 2026, a web performance tuning contest, as part of a team. I worked on adding PostgreSQL indexes and narrowing lock scope, caching images on local disk and memoizing signatures, consolidating polling for SSE notifications, and tuning the kernel and nginx. To prepare, I wrote contest-procedure skills for Claude Code and a set of server scripts that automate measurement and deployment.',
    },
    {
      ...ja.projects[1],
      desc: 'CodeCrafters\' "Build your own Claude Code" challenge in Go: an agent loop, OpenAI-compatible tool calling, and integration of multiple tools.',
    },
    {
      ...ja.projects[2],
      desc: "A learning repository for exploring how TypeScript's type system works, hands-on.",
    },
  ],

  skills: ja.skills.map((g) =>
    g.group === 'Design'
      ? {
          ...g,
          items: ['Distributed systems design', 'SLOs / observability', 'Domain-driven design', 'Performance tuning'],
        }
      : g,
  ),

  favorites: ja.favorites.map((f, i) => ({ title: bookTitle(f.title), note: favoriteNotes[i] })),
  books: ja.books.map((g) => ({ group: bookGroups[g.group] ?? g.group, items: g.items.map(bookTitle) })),
};
