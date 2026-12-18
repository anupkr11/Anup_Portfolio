export const PROFILE = {
  name: "Anup Kumar",
  monogram: "AK",
  handle: "anupkr11",
  role: "Software Engineer",
  currentCompany: "zMed Healthcare",
  location: "Bengaluru, India",
  email: "anup94622@gmail.com",
  phone: "+91 8302985871",
  availability: "Software Engineer · Full-Stack, Distributed Systems & AWS",
  summary:
    "Software Engineer with 1+ year of experience building scalable full-stack applications, enterprise healthcare integrations, and AI-powered platforms. Focused on React, TypeScript, Node.js, Express, Python, AWS, and containerized microservices.",
  links: {
    github: "https://github.com/anupkr11",
    linkedin: "https://www.linkedin.com/in/anupkr11",
    leetcode: "https://leetcode.com/u/anup94622/",
    hackerrank: "https://www.hackerrank.com/profile/anup94622",
    repo: "https://github.com/anupkr11/Anup_Portfolio",
  },
};

export const RECRUITER_METRICS = [
  {
    value: "AWS + HL7",
    label: "Healthcare Microservices",
    detail: "zBox zero-touch onboarding & Blood Gas Analyzer TCP/IP sync",
  },
  {
    value: "500+ Users",
    label: "Distributed EdTech",
    detail: "Kafka, Redis leaderboards, WebRTC + Yjs rooms & Docker runner",
  },
  {
    value: "1,000+ / mo",
    label: "Civic & ML Platform",
    detail: "Express RBAC + Ridge regression cutting forecast MAE by 9.5%",
  },
  {
    value: "30% Fewer",
    label: "UI Defects Reduced",
    detail: "Across 5+ MERN apps & 10+ production REST APIs",
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "languages",
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Java", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: ["React.js", "Next.js", "Redux", "Redux Toolkit", "Tailwind CSS", "Bootstrap"],
  },
  {
    id: "backend",
    label: "Backend & Messaging",
    items: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "JWT Auth",
      "Apache Kafka",
      "Socket.IO",
      "WebRTC",
      "Microservices",
      "HL7 / TCP-IP",
    ],
  },
  {
    id: "databases",
    label: "Databases & Cache",
    items: ["MongoDB", "PostgreSQL", "Redis", "MariaDB", "Firebase", "SQL"],
  },
  {
    id: "cloud",
    label: "Cloud, DevOps & AI",
    items: [
      "AWS (EC2, S3, CloudWatch)",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "CI/CD",
      "Prometheus",
      "LangGraph",
      "Groq LLaMA 3.3",
    ],
  },
];

