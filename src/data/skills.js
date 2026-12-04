export const WEAPON_CATEGORIES = [
  {
    id: "heavy",
    name: "HEAVY ARTILLERY",
    subheading: "Backend, Microservices & Distributed Architecture",
    iconName: "Flame",
    color: "#ff137d",
    caliber: "High Concurrency / Distributed",
    items: [
      { name: "Java (JDK 25)", level: 98, role: "Primary Language / Enterprise Core" },
      { name: "Spring Boot 3.x", level: 95, role: "Microservices & Cloud Gateways" },
      { name: "Apache Kafka", level: 90, role: "Distributed Event Streaming" },
      { name: "Redis & Redis GEO", level: 92, role: "In-memory Caching & Spatial Indexing" },
      { name: "PostgreSQL & MySQL", level: 94, role: "Relational Schemas & Indexing" },
      { name: "REST APIs & JWT", level: 96, role: "Zero-Trust Security & API Design" },
      { name: "RabbitMQ", level: 88, role: "Asynchronous Message Queuing" },
      { name: "System Design", level: 91, role: "Scalable Fault-Tolerant Patterns" }
    ]
  },
  {
    id: "rapid",
    name: "RAPID FIRE & ASSAULT",
    subheading: "Mobile Engineering & Full-Stack Interfaces",
    iconName: "Zap",
    color: "#00e5ff",
    caliber: "Responsive Native & Reactive Web",
    items: [
      { name: "Android (Kotlin/Java)", level: 94, role: "Native Android & Architecture" },
      { name: "iOS (Swift)", level: 86, role: "Native iOS Apps & Cocoa" },
      { name: "Jetpack Compose", level: 90, role: "Modern Declarative Android UI" },
      { name: "React & Vite", level: 92, role: "Modern Component State & SPA" },
      { name: "Room DB & SQLite", level: 92, role: "Local Offline-First Persistence" },
      { name: "Tailwind CSS", level: 95, role: "Fluid High-Performance Styling" },
      { name: "Node.js & Express", level: 89, role: "Fast Full-Stack APIs & Middleware" },
      { name: "JavaScript / ESNext", level: 93, role: "Async DOM & Web Animations" }
    ]
  },
  {
    id: "tactical",
    name: "TACTICAL GEAR & SUPPORT",
    subheading: "DevOps, Automation & Cloud Pipelines",
    iconName: "Shield",
    color: "#ff7a00",
    caliber: "Continuous Integration & Deployment",
    items: [
      { name: "Docker & Compose", level: 94, role: "Containerization & Multi-stage builds" },
      { name: "Linux / Ubuntu / Kali", level: 96, role: "Kernel, Shell Scripting & Admin" },
      { name: "Jenkins", level: 88, role: "Automated Build & Deployment Pipelines" },
      { name: "GitHub Actions", level: 92, role: "Workflow Automation & Matrix CI" },
      { name: "Selenium WebDriver", level: 90, role: "End-to-End Browser Automation" },
      { name: "Maven & Gradle", level: 91, role: "Enterprise Dependency Management" },
      { name: "Git & Version Control", level: 95, role: "Branching Strategies & Collaboration" },
      { name: "Server-Side QA", level: 89, role: "Unit, Integration & Stress Testing" }
    ]
  },
  {
    id: "cyber",
    name: "SPECIAL TECH & CYBERNETICS",
    subheading: "AI / ML, Edge Hardware & Embedded Systems",
    iconName: "Cpu",
    color: "#00ff88",
    caliber: "NVIDIA Hardware & Neural Acceleration",
    items: [
      { name: "Python 3", level: 93, role: "Data Science, Scripting & AI Ops" },
      { name: "PyTorch & Transformers", level: 87, role: "Deep Learning & Vision Models" },
      { name: "NVIDIA Jetson (Nano/Orin)", level: 89, role: "Edge AI Hardware Acceleration" },
      { name: "CUDA & TensorRT", level: 84, role: "GPU Optimization & Parallel Compute" },
      { name: "Computer Vision (OpenCV)", level: 88, role: "Real-time Object & Satellite Tracking" },
      { name: "Arduino & Raspberry Pi", level: 90, role: "Microcontrollers & IoT Telemetry" },
      { name: "Network Security Tools", level: 86, role: "Nmap, Packet Sniffing & Audit" },
      { name: "FastAPI", level: 90, role: "High-Performance Async AI Serving" }
    ]
  }
];

export const PROTAGONIST_PROFILE = {
  name: "VARAD MANDHARE",
  alias: "THE SYSTEM ARCHITECT",
  dossierNumber: "VC-851893291-V6",
  location: "Pune City / Maharashtra, IN",
  status: "ACTIVE / WANTED FOR ULTRA-SCALABLE CODE",
  wantedStars: 5,
  bounty: "$5,000,000",
  bio: "Backend-focused systems engineer and mobile architect who builds high-concurrency microservices, native mobile ecosystems, and hardware-accelerated AI models. Known in the Pune tech scene for turning distributed spaghetti into rock-solid 99.99% uptime architectures.",
  contacts: {
    email: "varadmandhare924@gmail.com",
    github: "https://github.com/Varadha9",
    linkedin: "https://www.linkedin.com/in/varad-mandhare-851893291/",
    githubHandle: "@Varadha9"
  },
  stats: [
    { label: "BACKEND CONCURRENCY", val: 97, color: "#ff137d" },
    { label: "MOBILE ENGINEERING", val: 92, color: "#00e5ff" },
    { label: "DEVOPS & CONTAINERIZATION", val: 94, color: "#ff7a00" },
    { label: "AI & HARDWARE ACCEL", val: 88, color: "#00ff88" },
    { label: "CAFFEINE SYNTHESIS", val: 99, color: "#ffbe3b" },
  ]
};
