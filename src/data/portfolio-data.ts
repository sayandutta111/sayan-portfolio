export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "Enterprise & CRM" | "AI & Real-Time" | "Health & Travel";
  period: string;
  company: string;
  role: string;
  image: string;
  tech: string[];
  summary: string;
  features: string[];
  architecture: string[];
  metrics: { label: string; value: string }[];
  featured?: boolean;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  description: string;
  highlights: string[];
  techStack: string[];
  projectsWorkedOn?: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level: string;
    experience: string;
    icon: string;
    highlight: string;
    status?: "Production Verified" | "Practical Study";
  }[];
}

export interface LearningFocus {
  title: string;
  disclaimer: string;
  items: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Sayan Dutta",
    title: "Full-Stack Developer / Backend-Focused Engineering",
    experienceYears: "4+",
    email: "sayandutta83@gmail.com",
    phone: "+91 8906367874",
    location: "Kolkata, India",
    availability: "Available for Full-Stack & Backend-Focused Roles (Remote / Hybrid / On-site)",
    bio: "Full-Stack Developer with 4+ years of experience building web applications and business workflows across enterprise, travel, healthcare, real-estate, and productivity domains. Experienced in React.js, Next.js, JavaScript, Node.js, Express.js, MongoDB, REST API integration, authentication, and role-based access control—while developing backend, cloud, and architecture skills through practical learning in PostgreSQL, Prisma ORM, Docker, Redis, Kafka, RabbitMQ, AWS, system design, microservices, and Generative AI.",
    social: {
      github: "https://github.com/sayandutta111",
      linkedin: "https://linkedin.com",
      email: "mailto:sayandutta83@gmail.com",
      phone: "tel:+918906367874",
    },
    stats: [
      { label: "Years of Experience", value: "4+" },
      { label: "Production Systems", value: "10+" },
      { label: "Core Stack", value: "MERN+" },
      { label: "Code Quality & Uptime", value: "99.9%" },
    ],
  },

  skills: [
    {
      category: "Frontend Engineering",
      description: "Modern component architectures, SSR/SSG rendering, and responsive UI systems",
      skills: [
        { name: "React.js", level: "Expert", experience: "4+ yrs", icon: "Code2", highlight: "Custom hooks, reusable components, SPA & dashboard architecture" },
        { name: "Next.js (App Router)", level: "Advanced", experience: "3+ yrs", icon: "Globe", highlight: "SSR, lazy loading, API Routes, Server Components" },
        { name: "JavaScript (ES6+)", level: "Expert", experience: "4+ yrs", icon: "Zap", highlight: "Async/await, closures, modular patterns, functional helpers" },
        { name: "TypeScript", level: "Advanced", experience: "3+ yrs", icon: "FileCode2", highlight: "Strict type safety, generics, shared API & UI contracts" },
        { name: "HTML5 & CSS3", level: "Expert", experience: "4+ yrs", icon: "Layout", highlight: "Semantic markup, CSS Grid, Flexbox, responsive interfaces" },
        { name: "Tailwind CSS", level: "Advanced", experience: "3+ yrs", icon: "Palette", highlight: "Design systems, responsive layouts, accessible dark UI" },
        { name: "Angular", level: "Intermediate", experience: "1 yr", icon: "Layers", highlight: "RxJS streams, Dependency Injection, Services, Modules" },
      ],
    },
    {
      category: "Backend, Auth & Architecture",
      description: "REST APIs, role-based access control, and system design foundations",
      skills: [
        { name: "Node.js", level: "Advanced", experience: "4+ yrs", icon: "Server", highlight: "Asynchronous I/O, streams, API services, CRUD pipelines" },
        { name: "Express.js", level: "Advanced", experience: "4+ yrs", icon: "Cpu", highlight: "API structuring, middleware chains, validation & routing" },
        { name: "REST APIs & API Design", level: "Expert", experience: "4+ yrs", icon: "Network", highlight: "Resource design, pagination, filtering, error handling" },
        { name: "Next.js API Routes", level: "Advanced", experience: "3+ yrs", icon: "Workflow", highlight: "Server handlers, BFF orchestration, session integration" },
        { name: "JWT, NextAuth & RBAC", level: "Expert", experience: "3+ yrs", icon: "ShieldCheck", highlight: "Authentication, authorization & multi-tier role permissions" },
        { name: "System Design & Microservices", level: "Fundamentals", experience: "Study", icon: "Boxes", highlight: "Scalability trade-offs, microservices & API architecture concepts", status: "Practical Study" },
        { name: "Generative AI Concepts", level: "Fundamentals", experience: "Study", icon: "Sparkles", highlight: "Streaming LLM interfaces & Generative AI integration patterns", status: "Practical Study" },
      ],
    },
    {
      category: "Databases, ORM & Messaging",
      description: "Production NoSQL pipelines paired with relational & messaging study",
      skills: [
        { name: "MongoDB & Mongoose", level: "Advanced", experience: "4+ yrs", icon: "Database", highlight: "Schema design, indexing, aggregation pipelines & bulkWrite" },
        { name: "PostgreSQL & SQL", level: "Fundamentals", experience: "Study", icon: "Database", highlight: "Schema modelling, relations, transactions & database constraints", status: "Practical Study" },
        { name: "Prisma ORM", level: "Fundamentals", experience: "Study", icon: "Boxes", highlight: "Relational schemas, typed CRUD queries, transactions & relations", status: "Practical Study" },
        { name: "Redis", level: "Fundamentals", experience: "Study", icon: "Zap", highlight: "Caching workflows, TTL concepts & session storage", status: "Practical Study" },
        { name: "Apache Kafka & RabbitMQ", level: "Fundamentals", experience: "Study", icon: "Workflow", highlight: "Asynchronous messaging concepts & event-driven patterns", status: "Practical Study" },
      ],
    },
    {
      category: "State & Libraries",
      description: "Predictable client state, data fetching, caching, and dynamic form validation",
      skills: [
        { name: "Zustand", level: "Expert", experience: "2+ yrs", icon: "Zap", highlight: "Modular stores, transient updates, clean state synchronization" },
        { name: "Redux & Redux-Saga", level: "Advanced", experience: "3+ yrs", icon: "RefreshCw", highlight: "Predictable state container, generator-based side-effect handling" },
        { name: "React Hook Form", level: "Advanced", experience: "3+ yrs", icon: "CheckSquare", highlight: "Dynamic forms, uncontrolled performance & schema validation" },
        { name: "SWR & Axios", level: "Advanced", experience: "3+ yrs", icon: "DownloadCloud", highlight: "Stale-while-revalidate caching, interceptors & API clients" },
        { name: "Webpack & RxJS", level: "Advanced", experience: "3+ yrs", icon: "Activity", highlight: "Module bundling, code splitting & reactive observable pipelines" },
      ],
    },
    {
      category: "Cloud, DevOps & Integrations",
      description: "Cloud & container fundamentals alongside production third-party SDKs",
      skills: [
        { name: "Git, GitHub & GitLab", level: "Expert", experience: "4+ yrs", icon: "GitBranch", highlight: "Branching strategies, code reviews, release & CI workflows" },
        { name: "Docker & Docker Compose", level: "Fundamentals", experience: "Study", icon: "Package", highlight: "Containerized dev environments & multi-service orchestration", status: "Practical Study" },
        { name: "AWS Fundamentals", level: "Fundamentals", experience: "Study", icon: "Globe", highlight: "Core cloud computing, storage & deployment architecture concepts", status: "Practical Study" },
        { name: "Razorpay & Zoom Video SDK", level: "Advanced", experience: "1 yr", icon: "CreditCard", highlight: "Payment checkout webhooks & live tele-consultation video flows" },
        { name: "Google Analytics & GTM", level: "Advanced", experience: "2+ yrs", icon: "BarChart3", highlight: "Custom event tracking, analytics & conversion funnels" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "chatsphere",
      title: "ChatSphere — Real-Time Messaging Platform",
      subtitle: "Session-authenticated 1-on-1 & group chat with Socket.IO, Redis & MongoDB",
      category: "AI & Real-Time",
      period: "12/2026",
      company: "Independent Project",
      role: "Full-Stack Architect & Developer",
      image: "/chatsphere-preview.png",
      liveUrl: "https://chatsphere-silk-theta.vercel.app",
      githubUrl: "https://github.com/sayandutta111/chatsphere",
      tech: [
        "Next.js 16",
        "TypeScript",
        "Tailwind CSS",
        "Zustand",
        "Node.js",
        "Express 5",
        "Socket.IO",
        "MongoDB",
        "Redis",
        "Multer",
      ],
      summary:
        "Engineered a full-stack real-time messaging platform featuring HTTP-only Redis session auth, direct & group conversations, multi-tab presence, typing indicators, read receipts, and file/image attachments.",
      features: [
        "Stateful HTTP-only cookie authentication via express-session + connect-redis shared with Socket.IO handshakes",
        "Multi-tab online/offline presence tracking, throttled typing indicators, and delivery vs. read receipts",
        "Group chats with admin-only member management, group renaming, soft message deletion, and paginated history",
        "Image/PDF attachments via Multer with MIME/5MB validation, upload progress, and clickable toast notifications",
      ],
      architecture: [
        "Dual-room Socket.IO broadcasting (conversation:<id> + personal user:<id>) for instant updates across active & background chats",
        "MongoDB compound indexes and single-query $match/$group aggregation eliminating N+1 unread count queries",
        "Modular 5-store Zustand state architecture with automatic reconnect catch-up and Vercel + Render Blueprint deployment",
      ],
      metrics: [
        { label: "Auth Model", value: "Redis Session" },
        { label: "E2E QA Suite", value: "10/10 Pass" },
        { label: "Sync Latency", value: "Real-Time" },
      ],
      featured: true,
    },
    {
      id: "ticketstream-mern",
      title: "TicketStream — High-Throughput CSV Engine",
      subtitle: "Streaming MERN pipeline ingesting and sorting 800,000+ tickets in ~3.26s",
      category: "Enterprise & CRM",
      period: "09/2026",
      company: "Independent Project",
      role: "Full-Stack MERN Developer",
      image: "/ticketstream-preview.png",
      liveUrl: "https://ticketstream-mern.onrender.com",
      tech: [
        "MongoDB",
        "Express.js",
        "React 18",
        "Node.js",
        "Vite",
        "Mongoose",
        "Multer",
        "SSE",
        "CSV Streams",
      ],
      summary:
        "Built a high-performance MERN stack ingestion and analytics engine capable of streaming, uniquely coding, sorting, and bulk-writing 800,000 ticket records under 100MB RAM with live SSE progress.",
      features: [
        "Streaming CSV ingestion pipeline using Node.js streams with pause/resume backpressure keeping memory under 100MB",
        "Deterministic unique alphanumeric ticket code generator verified across 800,000 records with zero duplicate collisions",
        "Live Server-Sent Events (SSE) streaming percentage progress, ingestion throughput (rec/s), and ETA to the React dashboard",
        "Interactive paginated explorer with debounced search, priority/status filtering, and O(log N) sequence ordering",
      ],
      architecture: [
        "Batched MongoDB bulkWrite (5,000 rows/batch, ordered: false) with compound indexing on sequenceIndex and ticketCode",
        "Graceful duplicate key (11000) isolation and zero-config in-memory fallback when local MongoDB is inactive",
        "Pure ES6+/JSX architecture using React 18 + Vite + Express + Axios with Multer CSV upload handling",
      ],
      metrics: [
        { label: "Throughput", value: "245k+ rec/s" },
        { label: "800k Ingest", value: "~3.26s" },
        { label: "Peak RAM", value: "<100 MB" },
      ],
      featured: true,
    },
    {
      id: "enterprise-crm",
      title: "Enterprise Multi-Module CRM",
      subtitle: "Full-scale corporate operational suite with RBAC and dynamic workflows",
      category: "Enterprise & CRM",
      period: "04/2026 – 11/09/2026",
      company: "Pixel Solutionz",
      role: "Lead Full-Stack Developer",
      image: "/crm-preview.jpg",
      tech: ["MongoDB", "Express.js", "React.js", "Next.js", "Node.js", "TypeScript", "JWT", "NextAuth", "REST APIs"],
      summary:
        "Developed and maintained an enterprise CRM covering employee management, IT hardware/software assets, attendance, leaves, timesheets, holidays, audits, and administrative reporting.",
      features: [
        "End-to-end CRUD pipelines with fine-grained role-based permission control (Admin, Manager, Employee)",
        "Dynamic high-performance data tables with multi-field search, multi-column sorting, and server-side pagination",
        "Secure JWT authentication and NextAuth session synchronization across client and server layers",
        "Interactive dashboard analytics for leave approvals, timesheet audits, and hardware inventory tracking",
      ],
      architecture: [
        "Modular React component library with decoupled business logic via custom hooks",
        "Express & Node.js REST API layer with rate limiting, payload sanitization, and structured error boundaries",
        "MongoDB indexing strategies for rapid aggregation of timesheets and attendance data",
      ],
      metrics: [
        { label: "Core Modules", value: "8+" },
        { label: "Role Hierarchy", value: "Multi-Tier" },
        { label: "Data Integrity", value: "100%" },
      ],
      featured: true,
    },
    {
      id: "ai-chat",
      title: "Conversational AI Chat Engine",
      subtitle: "High-performance generative AI interface with typewriter streaming markdown",
      category: "AI & Real-Time",
      period: "07/2025 – 08/2025",
      company: "Pixel Solutionz",
      role: "Application Developer",
      image: "/ai-chat-preview.jpg",
      tech: ["Next.js", "React.js", "Node.js", "TypeScript", "Zustand", "Markdown Rendering", "REST APIs"],
      summary:
        "Engineered an AI-powered conversational web application with real-time API streaming, responsive markdown code syntax rendering, and chat session persistence.",
      features: [
        "Typewriter-style real-time markdown streaming effect for human-like conversational responsiveness",
        "Zustand-powered state management with intelligent message deduplication preventing ghost render loops",
        "Code syntax highlighting with one-click copy, collapsible history drawer, and conversation export",
        "Node.js/REST backend orchestrating message queues and payload delivery with minimal latency",
      ],
      architecture: [
        "Chunk-based token parsing pipeline updating React DOM without triggering re-render cascades",
        "Zustand slice pattern separating UI interaction state, active chat context, and message histories",
        "Resilient fallback retry mechanism for interrupted stream requests",
      ],
      metrics: [
        { label: "Stream Latency", value: "<120ms" },
        { label: "Zero Duplicates", value: "Verified" },
        { label: "State Overhead", value: "Minimal" },
      ],
      featured: true,
    },
    {
      id: "nutrition-tracker",
      title: "Nutrition & Calorie Tracker Suite",
      subtitle: "Dynamic health tracking portal with instant nutrient computation",
      category: "Health & Travel",
      period: "05/2025 – 01/2026",
      company: "Pixel Solutionz",
      role: "Application Developer",
      image: "/nutrition-preview.jpg",
      tech: ["Next.js", "Node.js", "TypeScript", "REST APIs", "Zustand", "Tailwind CSS"],
      summary:
        "Engineered a comprehensive calorie and nutrition monitoring application featuring food logging, live calorie metrics, macro-nutrient targets, and interactive dashboard views.",
      features: [
        "Interactive food log with instantaneous macro calculations (Carbohydrates, Protein, Fat, Net Calories)",
        "Zustand client-side state caching with zero lag even with hundreds of daily meal logs",
        "Node.js-backed REST API providing real-time nutritional database lookups and caloric benchmarks",
        "Visual circular progress gauges and historical adherence charts for goal monitoring",
      ],
      architecture: [
        "Optimistic UI updates for immediate feedback on item additions and deletions",
        "Memoized calculation pipelines reducing JavaScript execution overhead during food list changes",
        "Responsive, mobile-first design system built with custom modern Tailwind utilities",
      ],
      metrics: [
        { label: "Calc Latency", value: "Instant" },
        { label: "Client Cache", value: "Zustand" },
        { label: "UI Response", value: "60 FPS" },
      ],
      featured: true,
    },
    {
      id: "telehealth-platform",
      title: "Telehealth & Therapy Platform",
      subtitle: "Healthcare booking platform with Razorpay and Zoom video call integration",
      category: "Health & Travel",
      period: "01/2023 – 09/2023",
      company: "Pixel Solutionz",
      role: "Application Developer",
      image: "/telehealth-preview.jpg",
      tech: ["Angular", "HTML5", "CSS3", "Redux", "Webpack", "RxJS", "Razorpay", "Zoom SDK", "GTM"],
      summary:
        "Constructed a multi-role digital therapy and healthcare platform featuring calendar appointment scheduling, secure video tele-consultations, and integrated payments.",
      features: [
        "Interactive appointment booking calendar connecting patients with accredited therapists and physicians",
        "Direct Razorpay payment gateway integration with verified server-side transaction confirmations",
        "Embedded Zoom video consultation sessions with encrypted meeting access and real-time alerts",
        "Comprehensive admin, therapist, and patient dashboards with Google Analytics and Tag Manager analytics",
      ],
      architecture: [
        "Reactive RxJS stream patterns managing real-time slot availability and checkout transitions",
        "Decoupled state architecture using Redux for multi-step consultation bookings",
        "Strict medical appointment access controls and automated session link generation",
      ],
      metrics: [
        { label: "Payment Success", value: "99.8%" },
        { label: "Consultations", value: "Video-Ready" },
        { label: "Analytics", value: "GTM + GA" },
      ],
      featured: true,
    },
    {
      id: "visitor-management",
      title: "Enterprise Visitor Management System",
      subtitle: "Enterprise visitor tracking, host coordination, and automated approvals",
      category: "Enterprise & CRM",
      period: "01/2026 – 05/2026",
      company: "Pixel Solutionz",
      role: "Application Developer",
      image: "/crm-preview.jpg",
      tech: ["Next.js", "Node.js", "TypeScript", "NextAuth", "SWR", "REST APIs", "API Routes"],
      summary:
        "Developed corporate visitor request and check-in workflows, host approvals, digital visitor pass generation, and role-based administrative control.",
      features: [
        "NextAuth session management orchestrating host approvals, gatekeeper check-ins, and security logs",
        "SWR client-side data fetching with real-time revalidation and background caching",
        "Next.js server-side API routes handling badge generation, identity verification, and audit trails",
      ],
      architecture: [
        "Edge-compatible API handlers processing time-sensitive check-in events",
        "Optimized database queries for instant badge scanning and log verification",
      ],
      metrics: [
        { label: "Check-in Flow", value: "<15s" },
        { label: "Data Caching", value: "SWR" },
      ],
    },
    {
      id: "issue-management",
      title: "Collaborative Issue & Bug Tracker",
      subtitle: "Real-time task pipelines, kanban workflow, and issue discussion chat",
      category: "AI & Real-Time",
      period: "04/2025 – 06/2025",
      company: "Pixel Solutionz",
      role: "Application Developer",
      image: "/ai-chat-preview.jpg",
      tech: ["Next.js", "React.js", "Node.js", "TypeScript", "NextAuth", "REST APIs", "Zustand"],
      summary:
        "Built an interactive task, bug, and issue management platform featuring role-based assignments, lifecycle status boards, and embedded team chat.",
      features: [
        "Interactive issue lifecycles (Backlog, In Progress, Code Review, QA, Closed) with status triggers",
        "Embedded real-time issue chat allowing engineering and product teams to collaborate instantly",
        "NextAuth authenticated access protecting sensitive product roadmaps and customer bug logs",
      ],
      architecture: [
        "Zustand state synchronization updating active discussion threads without page reloads",
        "Dynamic form validations ensuring accurate severity tagging and reproducible steps",
      ],
      metrics: [
        { label: "Sync Speed", value: "Real-time" },
        { label: "Role Security", value: "NextAuth" },
      ],
    },
    {
      id: "travel-platform",
      title: "Global Travel & Booking Platform",
      subtitle: "Travel package booking engine with advanced modular form handling",
      category: "Health & Travel",
      period: "07/2024 – 05/2025",
      company: "Pixel Solutionz",
      role: "Application Developer",
      image: "/telehealth-preview.jpg",
      tech: ["Next.js", "Node.js", "TypeScript", "Zustand", "React Hook Form", "RSuite", "REST APIs"],
      summary:
        "Contributed to high-traffic travel booking platform featuring flight/hotel exploratory forms, customizable itineraries, and dynamic price aggregations.",
      features: [
        "Multi-step itinerary configuration powered by React Hook Form for zero-jank input performance",
        "RSuite UI patterns customized with modern brand styles and responsive mobile navigation",
        "State synchronization with Zustand handling complex traveler configurations and date selections",
      ],
      architecture: [
        "Modular form schema architecture decoupling complex travel criteria into isolated fields",
        "Frontend performance tuning eliminating re-renders during high-frequency price recalculations",
      ],
      metrics: [
        { label: "Form Speed", value: "Uncontrolled" },
        { label: "State Library", value: "Zustand" },
      ],
    },
    {
      id: "tour-portal",
      title: "Tour & Experience Booking Engine",
      subtitle: "Server-side rendered trip exploration portal with lazy loaded packages",
      category: "Health & Travel",
      period: "01/2024 – 09/2026",
      company: "Pixel Solutionz",
      role: "Application Developer",
      image: "/crm-preview.jpg",
      tech: ["Next.js", "React.js", "Node.js", "TypeScript", "React Hook Form", "Axios", "REST APIs"],
      summary:
        "Architected trip catalog and package detail interfaces backed by Node.js REST services, SSR caching, and lazy loading for maximal SEO performance.",
      features: [
        "Server-Side Rendering (SSR) delivering instant LCP scores and optimized search indexing",
        "Dynamic image and video lazy loading reducing initial payload weight by over 45%",
        "Interactive booking inquiries handled via React Hook Form and validated Axios payloads",
      ],
      architecture: [
        "Next.js App Router layout composition ensuring persistent search filters across route transitions",
        "Node.js API pipeline transforming raw database payloads into optimized client representations",
      ],
      metrics: [
        { label: "SSR Enabled", value: "100%" },
        { label: "Payload Reduced", value: "-45%" },
      ],
    },
    {
      id: "real-estate",
      title: "Real Estate & Property Marketplace",
      subtitle: "Modern property buy, sell, and rent portal with interactive listings",
      category: "Enterprise & CRM",
      period: "10/2023 – 01/2024",
      company: "Pixel Solutionz",
      role: "Application Developer",
      image: "/nutrition-preview.jpg",
      tech: ["Next.js", "React.js", "Node.js", "TypeScript", "REST APIs", "CSS3"],
      summary:
        "Engineered real-estate discovery application with dynamic property filtering, interactive image galleries, and inquiry contact workflows.",
      features: [
        "Multi-parameter property search (Location, Price, BHK, Amenities, Possession Date)",
        "Reusable UI component kit ensuring consistent visual language across residential & commercial tabs",
        "REST API integrations for real-time agent leads and property availability updates",
      ],
      architecture: [
        "Component-driven design with modular card layouts and interactive virtual tours",
        "Optimized asset delivery and clean client-side routing",
      ],
      metrics: [
        { label: "Listing Filter", value: "Instant" },
        { label: "Component Kit", value: "Reusable" },
      ],
    },
  ] as Project[],

  experience: [
    {
      id: "pixel-solutionz",
      role: "Application Developer",
      company: "Pixel Solutionz",
      period: "01/2023 – 09/2026 (3 Yrs 9 Mos)",
      location: "Kolkata, India",
      type: "Full-Time",
      description:
        "Developed and maintained applications across enterprise, travel, healthcare, real-estate, and productivity domains across React.js, Next.js, and Node.js layers.",
      highlights: [
        "Developed and maintained web applications across enterprise, travel, healthcare, real-estate, and productivity domains.",
        "Worked across React.js, Next.js, and Node.js layers, integrating REST APIs and supporting CRUD workflows, authentication, authorization, and form validation.",
        "Built reusable components, dynamic forms, dashboards, data tables, pagination, filtering, and role-based interfaces across CRM, visitor management, nutrition, and booking systems.",
        "Implemented JWT/NextAuth authentication flows, client-side state management (Zustand, SWR, Redux), data fetching, and frontend performance improvements including SSR and lazy loading.",
        "Integrated third-party services including Razorpay payment checkouts, Zoom Video SDK tele-consultations, Google Analytics, and Google Tag Manager.",
      ],
      techStack: [
        "Next.js",
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "TypeScript",
        "JavaScript (ES6+)",
        "NextAuth",
        "JWT",
        "RBAC",
        "Zustand",
        "SWR",
        "React Hook Form",
        "REST APIs",
      ],
      projectsWorkedOn: [
        "Enterprise CRM / E-Office",
        "Enterprise Visitor Management System",
        "Nutrition & Calorie Tracker",
        "Conversational AI Interface",
        "Issue Management System",
        "Global Travel Platform",
        "Tour & Experience Engine",
        "Real Estate Marketplace",
        "Telehealth Platform",
      ],
    },
    {
      id: "symlink-technologies",
      role: "Junior Web Developer",
      company: "Symlink Technologies LLP",
      period: "06/2022 – 09/2022",
      location: "Kolkata, India",
      type: "Full-Time",
      description:
        "Built responsive single-page web applications utilizing React.js, Redux, and Redux-Saga for robust asynchronous side-effect and API transaction handling.",
      highlights: [
        "Constructed reusable React component libraries adhering to strict design specifications.",
        "Integrated REST APIs and implemented Redux-Saga generator workflows for complex asynchronous operations.",
        "Collaborated with lead engineers on state normalization, unit testing, and cross-browser responsiveness.",
      ],
      techStack: ["React.js", "Redux", "Redux-Saga", "JavaScript (ES6+)", "REST APIs", "CSS3", "HTML5"],
    },
  ] as ExperienceItem[],

  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Techno India Batanagar",
      year: "Graduated 2018",
      location: "Kolkata, India",
      details: "Comprehensive curriculum focusing on Data Structures, Algorithms, Web Technologies, Database Management Systems, and Object-Oriented Software Engineering.",
    },
  ],

  certifications: [
    {
      title: "6-Month Full MERN Stack Specialized Training",
      issuer: "Webskitters Academy",
      year: "Professional Certification",
      skills: ["MongoDB", "Express.js", "React.js", "Node.js", "Full-Stack Development"],
    },
    {
      title: "Python Online Certification",
      issuer: "IIT Bombay",
      year: "Technical Program",
      skills: ["Python Programming", "Algorithm Design", "Data Structures"],
    },
    {
      title: "Industrial Training in Python",
      issuer: "Industrial Institute",
      year: "Hands-on Industry Training",
      skills: ["Applied Scripting", "Backend Integration", "File Systems"],
    },
  ],

  learningFocus: {
    title: "Backend, Cloud & Architecture Learning",
    disclaimer:
      "These are learning and practical-study areas, not claims of production-level experience.",
    items: [
      "Practised Node.js and Express.js backend development, API structuring, validation, authentication, refresh-token rotation, and RBAC.",
      "Worked through PostgreSQL and Prisma ORM fundamentals, including schema modelling, relations, CRUD queries, transactions, and database constraints.",
      "Studied Docker and Docker Compose workflows, Redis caching and TTL concepts, and asynchronous messaging concepts with Kafka and RabbitMQ.",
      "Studied AWS cloud fundamentals, microservices concepts, system design trade-offs, scalability, and Generative AI integration patterns.",
    ],
  } as LearningFocus,
};
