import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DocumentationDialogComponent } from '../documentation-dialog/documentation-dialog.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, DocumentationDialogComponent],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  selectedCategory = 'All';
  
  isDocumentationOpen = false;
  selectedProjectTitle = '';
  selectedProjectDiagrams: string[] = [];
  
  categories = ['All', 'Automation', 'AI/ML', 'Full Stack', 'Data', 'Enterprise', 'IoT/Hardware'];

  projects = [
    {
      title: 'Phoenix Evolution',
      description: `The team site and data platform for Phoenix Evolution, an iRacing team racing GT3 sprint and multi-class endurance across squads in the US, UK and Australia — built as their technology partner. Every number on it is derived from race results rather than entered by hand: a nightly collector pulls the roster, results, laps and rating history from iRacing into a warehouse, and a denormalized snapshot ships to the site every 30 minutes. Public pages cover the roster, driver profiles and per-race summaries; a Discord-authenticated tier adds the results archive, record book, a season participation-credit tracker that replaced a hand-kept spreadsheet, and weekly rating movement. Race-day updates from the team's Discord are rewritten by a local Gemma 4 model into a public pit-wall feed.`,
      technologies: ['FastAPI', 'SQLite', 'iRacing API', 'Discord OAuth', 'Gemma 4', 'Docker', 'Hetzner / Traefik'],
      image: 'screenshots/phoenix-evolution.png',
      liveUrl: 'https://phoenixevo.org',
      // Repo exists (Grudged/phoenix-telemetry) but is private until the team
      // signs off on publishing their platform — a link would 404 for visitors.
      githubUrl: '#',
      category: 'Full Stack',
      links: [],
      diagrams: [],
      confidentialType: 'personal'
    },
    {
      title: 'Mission Control',
      description: 'PWA ops console with 23 views for monitoring and managing all services, data pipelines, betting operations, LLC finances, crypto portfolio, and infrastructure health. The central nervous system for everything I build.',
      technologies: ['Angular', 'FastAPI', 'PostgreSQL', 'WebSockets', 'PWA', 'Gemma 4 AI Agent'],
      image: 'screenshots/mission-control.png',
      liveUrl: '',
      githubUrl: '#',
      category: 'Automation',
      links: [],
      diagrams: [],
      confidentialType: 'personal'
    },
    {
      title: 'Knowledge Pipeline',
      description: 'Self-improving AI system: 39+ data collectors feed a central warehouse, a nightly compiler distills it into reports and training pairs, and a LoRA fine-tune runs on Gemma 4 locally. The system literally gets smarter every night.',
      technologies: ['Python', 'MLX', 'Gemma 4', 'LoRA', 'RAG', 'SQLite', 'systemd'],
      image: 'knowledge-pipeline.svg',
      liveUrl: '',
      githubUrl: '#',
      category: 'AI/ML',
      links: [],
      diagrams: [],
      confidentialType: 'personal'
    },
    {
      title: 'CharacterQuill',
      description: 'AI-powered companion for fiction authors. Build characters, chat with them via group AI for in-voice feedback, visualize plot with story maps, generate portraits, and use randomizers for scene and name ideas.',
      technologies: ['Angular', 'FastAPI', 'PostgreSQL', 'AI Chat', 'WebSockets'],
      image: 'screenshots/characterquill.png',
      liveUrl: 'https://characterquill.com',
      githubUrl: '#',
      category: 'Full Stack',
      links: ['Live Demo'],
      diagrams: [],
      confidentialType: 'personal'
    },
    {
      title: 'GitNarrative',
      description: 'Reads a repository\'s commit history and writes it up as a story you can actually read: a technical narrative, a team retrospective, an architecture journey. The model is handed a sampled commit log (hashes, dates, authors, files touched) and told to cite it and to say so when the record doesn\'t show something, so the stories link back to real commits instead of inventing a plot. The landing page carries four written from React, Angular, Node and slugify.',
      technologies: ['Angular', 'FastAPI', 'PostgreSQL', 'Redis', 'Claude API', 'Stripe', 'Railway'],
      image: 'screenshots/gitnarrative.png',
      liveUrl: 'https://gitnarrative.io',
      githubUrl: '#',
      category: 'AI/ML',
      links: ['Live Demo'],
      diagrams: [],
      confidentialType: 'personal'
    },
    {
      title: 'FirstEmbark',
      description: 'Free, no-login career platform for new graduates. Take a quick interest assessment or enter your degree, get matched to real careers using federal O*NET data, then find training programs, free career centers, and apprenticeships near you — built to give first-time job seekers a fair starting point.',
      technologies: ['FastAPI', 'Vanilla JS', 'O*NET API', 'CareerOneStop API', 'SQLite', 'Hetzner / Coolify'],
      image: 'screenshots/firstembark.png',
      liveUrl: 'https://firstembark.com',
      githubUrl: '#',
      category: 'Full Stack',
      links: ['Live Demo'],
      diagrams: [],
      confidentialType: 'personal'
    },
    {
      title: 'Open Scholarships',
      description: 'A free, open directory of scholarships and student aid — no ads, no login, no selling student data, which is the entire business model of every other scholarship site. Records are curated from official sources, human-verified through a review queue, and published as openly-licensed, machine-readable data anyone can use or contribute to. The free, open version that nobody had built, because aggregators keep the data proprietary.',
      technologies: ['FastAPI', 'Gemma 4', 'Playwright', 'JSON Schema', 'GitHub Actions', 'Hetzner / Coolify', 'CC BY 4.0'],
      image: 'screenshots/open-scholarships.png',
      liveUrl: 'https://scholarships.grudged.io',
      githubUrl: 'https://github.com/Grudged/open-scholarships',
      category: 'Full Stack',
      links: [],
      diagrams: []
    },
    {
      title: 'Civic Lens',
      description: `Plain-English briefs on Clark County government meetings. It reads the county public Legistar record, uses Gemma 4 to summarize every agenda item in plain language, pulls roll-call votes, tags topics, links each location to a map, and explains civic jargon with hover tooltips — so any resident can see what is coming up, what was decided, and how each commissioner voted. Free, no account, every summary tied back to the official record.`,
      technologies: ['FastAPI', 'Gemma 4', 'Legistar API', 'SQLite', 'Server-rendered SEO', 'Hetzner / Coolify'],
      image: 'screenshots/civic-lens.png',
      liveUrl: 'https://civic.grudged.io',
      githubUrl: 'https://github.com/Grudged/civic-lens',
      category: 'Full Stack',
      links: [],
      diagrams: [
        'Civic-Lens-Architecture.svg',
        'Civic-Lens-README.md',
      ]
    },
    {
      title: 'Reef Watch',
      description: 'Satellite imagery analysis platform for monitoring coral reef health worldwide. Interactive CesiumJS globe with AI-driven reef condition assessments from real satellite data.',
      technologies: ['FastAPI', 'CesiumJS', 'Satellite APIs', 'AI Analysis', 'GeoJSON'],
      image: 'screenshots/reefwatch.png',
      liveUrl: '',
      githubUrl: '#',
      category: 'Data',
      links: [],
      diagrams: [],
      confidentialType: 'personal'
    },
    {
      title: 'Data Warehouse & Collectors',
      description: '39+ automated collectors gathering data from sports APIs, crypto markets, SEC EDGAR filings, DeFi protocols, weather, economics, and more. Central SQLite warehouse with dynamic schema and a REST API.',
      technologies: ['Python', 'SQLite', 'REST APIs', 'systemd Timers', 'Playwright'],
      image: 'data-warehouse.svg',
      liveUrl: '',
      githubUrl: '#',
      category: 'Data',
      links: [],
      diagrams: [],
      confidentialType: 'personal'
    },
    {
      title: 'Stream Engine',
      description: 'Twitch bot for my sim racing streams with iRacing telemetry, WoW character stats via Blizzard API, Gemma AI chat responses, predictions, and full chat logging.',
      technologies: ['Python', 'FastAPI', 'Twitch API', 'Blizzard API', 'Gemma 4', 'SQLite'],
      image: 'screenshots/stream-engine.png',
      liveUrl: 'https://twitch.tv/grudgedgaming',
      githubUrl: '#',
      category: 'Automation',
      links: ['Live Demo'],
      diagrams: [],
      confidentialType: 'personal'
    },
    {
      title: 'GGS Marketplace',
      description: 'E-commerce platform for Pokemon trading cards with Stripe payments, real-time eBay price checking via Playwright scraper, and a $21.9K tracked collection across 56 graded cards.',
      technologies: ['Angular', 'FastAPI', 'PostgreSQL', 'Stripe', 'Playwright'],
      image: 'screenshots/ggsmarketplace.png',
      liveUrl: 'https://ggsmarketplace.org',
      githubUrl: '#',
      category: 'Full Stack',
      links: ['Live Demo'],
      diagrams: [
        'README.md',
        'HL-System-Architecture.png',
        'Deployment-Architecture.png',
        'Payment-Process-Flow.png',
        'Active-Listing-Flow.png',
        'Active-Listing-Schedule.png',
        'AL-Database-Schema.png',
      ]
    },
    {
      title: 'A.M. Oakley',
      description: 'Author website I designed and built for fiction author A.M. Oakley — showcases published work, connects with readers, and ties into the EditForge manuscript workflow.',
      technologies: ['Angular', 'TypeScript', 'Netlify'],
      image: 'screenshots/amoakley.png',
      liveUrl: 'https://amoakley.com',
      githubUrl: '#',
      category: 'Full Stack',
      links: ['Live Demo'],
      diagrams: []
    },
    {
      title: 'Enterprise Warehouse Management System',
      description: 'Real-time inventory tracking dashboard that processes live data from receiving through shipping operations, giving manufacturing teams instant visibility into material requests, putaway queues, and status transitions across the floor.',
      technologies: ['Angular', 'JavaScript', 'Real-time APIs', 'Oracle SQL', 'Microsoft Server', 'Automation', 'Dashboards'],
      image: 'MaterialRequestExample.png',
      liveUrl: '',
      githubUrl: '#',
      category: 'Enterprise',
      links: [],
      diagrams: [],
      confidentialType: 'enterprise'
    },
    {
      title: 'Dev Garden',
      description: 'Personal knowledge database that captured web content and searched notes semantically with AI embeddings, Chrome/VS Code extensions, and a self-hostable Next.js app. Shipped September 2025. Retired April 2026 after ChatGPT and Claude memory features displaced the standalone knowledge-tool problem space for my workflow.',
      technologies: ['Next.js 14', 'TypeScript', 'Prisma', 'PostgreSQL', 'pgvector', 'OpenAI', 'LangChain', 'BullMQ', 'NextAuth'],
      image: 'DGHomePage.png',
      liveUrl: '',
      githubUrl: '#',
      category: 'Full Stack',
      links: [],
      diagrams: [
        'DGREADME.md',
        'DGAuthentication.png',
        'DGDatabaseER.png',
        'DGHigh_Level_Architecture.png',
        'DGMiddlewareAPIAccess.png',
        'DGPWA_ShareTargetFlow.png',
        'DGRequestFlow_(CreateItem).png',
      ],
      confidentialType: 'personal',
      retired: true,
      retiredDate: 'April 2026'
    }
  ];

  get filteredProjects() {
    // `hidden: true` keeps an entry in the file but off the page — for work that
    // is live but not ready to be shown publicly yet.
    const visible = this.projects.filter(project => !(project as any).hidden);
    if (this.selectedCategory === 'All') {
      return visible;
    }
    return visible.filter(project => project.category === this.selectedCategory);
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  openDocumentation(project: any) {
    this.selectedProjectTitle = project.title;
    this.selectedProjectDiagrams = project.diagrams || [];
    this.isDocumentationOpen = true;
  }

  closeDocumentation() {
    this.isDocumentationOpen = false;
    this.selectedProjectTitle = '';
    this.selectedProjectDiagrams = [];
  }

  getConfidentialMessage(project: any): string {
    if (project.confidentialType === 'enterprise') {
      return 'Enterprise Project - Code Confidential';
    } else if (project.confidentialType === 'personal') {
      return 'Personal Data/Project - Source Protected';
    }
    return 'Code Not Available';
  }
}