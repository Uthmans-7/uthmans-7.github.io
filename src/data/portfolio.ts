// ---------------------------------------------------------------------------
// All site content lives in this file. Edit it, save, and the site updates.
// Text only: no HTML. Leave optional fields out (or set to undefined) to hide.
// ---------------------------------------------------------------------------

export type Link = { label: string; href: string };

export type Job = {
  role: string;
  org: string;
  location: string;
  period: string;
  points: string[];
  stack?: string[];
};

/** Which architecture diagram to show inside a featured project's expanded details. */
export type DiagramId = 'news-assistant' | 'ocr' | 'ai-pulse';

/** Category dot colour: llm = indigo, infra = cyan, vision = amber. */
export type Category = 'llm' | 'infra' | 'vision';

/** The small graphic on each featured card's face. */
export type CardVisual =
  | { type: 'pipeline'; steps: string[]; caption?: string }
  | { type: 'metric'; value: string; caption: string; bars?: { label: string; before: string; after: string; ratio: number } }
  | { type: 'waveform'; badge: string }
  | { type: 'fan-in'; inputs: string[]; output: string; caption?: string }
  | { type: 'trace'; spans: { label: string; start: number; width: number; highlight?: boolean }[]; caption?: string }
  | { type: 'vector-table'; value: string; caption: string };

export type FeaturedProject = {
  /** Used in deep links: #project-<id>. Lowercase, dashes only. */
  id: string;
  title: string;
  category: Category;
  /** Text after the category dot, e.g. "LLM · Production". */
  tag: string;
  /** One line shown on the card face. */
  summary: string;
  /** Desktop width in the 12-column grid. Each row should add up to 12. */
  span: 5 | 6 | 7;
  visual: CardVisual;
  problem: string;
  built: string;
  result: string;
  stack: string[];
  /** Only for public projects. Work projects have no public link. */
  link?: Link;
  diagram?: DiagramId;
  /** Diagram stage keys to tag "in progress" (see each diagram for its keys). */
  inProgress?: string[];
};

export type SmallProject = {
  title: string;
  description: string;
  stack?: string[];
  link?: Link;
};

/** Section labels ("01 · About") and headings, in page order. */
export const sections = {
  about: { label: 'About', heading: 'About me' },
  experience: { label: 'Experience', heading: 'Where I have worked' },
  projects: { label: 'Projects', heading: 'Featured projects' },
  moreProjects: { label: 'More work', heading: 'More projects' },
  skills: { label: 'Skills', heading: 'Skills and tools' },
  achievements: { label: 'Recognition', heading: 'Achievements' },
  contact: { label: 'Contact', heading: 'Get in touch' },
};

export const site = {
  url: 'https://uthmans-7.github.io',
  title: 'Muhammad Usman | AI Engineer, LLM Applications',
  description:
    'Muhammad Usman, AI Engineer in Islamabad. I build LLM applications and run them in production: grounded AI assistants, multi-agent LLM pipelines, RAG and real-time voice AI.',
  ogImage: '/og.png',
};

export const profile = {
  name: 'Muhammad Usman',
  initials: 'MU',
  title: 'AI Engineer | LLM Applications',
  location: 'Islamabad, Pakistan',
  pitch:
    'AI Engineer with 1 year of experience building LLM applications and running them in production: grounded AI assistants, multi-agent LLM pipelines, RAG and real-time voice AI. I ship services end to end with Python, FastAPI, Docker and Linux, and keep them reliable once live.',
  email: 'yourname@gmail.com', // TODO: replace with your real email
  linkedin: 'https://linkedin.com/in/usman-aieng',
  github: 'https://github.com/Uthmans-7',
};

export const about: string[] = [
  'I am an AI Engineer in Islamabad. I build LLM services for two media-monitoring products that cover Urdu and English TV news and social media.',
  'Most of my work is shipping LLM features as services and keeping them reliable once they are live: grounded Q&A, multi-agent report generation, scope control, timeouts and tracing.',
  'I also work on the speech, OCR and computer vision services around them, and deploy everything myself on Linux GPU servers with Docker and systemd.',
];

export const experience: Job[] = [
  {
    role: 'Junior AI Engineer',
    org: 'Forbmax (formerly Betacodes)',
    location: 'Islamabad',
    period: 'Feb 2026 – Present',
    points: [
      'Develop LLM services for two media-monitoring products covering Urdu/English TV news and social media: news Q&A, report generation, topic clustering, summarization and query parsing.',
      'Built a six-agent LLM pipeline that generates cross-platform HTML insight reports.',
      'Added dynamic HTML reports, strict scope control, timeout handling and red-team hardening to a production AI assistant; added Langfuse tracing (self-hosted with Docker).',
      'Work on computer vision, speech and OCR services: news ticker detection (YOLO), Urdu OCR, speech-to-text, face and speaker recognition with vector search (Qdrant), scene classification.',
      'Deploy and operate AI services on Linux GPU servers with Docker, systemd and Git.',
    ],
    stack: ['Python', 'FastAPI', 'LLM APIs', 'Qdrant', 'Langfuse', 'Docker', 'Linux'],
  },
  {
    role: 'Developer Intern',
    org: 'PNMC',
    location: 'Islamabad',
    period: 'Apr 2025 – Jul 2025',
    points: [
      'Built backend APIs for a secure inspection-data dashboard used by 650+ institutions.',
    ],
    stack: ['Node.js', 'MySQL'],
  },
];

