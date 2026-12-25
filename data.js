// ============================================================================
// Resume Data — Dan Li T. Gozo (Back-End Developer)
// Edit your info here to update both the live website and the Print/PDF sheet.
// ============================================================================

const RESUME_DATA = {
  profile: {
    handle: "LarpKing",
    username: "LarpKing",
    discord: "@serienen",
    brandLeft: "Dan",
    brandRight: "Gozo",
    name: "Dan Li T. Gozo",
    initials: "DG",
    role: "Back-End Developer",
    tagline: "Python, Java, TypeScript, Express.js, SQLite, Docker, GCP & AI Systems",
    heroSubtitle:
      "A Back-End Developer & UP Diliman Mechanical Engineering student building live backend simulators, serverless systems, APIs, and AI-powered tools.",
    aboutHighlight: "Build & Engineer",
    aboutHeadlineBefore: "I",
    aboutHeadlineAfter: "reliable back-end & AI systems",
    summary:
      "Analytical Mechanical Engineering sophomore at the University of the Philippines Diliman and graduate of Philippine Science High School – Bicol Region Campus (Batch 2025). Combining strong engineering fundamentals with back-end and AI skills across Python, Java, TypeScript, Express.js, SQLite, Docker, Google Cloud (GCP), PyTorch, and LLM APIs/Ollama — plus secure data evaluation experience from a Philippine Space Agency (PhilSA) internship.",
    location: "Katipunan, Quezon City, Philippines",
    timezone: "Asia/Manila",
    availability: "Open to Back-End Dev, AI Trainer & Technical Roles",
    email: "gozodanli095@gmail.com",
    phone: "09274315595",
    website: "dan345man.github.io",
    lastUpdated: "Dec 2026",
    heroImage: "assets/hero-dev.jpg",
    portraitImage: "assets/avatar.jpg?v=2",
    stats: [
      { value: "UP Diliman", label: "BS Mech Eng" },
      { value: "Batch 2025", label: "Philippine Science High School – Bicol Region Campus" },
      { value: "PhilSA", label: "Space Tech Intern" },
      { value: "Back-End & AI", label: "Python · Java · TS" },
    ],
    links: [
      { label: "gozodanli095@gmail.com", shortLabel: "Email", type: "email", value: "gozodanli095@gmail.com" },
      { label: "GitHub", shortLabel: "GitHub", type: "github", url: "https://github.com/dan345man" },
      { label: "LinkedIn", shortLabel: "LinkedIn", type: "linkedin", url: "https://www.linkedin.com/in/danligozo/" },
      { label: "Discord (@serienen)", shortLabel: "Discord", type: "discord", value: "@serienen" },
    ],
  },

  experience: [
    {
      period: "2023 — PRESENT",
      location: "Quezon City / Remote",
      role: "Independent Tech Specialist",
      company: "Freelance",
      companyUrl: "#em-contact",
      summary:
        "Independent hardware/software troubleshooting, diagnostics, and end-to-end client technical support.",
      bullets: [
        "Diagnosed and repaired <strong>hardware and software faults</strong> across a wide range of smartphone and laptop models.",
        "Managed <strong>client communications</strong>, component parts sourcing, and transparent budget estimations independently.",
      ],
      stack: ["Troubleshooting", "Hardware", "Software Diagnostics", "Client Ops"],
    },
    {
      period: "JULY 2022",
      location: "Remote / Hybrid",
      role: "Space Security Technology Division Intern",
      company: "Philippine Space Agency (PhilSA)",
      companyUrl: "https://philsa.gov.ph",
      summary:
        "Supported space security researchers with technical data evaluation, secure digital handling, and documentation.",
      bullets: [
        "Assisted researchers in evaluating <strong>space security data</strong> and technical documentation.",
        "Collaborated in a remote/hybrid team environment, practicing <strong>secure digital data handling</strong>.",
        "Gained hands-on exposure to <strong>advanced aerospace concepts</strong> and formal technical report writing.",
      ],
      stack: ["Data Evaluation", "Technical Research", "Security Protocols", "Documentation"],
    },
  ],

  education: [
    {
      title: "B.S. in Mechanical Engineering",
      sub: "University of the Philippines Diliman",
      meta: "August 2025 — Present",
      bullets: [],
    },
    {
      title: "Philippine Science High School – Bicol Region Campus",
      sub: "Batch 2025 · Advanced Electives: Engineering (Aug 2022 – May 2023), Robotics (Aug 2023 – May 2024), Design and Make Technologies (Aug 2024 – May 2025)",
      meta: "August 2019 — June 2025 · Batch 2025",
      bulletsLabel: "Advanced Electives",
      bullets: [
        "Engineering Elective (August 2022 – May 2023)",
        "Robotics Elective (August 2023 – May 2024)",
        "Design and Make Technologies (August 2024 – May 2025)",
      ],
    },
  ],

  projects: [
    {
      name: "BitRoute",
      year: "2026",
      metric: "Live · Deployed",
      tag: "Back-End Simulator",
      ctaLabel: "Live Demo",
      description:
        "An interactive 2D backend builder game and live simulator where you wire, stress-test, and debug backend pipelines — built with Express.js, TypeScript, SQLite (WASM), and Docker.",
      stack: ["TypeScript", "Express.js", "SQLite", "Docker"],
      repoUrl: "https://github.com/dan345man/Simulate-Backend",
      liveUrl: "https://p01--simulate-backend--gqjrhcmf4zb9.code.run",
    },
    {
      name: "Secure Serverless Messaging & Payments",
      year: "2026",
      metric: "In Progress",
      tag: "Security & Serverless",
      ctaLabel: "In Development",
      description:
        "Currently building a secure serverless platform for messaging and payments.",
      stack: ["TypeScript", "Serverless", "SQLite", "Secure Data Handling"],
      repoUrl: "#em-contact",
      liveUrl: "#em-contact",
    },
    {
      name: "Pixel-Knight",
      year: "2026",
      metric: "Open Source",
      tag: "2D Pixel Game",
      ctaLabel: "View Repo",
      description:
        "A retro 2D pixel-art action game built with JavaScript.",
      stack: ["JavaScript", "Game Logic", "GitHub"],
      repoUrl: "https://github.com/dan345man/Pixel-Knight",
      liveUrl: "https://github.com/dan345man/Pixel-Knight",
    },
  ],

  skillIcons: [
    { id: "python", label: "Python", category: "Dev Language" },
    { id: "java", label: "Java", category: "Dev Language" },
    { id: "ts", label: "TypeScript", category: "Dev Language" },
    { id: "js", label: "JavaScript", category: "Dev Language" },
    { id: "express", label: "Express.js", category: "Back-End Framework" },
    { id: "sqlite", label: "SQLite", category: "Database" },
    { id: "docker", label: "Docker", category: "Containers" },
    { id: "gcp", label: "Google Cloud", category: "Cloud Infra" },
    { id: "pytorch", label: "PyTorch", category: "Deep Learning" },
    { id: "ml", label: "Scikit-learn", category: "Machine Learning" },
    { id: "llm", label: "LLM APIs / Ollama", category: "AI Stack" },
    { id: "git", label: "Git & GitHub", category: "Version Control" },
  ],

  skills: [
    {
      category: "Dev Languages",
      items: ["Python", "Java", "JavaScript", "TypeScript", "HTML5"],
    },
    {
      category: "Technical Skill Sets",
      items: [
        "Express.js",
        "SQLite",
        "Docker",
        "Google Cloud (GCP)",
        "Secure Data Handling",
        "Code Verification",
        "Data Evaluation",
        "Technical Research",
        "Robotic Kinematics",
        "Circuit Design",
        "3D Prototyping",
      ],
    },
    {
      category: "Dev Apps & Tools",
      items: [
        "VS Code",
        "Antigravity",
        "Git",
        "GitHub",
        "AutoCAD",
        "Figma",
        "Google Workspace",
        "MS Excel",
        "Notion",
        "Slack",
        "Zoom",
      ],
    },
    {
      category: "AIs & ML Stack",
      items: [
        "PyTorch",
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "OpenAI / Gemini / Claude API",
        "Ollama (Local LLMs)",
      ],
    },
  ],

  competitions: [
    {
      meta: "2024 · PICC, Pasay City",
      title: "National Youth Science & Tech Innovation Week (NYSTIF)",
      sub: "Exhibitor — Presented an advanced science & engineering project to hundreds of delegates and translated complex technical concepts for the public.",
      tag: "NYSTIF 2024",
      url: "#em-contact",
    },
    {
      meta: "2023 · National Competitor",
      title: "3rd Creotec National MakeX Robotics Competition",
      sub: "Co-designed, programmed, and calibrated an autonomous target-driven robot, debugging code and mechanical faults under tight time constraints.",
      tag: "MAKEX ROBOTICS",
      url: "#em-contact",
    },
    {
      meta: "2022 · Albay, Philippines",
      title: "Regional Science & Technology Week (RSTW)",
      sub: "Exhibitor — Selected to showcase high school STEM innovations and working engineering prototypes to regional stakeholders.",
      tag: "RSTW 2022",
      url: "#em-contact",
    },
  ],
};