export const EXPERIENCES = [
  {
    id: "zmed",
    role: "Software Engineer",
    company: "zMed Healthcare",
    location: "Bengaluru, India",
    period: "Aug 2026 – Present",
    badge: "Current",
    summary:
      "Architecting zero-touch hospital device onboarding and medical diagnostic microservices deployed across AWS.",
    highlights: [
      "Developed and worked on zBox, a zero-touch configuration solution for securely onboarding devices and transferring device data to hospital networks with minimal manual intervention.",
      "Building a dedicated Blood Gas Analyzer Integration Microservice using HL7 messaging and TCP/IP communication to collect diagnostic data from medical devices and synchronize results with the healthcare platform.",
      "Managed and deployed Dockerized microservices on AWS (EC2, S3, CloudWatch) behind Nginx across Prod, UAT, and Dev environments.",
    ],
    stack: ["Node.js", "HL7", "TCP/IP", "Microservices", "AWS EC2 / S3 / CloudWatch", "Docker", "Nginx"],
  },
  {
    id: "almabetter",
    role: "Full Stack Engineer Trainee",
    company: "AlmaBetter",
    location: "Remote",
    period: "Oct 2025 – Aug 2026",
    badge: "Full-Stack",
    summary:
      "Led end-to-end development of 5+ MERN applications with JWT/RBAC security and AI-assisted delivery workflows.",
    highlights: [
      "Expanded scope to lead the development of 5+ full-stack web applications using the MERN stack, featuring responsive UIs, JWT authentication, RBAC, and AI-assisted workflows.",
      "Reduced recurring UI defects by 30% through performance profiling and code refactoring with Redux and AI coding tools.",
      "Designed and integrated 10+ RESTful APIs to streamline frontend-to-backend data flow in Agile development sprints.",
    ],
    stack: ["React.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "JWT", "RBAC"],
  },
];

export const EDUCATION = {
  institution: "Vellore Institute of Technology, Bhopal, India",
  degree: "B.Tech in Computer Science and Engineering",
  period: "2020 – 2024",
  score: "CGPA: 8.49 / 10",
};

export const CERTIFICATIONS = [
  {
    title: "Full Stack Software Engineering with AI",
    issuer: "AlmaBetter",
    year: "2026",
    detail: "500+ hr program covering system design, algorithms, and full-stack application development.",
    url: "https://ab-public-bucket-prod.s3.ap-south-1.amazonaws.com/certificates/dev/9b6f3117-ff6a-4299-be03-df50951fd6b2.pdf",
  },
  {
    title: "META Front-End Developer Certificate",
    issuer: "Coursera",
    year: "2023",
    detail: "Production projects built with React, modern JavaScript, and responsive UI engineering.",
    url: "https://drive.google.com/file/d/1XmchOhMmV4ihMGiaOxQEZxANLtRvHlZ8/view?usp=sharing",
  },
  {
    title: "Google Cloud Facilitator Program",
    issuer: "Google Cloud",
    year: "2022",
    detail: "Hands-on labs across Google Cloud services, IAM access management, and deployments.",
    url: "https://www.skills.google/public_profiles/bac1ac9d-089c-4c35-8b89-46907cc78851",
  },
];

export const SYSTEMS = [
  {
    slug: "zbox-hl7",
    code: "SYS-01",
    title: "zBox & HL7 Analyzer Pipeline",
    domain: "Healthcare · Production",
    period: "Aug 2026 – Present",
    tagline: "Zero-touch device onboarding & real-time HL7 over TCP/IP medical telemetry on AWS.",
    problem:
      "Hospital clinical networks require manual on-site configuration to onboard diagnostic hardware, delaying blood gas diagnostic sync and increasing operational overhead.",
    architecture: [
      "zBox edge module automates zero-touch provisioning and encrypted device data handoff into hospital networks.",
      "Dedicated Blood Gas Analyzer Integration Microservice listens on TCP/IP sockets and parses HL7 diagnostic frames.",
      "Synchronized patient/device payloads flow into the core zMed Healthcare platform across isolated Dev, UAT, and Prod tiers.",
      "Containerized with Docker behind Nginx reverse proxies on AWS EC2 with S3 storage and CloudWatch observability.",
    ],
    metrics: [
      { label: "Protocol", value: "HL7 / TCP-IP" },
      { label: "Cloud", value: "AWS EC2 / S3" },
      { label: "Runtime", value: "Docker + Nginx" },
      { label: "Environments", value: "Prod / UAT / Dev" },
    ],
    stack: ["Node.js", "HL7 Messaging", "TCP/IP", "Docker", "Nginx", "AWS EC2", "S3", "CloudWatch"],
    schematicType: "zmed",
    isCompanyWork: true,
  },
  {
    slug: "edulearn",
    code: "SYS-02",
    title: "EduLearn",
    domain: "Distributed EdTech · Full-Stack",
    period: "Mar 2026",
    tagline:
      "MERN coding & e-learning platform for 500+ learners with Kafka, Redis leaderboards, WebRTC + Yjs study rooms, and sandboxed Docker execution.",
    problem:
      "Standard LMS portals lack isolated code execution, real-time multiplayer collaboration, and race-condition-safe reward scoring.",
    architecture: [
      "Isolated Docker containers execute user code submissions safely with enforced CPU/memory limits while Prometheus tracks API latency.",
      "Unique MongoDB reward constraints prevent duplicate points while Apache Kafka streams events into Redis leaderboards and Socket.IO alerts.",
      "Four-person study rooms combine WebRTC video/audio, shared whiteboards, and CRDT collaborative code editing via Yjs.",
      "Adaptive interview question engine tailors follow-ups based on each learner's submitted answers.",
    ],
    metrics: [
      { label: "Scale", value: "500+ Learners" },
      { label: "Event Bus", value: "Kafka + Redis" },
      { label: "Collab", value: "WebRTC + Yjs" },
      { label: "Sandbox", value: "Docker + Prom" },
    ],
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Apache Kafka",
      "Redis",
      "Socket.IO",
      "WebRTC",
      "Docker",
      "Prometheus",
    ],
    liveUrl: "https://edu-tech-alpha-two.vercel.app/",
    repoUrl: "https://github.com/anupkr11/EduTech",
    backendRepoUrl: "https://github.com/anupkr11/EduTech_Backend",
    schematicType: "edulearn",
  },
  {
    slug: "wildlifeguard",
    code: "SYS-03",
    title: "WildlifeGuard",
    domain: "Civic Tech & ML Forecasting",
    period: "Dec 2025",
    tagline:
      "Conservation platform serving 1,000+ monthly users with staff RBAC evidence review and Ridge regression weekly incident forecasting.",
    problem:
      "Conservation teams needed verified field incident triage with strict reviewer/admin separation plus reliable weekly response-volume forecasting.",
    architecture: [
      "Added public incident reporting backed by a private staff review dashboard for verifying submitted evidence and tracking open cases.",
      "Enforced strict RBAC in Express.js so reviewers verify/reject reports while only administrators resolve verified cases.",
      "Merged 5,310 NYC Parks animal response records with Open-Meteo weather data to train a seasonal Ridge regression forecaster.",
      "Achieved 3.62 MAE vs 4.00 for a 4-week rolling baseline over 51 held-out test weeks (-9.5% error reduction).",
    ],
    metrics: [
      { label: "Monthly Traffic", value: "1,000+ Users" },
      { label: "Dataset", value: "5,310 Records" },
      { label: "Forecast MAE", value: "3.62 vs 4.00" },
      { label: "Error Reduction", value: "-9.5% MAE" },
    ],
    stack: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Open-Meteo API",
      "Ridge ML",
    ],
    liveUrl: "https://wildlife-guard-6rmu.vercel.app/",
    repoUrl: "https://github.com/anupkr11/WildlifeGuard_",
    backendRepoUrl: "https://github.com/anupkr11/WildlifeGuard-backend",
    schematicType: "wildlifeguard",
  },
  {
    slug: "auratrip-ai",
    code: "SYS-04",
    title: "AuraTrip AI",
    domain: "Multi-Agent AI · MERN",
    period: "Jul 2026",
    tagline:
      "Autonomous 4-agent LangGraph travel planner streaming live AviationStack flights and Tavily hotel search via Groq LLaMA 3.3 70B.",
    problem:
      "Single-shot LLM travel planners hallucinate live transit availability and trap users behind long blocking responses.",
    architecture: [
      "LangGraph state machine coordinates 4 specialized nodes: Flight Search, Hotel Discovery, Itinerary Planner, and Final Synthesis.",
      "Integrates live AviationStack flight schedules and Tavily AI web search grounded into Groq LLaMA 3.3 70B inference.",
      "Streams incremental progress to React via Server-Sent Events (SSE) with MongoDB Atlas session persistence and Cypress E2E tests.",
    ],
    metrics: [
      { label: "Orchestration", value: "4 Agents" },
      { label: "LLM", value: "Groq 70B" },
      { label: "Streaming", value: "REST + SSE" },
      { label: "Testing", value: "Cypress E2E" },
    ],
    stack: [
      "React 18",
      "Node.js",
      "Express.js",
      "MongoDB",
      "LangGraph",
      "Groq LLaMA 3.3",
      "AviationStack",
      "Tavily AI",
      "Cypress",
    ],
    liveUrl: "https://aura-trip-ai.vercel.app/",
    repoUrl: "https://github.com/anupkr11/AuraTrip-AI",
    backendRepoUrl: "https://github.com/anupkr11/AuraTrip-AI_Backend",
    schematicType: "auratrip",
  },
  {
    slug: "apna-platform",
    code: "SYS-05",
    title: "ApnaPlatform & TalentTracker",
    domain: "Realtime & RBAC Systems",
    period: "2023 – 2026",
    tagline:
      "Peer interview practice rooms with Firebase Realtime DB (-50% join conflicts) and 3-tier RBAC placement readiness tracking.",
    problem:
      "Students practicing technical interviews lacked low-conflict peer matching and unified tracking across mentors and placement coordinators.",
    architecture: [
      "ApnaPlatform matches 2–4 domain peers into structured practice rooms backed by Firebase Auth and Realtime Database presence locks (-50% conflicts).",
      "TalentTracker extends campus prep with Student, Mentor, and Admin RBAC dashboards tracking OA rounds, skill gaps, and readiness.",
    ],
    metrics: [
      { label: "Join Conflicts", value: "-50%" },
      { label: "Room Cap", value: "2–4 Peers" },
      { label: "Access Control", value: "3-Tier RBAC" },
      { label: "Realtime Sync", value: "Firebase DB" },
    ],
    stack: ["React.js", "Firebase Auth", "Realtime DB", "Node.js", "Express.js", "MongoDB", "RBAC"],
    liveUrl: "https://talent-tracker-theta.vercel.app/login",
    repoUrl: "https://github.com/anupkr11/ApnaPlatform",
    schematicType: "apna",
  },
];
