/**
 * data.js — Single source of truth for all personal content.
 * ------------------------------------------------------------------
 * Edit this file to update the portfolio. No HTML/CSS changes needed.
 *
 * VERIFIED SOURCES (as of build date):
 *  - github.com/AksaNexus77 (profile + 35 public repositories)
 *  - Repository READMEs for FinOptix, ZYR0, ZYR0-studio, AlgoHub tasks,
 *    DevelopersHub internship, Fraud_platform, Fitness_SaaS, HR Q&A Agent
 *  - Personal details supplied directly by Akbar Ali
 *
 * LinkedIn could not be read programmatically (HTTP 999 / bot-blocked),
 * so no LinkedIn-derived claims appear anywhere below.
 * ------------------------------------------------------------------
 */

export const profile = {
  name: 'Akbar Ali',
  brand: 'AKBAR ALI',
  title: 'BS Artificial Intelligence Student · Aspiring AI/ML Engineer',
  shortTitle: 'AI/ML Engineering Student',
  university: 'Abdul Wali Khan University Mardan (AWKUM)',
  universityShort: 'AWKUM',
  degree: 'Bachelor of Science in Artificial Intelligence',
  graduation: '2027',
  location: 'Mardan, Khyber Pakhtunkhwa, Pakistan',
  email: 'akbaralillc02@gmail.com',
  github: 'https://github.com/AksaNexus77',
  githubHandle: 'AksaNexus77',
  linkedin: 'https://www.linkedin.com/in/aksanexus7',
  linkedinHandle: 'aksanexus7',

  // Hero statement — specific, no clichés.
  statement:
    'I build machine learning systems end to end — from data preparation and model evaluation to the API and interface that put a prediction in front of a person. Currently in my third year of an Artificial Intelligence degree, with eight weeks of production-style ML internship work and founding-level leadership in the IEEE student branch at AWKUM.',

  // 2–3 sentence About lead
  aboutLead:
    'I am an undergraduate Artificial Intelligence student at Abdul Wali Khan University Mardan, working toward a career in machine learning engineering. My work sits at the point where a model stops being a notebook and becomes a system: a FastAPI service, a dashboard, a versioned artifact that someone else can run.',

  aboutBody: [
    'Over the past year I completed an eight-week machine learning internship at AlgoHub Software House, where each week produced a complete, independently deployable project — house price prediction, churn, loan approval, crop recommendation, fertilizer recommendation, yield prediction — closing with a four-module AI Agriculture Assistant served from a single API. Separately, I completed all six tasks of the DevelopersHub Corporation AI/ML internship, covering EDA, regression, classification, prompt engineering and fine-tuning.',
    'Alongside coursework I maintain a personal multi-agent financial intelligence platform, FinOptix, which coordinates a sentiment analyst, a technical analyst and a risk manager under an executive agent that resolves disagreement between them. I have also contributed frontend work to ZYR0, a proprietary internship-management platform, and worked with its sibling project ZYR0 Studio, an in-browser agentic development environment.',
    'Outside of code I serve as Founding Director and General Secretary of the IEEE AWKUM Student Branch, as a Founding Campus Ambassador for Afrium — Pakistan\u2019s first undergraduate AI research organisation — and as a Campus Ambassador for DAISC Pakistan. My direction is AI/ML engineering: applied machine learning, agentic systems, and the software engineering discipline that makes both reliable.'
  ],

  // Honest, non-inflated positioning
  status: 'Open to AI/ML internships and research collaborations',
  focus: ['Applied machine learning', 'Multi-agent systems', 'ML systems engineering', 'Frontend development']
};

export const stats = [
  { value: '8', unit: 'weeks', label: 'AlgoHub ML internship' },
  { value: '6', unit: 'of 6', label: 'DevelopersHub ML tasks' },
  { value: '3', unit: 'roles', label: 'Founding and campus leadership' },
  { value: '2027', unit: '', label: 'Expected graduation' }
];

/* ------------------------------------------------------------------
   PROJECTS
   status: 'Ongoing' | 'Completed' | 'Proposal' | 'Contribution'
   ------------------------------------------------------------------ */