/**
 * Featured projects, in grid order. Desktop rows: spans 7+5, 5+7, 6+6.
 */
export const featuredProjects: FeaturedProject[] = [
  {
    id: 'news-assistant',
    title: 'AI News Assistant',
    category: 'llm',
    tag: 'LLM · Production',
    summary:
      'Q&A assistant over Urdu/English broadcast data (tickers, flashers, speech), with hybrid SQL + vector retrieval scoped to each user’s channels.',
    span: 7,
    visual: {
      type: 'pipeline',
      steps: ['Ingest', 'Parse', 'Hybrid search', 'Dedup', 'Answer'],
      caption: 'Live in production · answers scoped per user’s channels',
    },
    problem:
      'Users need answers from large volumes of Urdu and English broadcast data (tickers, flashers, speech transcripts), limited to the channels they subscribe to.',
    built:
      'An end-to-end pipeline: ticker detection, Urdu OCR and speech-to-text feed PostgreSQL and Qdrant; an LLM parses each question into filters and Urdu keywords; hybrid SQL + vector retrieval finds matching records, fuzzy matching removes near-duplicates, and an LLM writes a grounded answer.',
    result: 'Live in a media-monitoring SaaS product.',
    stack: ['FastAPI', 'PostgreSQL', 'Qdrant', 'LLM APIs'],
    diagram: 'news-assistant',
    /**
     * Diagram stages to tag "in progress". Keys: streams, detection, ocr, stt, postgres,
     * qdrant, question, parser, sql, vector, dedup, answer, memory.
     */
    inProgress: [],
  },
  {
    id: 'ocr',
    title: 'Urdu OCR Service',
    category: 'vision',
    tag: 'OCR · Production',
    summary: 'New version of a production OCR service that reads live TV news tickers.',
    span: 5,
    visual: {
      type: 'metric',
      value: '0.012%',
      caption: 'failure rate, down from 0.83%',
      bars: { label: 'memory / container', before: '4.6 GB', after: '~1 GB', ratio: 1 / 4.6 },
    },
    problem:
      'The existing OCR service for live TV tickers failed too often, used a lot of memory per container and slowed down under load.',
    built:
      'Moved model inference to Triton, found and removed a hidden bottleneck model, replaced a global lock with bounded concurrency, and unified the services into one CPU/GPU Docker image with health checks and metrics. Rolled out in phases with golden tests and a side-by-side cutover.',
    result:
      'Failure rate 0.83% → 0.012%, memory per container 4.6 GB → ~1 GB, and lower latency under higher load.',
    stack: ['Triton', 'PaddleOCR', 'UTRNet', 'FastAPI', 'Docker'],
    diagram: 'ocr',
  },
  {
    id: 'voice-interviewer',
    title: 'AI Voice Interviewer',
    category: 'llm',
    tag: 'Voice AI · Final year project',
    summary: 'Real-time voice AI that runs first-round technical interviews.',
    span: 5,
    visual: { type: 'waveform', badge: 'Dept. of CS award' },
    problem:
      'First-round technical interviews take a lot of interviewer time and follow a repeatable pattern.',
    built:
      'Led a team of 4 to build a real-time voice agent that asks adaptive follow-up questions, evaluates answers and produces a structured report. It handles turn-taking and interruptions so the conversation feels natural.',
    result:
      'Won the Dept. of CS award, FEST Open House (Nov 2026).',
    stack: ['Pipecat', 'WebRTC', 'FastAPI', 'Deepgram', 'Cartesia', 'Silero VAD'],
    link: { label: 'Live demo', href: 'https://uthmans-7.github.io/ai-interviewer-demo/' },
  },
  {
    id: 'ai-pulse',
    title: 'AI Pulse: Multi-Agent Insight Reports',
    category: 'llm',
    tag: 'LLM · Multi-agent',
    summary: 'Six LLM agents that turn YouTube, X and web coverage into one HTML insight report.',
    span: 7,
    visual: {
      type: 'fan-in',
      inputs: ['YouTube', 'X', 'Web'],
      output: 'Report',
      caption: '6 LLM agents · 3 run in parallel',
    },
    problem:
      'Analysts need one report across YouTube, X and the web instead of checking each platform separately.',
    built:
      'Six LLM agents. YouTube, X and web agents run in parallel to pick top stories and score impact; sentiment, statistics and report agents then produce the HTML report.',
    result: 'Generates cross-platform HTML insight reports from a single pipeline.',
    stack: ['FastAPI', 'async Python', 'LLM APIs', 'Jinja2'],
    diagram: 'ai-pulse',
  },
  {
    id: 'observability',
    title: 'LLM Observability Stack',
    category: 'infra',
    tag: 'Infra · Observability',
    summary: 'Self-hosted Langfuse to trace LLM calls and latency across services.',
    span: 6,
    visual: {
      type: 'trace',
      // Illustrative span view, not real data.
      spans: [
        { label: 'trace', start: 0, width: 100 },
        { label: 'span', start: 4, width: 22 },
        { label: 'generation', start: 28, width: 58, highlight: true },
        { label: 'span', start: 88, width: 10 },
      ],
      caption: 'Tracing failures never touch the request path',
    },
    problem: 'LLM calls and their latency were hard to inspect once services were live.',
    built:
      'Self-hosted Langfuse with Docker Compose on a staging GPU server and integrated it so that tracing failures never affect the request path.',
    result: 'LLM calls and latency are traced, and the setup is reusable for any service.',
    stack: ['Langfuse', 'Docker Compose', 'Linux'],
  },
  {
    id: 'cad-extraction',
    title: 'CAD Drawing Data Extraction',
    category: 'vision',
    tag: 'Document AI · Client work',
    summary:
      'Extracts tables, notes and dimensions from CAD-exported engineering drawing PDFs with no text layer.',
    span: 6,
    visual: {
      type: 'vector-table',
      value: '99.63%',
      caption: 'character accuracy vs 96.07% Tesseract',
    },
    problem:
      'CAD-exported engineering drawing PDFs have no text layer, so tables, notes and dimensions cannot be copied or searched.',
    built:
      'Decodes the vector glyph shapes directly instead of running image OCR, and rebuilds tables from the vector grid lines.',
    result: '99.63% character accuracy, compared with 96.07% for Tesseract.',
    stack: ['Python', 'OpenCV', 'PDF vector parsing'],
  },
];