export const projects = [
  {
    id: 'finoptix',
    index: '01',
    featured: true,
    title: 'FinOptix Intelligence System',
    category: 'Artificial Intelligence · Multi-Agent Systems',
    year: '2025 — ongoing',
    status: 'Ongoing',
    role: 'Sole developer',
    repo: 'https://github.com/AksaNexus77/FinOptix_Intelligence_bot',
    demo: null,
    summary:
      'A multi-agent financial intelligence platform in which three specialist agents — sentiment, technical and risk — analyse the same asset independently, and an executive agent resolves their disagreement into a single BUY / HOLD / SELL recommendation with a confidence score and written rationale.',
    problem:
      'Single-model trading signals fail quietly. A sentiment model reading positive news will recommend a position even when volatility is extreme and the trend has already reversed. The failure is not in any one model — it is in the absence of a structure that forces disagreement to surface.',
    approach:
      'FinOptix treats disagreement as the primary signal. Each agent returns a structured, normalised verdict with its own confidence; the executive agent weights them, applies a veto rule when the risk manager flags a high-risk environment, and writes an explicit rationale describing which agents agreed and which did not. The result is a system whose output can be audited rather than merely trusted.',
    built: [
      'Agent A — Sentiment Analyst: NLP classification over financial news and social text, returning a bullish/bearish/neutral verdict with a score in [−1, +1].',
      'Agent B — Technical Analyst: LSTM/GRU sequence models over historical price data, combined with RSI, MACD, moving averages and Bollinger Bands.',
      'Agent C — Risk Manager: PCA over 50+ market variables, reducing them to 3–5 components to isolate volatility, correlation and macro risk; holds veto power in high-risk regimes.',
      'Executive Agent: weighted scoring — sentiment 0.3, technical 0.4, risk 0.3 — with conflict-resolution branches and a generated rationale string.',
      'FastAPI backend exposing /analyze, /analyze-batch, /technical-indicators, /risk-metrics, /sentiment-feed and /agent-health.',
      'Two frontends: a Streamlit dashboard for analysis, and a React dashboard with an executive recommendation panel and world-economic monitor.',
      'Docker and docker-compose configuration, plus a pytest suite under tests/.'
    ],
    how: [
      { step: 'Ingest', text: 'Asset symbol, optional market event, lookback window.' },
      { step: 'Fan out', text: 'Three agents evaluate the asset in parallel, each returning a typed verdict.' },
      { step: 'Normalise', text: 'Verdicts are mapped to a common 0–1 scale; risk is inverted so higher always means better.' },
      { step: 'Resolve', text: 'Executive agent applies weights, detects conflict, and may invoke the risk veto.' },
      { step: 'Report', text: 'Recommendation, confidence and a human-readable rationale are returned and cached.' }
    ],
    stack: ['Python', 'FastAPI', 'scikit-learn', 'PyTorch', 'Pandas', 'NumPy', 'Streamlit', 'React', 'Docker', 'pytest'],
    learned:
      'Designing the contract between agents was harder than building any individual agent. Once each agent returned a schema — verdict, score, confidence, signals — the executive layer became almost trivial to write, and the whole system became testable. That experience shaped how I structure every multi-component project since.',
    caveat:
      'Market data and several agent outputs are currently generated or simulated for development; the project is not connected to a live brokerage feed and makes no trading claims. Performance figures quoted in the repository README are author-reported and not independently benchmarked. Treat this as an architecture and engineering study, not a validated trading system.',
    notes: [
      { k: 'Repository', v: 'Public, MIT licensed' },
      { k: 'Services', v: 'FastAPI · Streamlit · React' },
      { k: 'Agents', v: '3 specialists + 1 executive' },
      { k: 'Deployment', v: 'Docker Compose' }
    ]
  },

  {
    id: 'zyr0',
    index: '02',
    featured: false,
    title: 'ZYR0',
    category: 'Full-Stack Platform · Workforce Readiness',
    year: '2026',
    status: 'Contribution',
    role: 'Frontend contributor',
    repo: 'https://github.com/AksaNexus77/ZYR0',
    demo: null,
    summary:
      'A proprietary internship and workforce-readiness platform connecting students, companies, mentors and educational institutions. Students work on real projects against mentor rubrics and receive verifiable certificates; companies manage postings, applications and evaluation from one workspace.',
    problem:
      'Project-based internships are administratively expensive. Applications, task delegation, rubric scoring, offer letters and certificates usually live in four unrelated tools, which makes outcomes impossible to measure and credentials impossible to verify.',
    approach:
      'ZYR0 consolidates that pipeline into a single database-backed system with four role-specific portals — student, company, mentor and institution — enforced by row-level security in PostgreSQL rather than by frontend conditionals.',
    built: [
      'Frontend work on the React + Vite application, including the public homepage mockup delivered as an interactive high-fidelity prototype with its own content layer.',
      'Contributed to the design system implementation using Tailwind CSS and Radix UI primitives.',
      'Worked against the project\u2019s documented engineering principles, git workflow and TypeScript strict-mode conventions.'
    ],
    how: [
      { step: 'Post', text: 'A company publishes an internship with structured tasks and evaluation rubrics.' },
      { step: 'Apply', text: 'Students apply; companies review and issue offer letters generated in-platform.' },
      { step: 'Submit', text: 'Interns submit work against public GitHub repositories.' },
      { step: 'Review', text: 'Mentors score submissions with rubric-based, PR-style split-pane review.' },
      { step: 'Certify', text: 'Completion issues a signed certificate with a public verification endpoint.' }
    ],
    stack: ['TypeScript', 'React 19', 'Vite', 'Tailwind CSS', 'Radix UI', 'Supabase', 'PostgreSQL'],
    learned:
      'Reading a codebase with 150+ documented commits and an explicit engineering-principles document taught me more about maintainability than writing greenfield code. Commit messages that explain why, not what, are what made it possible to contribute safely.',
    caveat:
      'ZYR0 is proprietary and not open source; this repository is published for visibility and evaluation only. My role was frontend contribution, not ownership of the platform.',
    notes: [
      { k: 'Repository', v: 'Proprietary — evaluation only' },
      { k: 'Version', v: 'v0.62.6' },
      { k: 'Stack', v: 'React 19 · Vite 7 · Supabase' },
      { k: 'Portals', v: 'Student · Company · Mentor · Institution' }
    ]
  },

  {
    id: 'algohub',
    index: '03',
    featured: false,
    title: 'AI Agriculture Assistant',
    category: 'Machine Learning · Internship Capstone',
    year: '2026',
    status: 'Completed',
    role: 'Sole developer — AlgoHub ML internship',
    repo: 'https://github.com/AksaNexus77/task8_algo_hub_Internship',
    demo: null,
    summary:
      'The week-eight capstone of an eight-week machine learning internship: four trained models — crop recommendation, fertilizer recommendation, yield prediction and symptom-based disease prediction — served from one FastAPI backend behind a single Streamlit dashboard.',
    problem:
      'An agronomist does not ask one question. They ask what to plant, what to feed it, how much it will yield and what is wrong with it — and answering those across four disconnected notebooks or demos is unusable in practice.',
    approach:
      'Rather than build a fifth standalone model, the capstone refactors weeks five through seven into a shared module layout so that three carried-forward models and one new model can sit behind one API with one route prefix each, plus a combined /modules endpoint that reports brief compliance directly.',
    built: [
      'Week 1 — House price prediction. Week 2 — Student performance prediction. Week 3 — Customer churn prediction. Week 4 — Loan approval prediction.',
      'Week 5 — Crop recommendation across 10 crops; LightGBM reached 99.6% accuracy.',
      'Week 6 — Fertilizer recommendation across 7 fertilizer classes; seven models compared head-to-head, SVM (RBF) led at 76.6% macro F1, with SHAP used for global feature attribution.',
      'Week 7 — Crop yield regression; XGBoost reached R² = 0.979.',
      'Week 8 — Disease prediction from observable field symptoms, integrated with the previous three modules behind one FastAPI service and Streamlit dashboard.',
      'Docker, Docker Compose and a GitHub Actions CI pipeline across the weekly projects.'
    ],
    how: [
      { step: 'Train', text: 'Each module trains and evaluates several candidate models and writes a leaderboard.' },
      { step: 'Serve', text: 'The best model per module is exposed under its own route prefix with Pydantic validation.' },
      { step: 'Report', text: '/modules reports which required models were trained in each module.' },
      { step: 'Present', text: 'A single Streamlit dashboard exposes all four modules through sidebar navigation.' }
    ],
    stack: ['Python', 'scikit-learn', 'XGBoost', 'LightGBM', 'CatBoost', 'SHAP', 'FastAPI', 'Streamlit', 'Docker', 'pytest'],
    learned:
      'The fertilizer module was the most instructive week. It plateaued around 76% and the honest explanation was that several fertilizers share overlapping nutrient-deficiency signatures — Urea and 28-28 both indicate low nitrogen. Reporting 76% with a reason taught me more than reporting 99% on a cleanly separable dataset would have.',
    caveat:
      'These are internship assignments, not independent products. Several datasets were generated synthetically to specification where the brief provided none; this is documented in each repository README.',
    notes: [
      { k: 'Duration', v: '8 weeks' },
      { k: 'Deliverables', v: '8 repositories' },
      { k: 'Capstone', v: '4 models, 1 API' },
      { k: 'Reporting', v: 'Per-module leaderboards' }
    ]
  },

  {
    id: 'zyr0-studio',
    index: '04',
    featured: false,
    title: 'ZYR0 Studio',
    category: 'Agentic Development Environment · Software Engineering',
    year: '2026',
    status: 'Contribution',
    role: 'Collaborator',
    repo: 'https://github.com/ilyaskhan12Q/ZYR0-studio',
    demo: null,
    summary:
      'An in-browser agentic development environment where websites and applications are built through natural-language conversation with an AI agent that operates on a virtual file system. Entirely separate from the ZYR0 internship platform, and created by a different author.',
    problem:
      'AI code generation usually ends at a text block that must be copied into an editor, run, debugged and reassembled by hand. The gap between generated code and a running application is where most of the work actually lives.',
    approach:
      'ZYR0 Studio closes that gap by giving the agent a shell rather than a text box. It manipulates files through a single-tool virtual shell — ls, cat, grep, mkdir, rm, sed -i, build — inside a sandboxed virtual file system, with a checkpoint created on every turn so any state can be restored.',
    built: [
      'Project context: a Next.js 16 / React 19 / TypeScript application with Tailwind CSS v4 and Radix UI primitives.',
      'Monaco-based editor with file explorer, multi-tab workspace and hot-reloading preview.',
      'Execution runtimes for static HTML/CSS/JS, React, Preact, Svelte, Vue, Python via Pyodide and Lua via Wasmoon.',
      'Multi-agent coordination across intake, interview, planning and task-execution agents.',
      'Export to ZIP, standalone .zyrt templates and full-history .zyrs backups.',
      'Optional self-hosted server mode with workspaces, per-project SQLite, QuickJS edge functions and automated custom-domain routing.'
    ],
    how: [
      { step: 'Describe', text: 'The user states what they want to build in natural language.' },
      { step: 'Plan', text: 'Intake and planning agents break the request into tasks.' },
      { step: 'Execute', text: 'The agent writes files through the virtual shell; each turn snapshots state.' },
      { step: 'Preview', text: 'A live preview reloads as files change; the user can roll back any turn.' },
      { step: 'Ship', text: 'The result is exported as a ZIP, a template, or deployed to a workspace.' }
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Zustand', 'Monaco Editor', 'esbuild-wasm', 'IndexedDB', 'Web Workers'],
    learned:
      'Sandboxed execution is a product decision before it is a technical one. Choosing a single-tool shell over a dozen granular file operations made the agent\u2019s behaviour far more predictable and auditable — a constraint that improved the system.',
    caveat:
      'ZYR0 Studio is created and maintained by Ilyas Khan under Apache 2.0. It is included here as collaboration work; it is not my own project and I make no ownership claim over it.',
    notes: [
      { k: 'Repository', v: 'Apache 2.0' },
      { k: 'Maintainer', v: 'Ilyas Khan' },
      { k: 'Stack', v: 'Next.js 16 · React 19 · TS' },
      { k: 'Runtimes', v: '6 execution targets' }
    ]
  },

  {
    id: 'fraud',
    index: '05',
    featured: false,
    title: 'Real-Time Fraud Detection Platform',
    category: 'MLOps · Applied Machine Learning',
    year: '2026',
    status: 'Completed',
    role: 'Sole developer',
    repo: 'https://github.com/AksaNexus77/Fraud_platform',
    demo: null,
    summary:
      'A complete ML system rather than a model in a notebook: transactions are scored in real time, every model version is gated through an MLflow registry, input drift is monitored with PSI, and a Prefect flow retrains only when drift is detected.',
    problem:
      'Fraud models decay. A model trained on last quarter\u2019s distribution silently degrades when spending behaviour shifts, and without drift monitoring the degradation is invisible until losses appear.',
    approach:
      'The pipeline deliberately injects a distribution shift partway through the transaction stream so the monitoring layer has something real to catch. XGBoost handles supervised decisions; a PyTorch autoencoder trained only on legitimate transactions flags patterns with no labelled precedent.',
    built: [
      'Synthetic transaction generator with a deliberate mid-stream drift regime.',
      'XGBoost classifier plus a PyTorch autoencoder for unsupervised anomaly detection.',
      'MLflow tracking and a promotion gate that only advances a version to Production if it beats the incumbent and clears an absolute metric floor.',
      'FastAPI serving with an async micro-batcher, so concurrent requests gain batch throughput without callers batching anything.',
      'Per-feature and prediction-level PSI drift monitoring.',
      'Prefect orchestration that retrains conditionally on detected drift.',
      'GitHub Actions CI that lints, tests, trains a candidate and hard-fails if the metric floor is missed.',
      'Three-tab Streamlit dashboard reading live from the API.'
    ],
    how: [
      { step: 'Stream', text: 'Transactions arrive and are scored with sub-second latency.' },
      { step: 'Score', text: 'Supervised and unsupervised scores are combined.' },
      { step: 'Monitor', text: 'PSI is computed continuously per feature and on predictions.' },
      { step: 'Gate', text: 'Drift above threshold triggers a Prefect retraining flow.' },
      { step: 'Promote', text: 'A candidate reaches Production only if it beats the incumbent and the floor.' }
    ],
    stack: ['Python', 'XGBoost', 'PyTorch', 'MLflow', 'Prefect', 'FastAPI', 'Streamlit', 'Docker', 'GitHub Actions'],
    learned:
      'A promotion gate is worth more than a better model. Defining the condition under which a new model is allowed to replace an old one forced me to think about metrics, floors and failure modes — which is the part of ML engineering that coursework tends to skip.',
    caveat:
      'Trained and evaluated on synthetic transaction data. This is a systems and MLOps study; it has not been validated on production fraud data.',
    notes: [
      { k: 'Registry', v: 'MLflow' },
      { k: 'Orchestration', v: 'Prefect' },
      { k: 'Monitoring', v: 'PSI per feature' },
      { k: 'CI', v: 'GitHub Actions gate' }
    ]
  },

  {
    id: 'my-studio',
    index: '06',
    featured: false,
    title: 'My Studio',
    category: 'Academic Project · Final-Year Proposal',
    year: 'In progress',
    status: 'Proposal',
    role: 'Proposer — AWKUM',
    repo: null,
    demo: null,
    summary:
      'A final-year project proposal at Abdul Wali Khan University Mardan: a unified workspace for student developers that brings project scaffolding, model experimentation and deployment into a single environment rather than four disconnected tools.',
    problem:
      'Students move between a notebook, a code editor, a terminal, a deployment dashboard and a submission folder to complete one project. The tooling overhead is disproportionate to the assignment, and the resulting work is rarely reproducible by anyone else — including the student, a semester later.',
    approach:
      'The proposal defines a single environment with a reproducible project template, a notebook-to-service path, and exportable artefacts, so that a student project can be run by a marker, a recruiter or a collaborator without a setup conversation.',
    built: [
      'Problem statement and scope definition grounded in observed student workflow.',
      'Proposed system architecture and feature set.',
      'Planned technology stack and development milestones.',
      'Ongoing refinement toward implementation.'
    ],
    how: [
      { step: 'Scaffold', text: 'A project starts from a reproducible template rather than an empty folder.' },
      { step: 'Experiment', text: 'Notebook work stays in place instead of being copied between tools.' },
      { step: 'Package', text: 'A trained model is promoted to a served endpoint from the same workspace.' },
      { step: 'Export', text: 'The project is exported as a runnable artefact with its environment pinned.' }
    ],
    stack: ['Python', 'Proposed architecture', 'In progress'],
    learned:
      'Writing the proposal taught me that scope discipline is a technical skill. The first draft described six subsystems; the version that could realistically ship in one academic year describes two.',
    caveat:
      'This is a proposal and ongoing academic project, not a completed product. No implementation is published yet, so no screenshots or demo are shown.',
    notes: [
      { k: 'Institution', v: 'AWKUM' },
      { k: 'Type', v: 'Final-year proposal' },
      { k: 'Status', v: 'In progress' },
      { k: 'Repository', v: 'Not yet public' }
    ]
  }
];

/* ------------------------------------------------------------------
   EXPERIENCE
   ------------------------------------------------------------------ */
export const experience = [
  {
    index: '01',
    role: 'Founding Director and General Secretary',
    org: 'IEEE AWKUM Student Branch',
    period: 'Founding member',
    location: 'Abdul Wali Khan University Mardan',
    link: null,
    summary:
      'Founding-level organisational leadership of the IEEE student branch at AWKUM, combining the branch\u2019s founding direction with the day-to-day secretarial operation that keeps a student technical society functioning.',
    responsibilities: [
      'Participated in establishing the student branch and defining its organisational structure.',
      'Serve as General Secretary: records, correspondence, meeting coordination and branch documentation.',
      'Support the planning of academic and technical activities for student members.',
      'Coordinate between branch leadership, members and the wider IEEE student community.',
      'Contribute to professional development programming for engineering students on campus.'
    ]
  },
  {
    index: '02',
    role: 'Founding Campus Ambassador',
    org: 'Afrium',
    period: 'Founding ambassador',
    location: 'Pakistan',
    link: null,
    summary:
      'Afrium is Pakistan\u2019s first undergraduate AI research organisation. As a founding campus ambassador I represent it at AWKUM and work to connect undergraduate students to research-oriented AI activity.',
    responsibilities: [
      'Represent Afrium within the AWKUM student community.',
      'Raise awareness of undergraduate AI research opportunities among peers.',
      'Act as a liaison between the organisation and the campus.',
      'Support academic networking between students and the research community.'
    ]
  },
  {
    index: '03',
    role: 'Campus Ambassador',
    org: 'DAISC Pakistan',
    period: 'Ambassador',
    location: 'Pakistan',
    link: null,
    summary:
      'Campus representation for DAISC Pakistan, focused on student engagement and participation in the organisation\u2019s academic and professional community.',
    responsibilities: [
      'Represent the organisation to the AWKUM student body.',
      'Encourage student participation in academic and professional initiatives.',
      'Build professional networks between students and the organisation.',
      'Contribute to campus-level academic community activity.'
    ]
  }
];

/* ------------------------------------------------------------------
   SKILLS — grouped, with honest proficiency labels (no percentage bars)
   level: 'Working' | 'Comfortable' | 'Learning'
   ------------------------------------------------------------------ */
export const skills = [
  {
    title: 'Programming and Web',
    caption: 'Languages I write regularly, in coursework and in projects.',
    items: [
      { name: 'Python', level: 'Working', note: 'ML pipelines, FastAPI services, data processing' },
      { name: 'C++', level: 'Comfortable', note: 'Coursework — data structures and algorithms' },
      { name: 'JavaScript', level: 'Comfortable', note: 'ES6+, DOM, browser APIs' },
      { name: 'HTML5', level: 'Working', note: 'Semantic structure and accessibility' },
      { name: 'CSS3', level: 'Working', note: 'Grid, Flexbox, custom properties, responsive design' }
    ]
  },
  {
    title: 'Machine Learning',
    caption: 'Applied through internship tasks, not just coursework.',
    items: [
      { name: 'scikit-learn', level: 'Working', note: 'Classification, regression, pipelines, cross-validation' },
      { name: 'XGBoost · LightGBM · CatBoost', level: 'Working', note: 'Gradient boosting with hyperparameter search' },
      { name: 'PyTorch', level: 'Comfortable', note: 'Autoencoders, sequence models' },
      { name: 'Pandas · NumPy', level: 'Working', note: 'Data preparation and feature engineering' },
      { name: 'Model evaluation', level: 'Working', note: 'Macro F1, ROC-AUC, R², MAPE, leaderboards' },
      { name: 'SHAP', level: 'Comfortable', note: 'Global feature attribution' }
    ]
  },
  {
    title: 'AI Systems',
    caption: 'Architecture and integration beyond a single model.',
    items: [
      { name: 'Multi-agent design', level: 'Comfortable', note: 'Agent contracts, conflict resolution, executive layers' },
      { name: 'Retrieval-augmented generation', level: 'Comfortable', note: 'Document ingestion, chunking, grounded answers' },
      { name: 'Generative AI', level: 'Comfortable', note: 'Prompt engineering, fine-tuning (DistilGPT2)' },
      { name: 'MLOps fundamentals', level: 'Comfortable', note: 'MLflow registry, drift monitoring, promotion gates' }
    ]
  },
  {
    title: 'Engineering and Tooling',
    caption: 'The parts that make a project runnable by someone else.',
    items: [
      { name: 'FastAPI · Streamlit', level: 'Working', note: 'Model serving and analysis dashboards' },
      { name: 'Git · GitHub', level: 'Working', note: 'Branching, pull requests, CI workflows' },
      { name: 'Docker', level: 'Comfortable', note: 'Containerised services and compose stacks' },
      { name: 'pytest', level: 'Comfortable', note: 'Unit and integration testing' },
      { name: 'SQL · PostgreSQL', level: 'Learning', note: 'Schema design, row-level security concepts' }
    ]
  }
];

/* ------------------------------------------------------------------
   EDUCATION & CERTIFICATIONS
   ------------------------------------------------------------------ */
export const education = [
  {
    degree: 'Bachelor of Science in Artificial Intelligence',
    institution: 'Abdul Wali Khan University Mardan',
    abbreviation: 'AWKUM',
    location: 'Mardan, Khyber Pakhtunkhwa, Pakistan',
    period: 'Expected graduation 2027',
    status: 'In progress',
    focus: ['Machine learning', 'Artificial intelligence', 'Data structures & algorithms', 'Software engineering']
  }
];

export const certifications = [
  {
    title: 'Introduction to Artificial Intelligence',
    issuer: 'IBM',
    platform: 'Coursera',
    date: 'January 2025',
    note: 'Foundations of AI — history, capabilities, ethics and applications.',
    verify: null
  },
  {
    title: 'Generative AI for Customer Support',
    issuer: 'IBM',
    platform: 'Coursera',
    date: 'January 2025',
    note: 'Applied generative AI for support workflows and automation.',
    verify: null
  },
  {
    title: 'Google AI Essentials',
    issuer: 'Google',
    platform: 'Coursera',
    date: 'January 2025',
    note: 'Practical AI usage, prompt design and responsible AI practice.',
    verify: null
  }
];

/* ------------------------------------------------------------------
   LANGUAGES & INTERESTS
   ------------------------------------------------------------------ */
export const languages = [
  { name: 'Pashto', level: 'Native', detail: 'First language' },
  { name: 'Urdu', level: 'C2', detail: 'Full professional and academic proficiency' },
  { name: 'English', level: 'B2 – C2', detail: 'Academic and technical communication' }
];

export const interests = [
  {
    title: 'Cricket analysis and strategy',
    text: 'Reading a match as a system of constraints — pitch conditions, field placement, over-by-over resource management — and asking why a decision was made rather than whether it worked. The same question I ask of a model.'
  }
];

export const navItems = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'work', label: 'Projects', index: '03' },
  { id: 'experience', label: 'Experience', index: '04' },
  { id: 'skills', label: 'Skills', index: '05' },
  { id: 'education', label: 'Education', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' }
];