export const moreProjects: SmallProject[] = [
  {
    title: 'Speaker Recognition & Diarization',
    description:
      'ECAPA-TDNN on Triton with Qdrant: score-weighted matching, a reject gate and frame-level evaluation on a verified 125-speaker dataset.',
    stack: ['ECAPA-TDNN', 'Triton', 'Qdrant'],
  },
  {
    title: 'Scene & Landmark Classifier',
    description: '225 classes with EfficientNet-B3, 96%+ top-1 accuracy, exported to ONNX and served with FastAPI.',
    stack: ['EfficientNet-B3', 'ONNX', 'FastAPI'],
  },
  {
    title: 'Ad-Break Detection',
    description:
      'Random Forest on audio features with leave-one-video-out cross-validation; fixed boundary drift caused by variable frame rate video.',
    stack: ['scikit-learn'],
  },
  {
    title: 'LocalStudio',
    description:
      'Open-source offline desktop app to view and edit Word, Excel, PowerPoint and PDF files without uploading them anywhere. Ships as a Linux package.',
    link: { label: 'GitHub', href: 'https://github.com/Uthmans-7/localstudio' },
  },
  {
    title: 'Explainer Studio',
    description:
      'Open-source code-to-video pipeline (Manim + TTS) for narrated AI/ML explainers. Produced a 24-minute RNN series.',
    stack: ['Manim', 'TTS'],
    link: { label: 'GitHub', href: 'https://github.com/Uthmans-7/explainer-studio' },
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'LLM & GenAI',
    items: ['LLM APIs', 'RAG', 'Multi-agent pipelines', 'LangChain', 'Prompt engineering'],
  },
  {
    group: 'AI & ML',
    items: ['NLP', 'Speech AI (STT, TTS)', 'OCR', 'Computer vision', 'Transformers', 'PyTorch', 'scikit-learn', 'YOLO'],
  },
  {
    group: 'Backend',
    items: ['Python', 'FastAPI', 'REST APIs', 'WebSockets', 'PostgreSQL', 'MySQL'],
  },
  {
    group: 'Infrastructure',
    items: ['Docker', 'Linux', 'systemd', 'Git', 'Triton Inference Server', 'ONNX', 'Qdrant', 'Langfuse'],
  },
];

export const achievements: { title: string; detail: string; date: string }[] = [
  {
    title: 'Dept. of CS award',
    detail: 'FEST Open House, for the AI Voice Interviewer',
    date: 'Nov 2026',
  },
  {
    title: '4th of ~35 teams',
    detail: 'AI Agents Arena, CUI Tech Fest FA’26, COMSATS Islamabad',
    date: 'Nov 2026',
  },
];

export const contact = {
  blurb: 'The quickest way to reach me is email or LinkedIn.',
};
