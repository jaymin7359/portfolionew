export const description =
  "Jaymin Patel is a full-stack builder and AI specialist in India. He ships agentic workflows, RAG systems, and production web apps with LangGraph, React, Laravel, and AWS.";

export const profile = {
  name: "Jaymin Patel",
  email: "jaymin7359@gmail.com",
  phone: "+91 73593 00851",
  phoneHref: "tel:+917359300851",
  location: "India",
  availability: "Open to work",
  github: "https://github.com/jaymin7359",
  linkedin: "https://www.linkedin.com/in/jaymin-patel-b52a6bb5",
  siteLabel: "jayminpatel.tech",
  roleQuiet: "I'm a",
  role: "Full-Stack Builder",
  roleJoin: "&",
  accent: "AI Specialist.",
  intro:
    "Feel free to explore my portfolio and reach out — I'd love to connect!",
  about:
    "I build agentic AI workflows and the products around them. That means LangGraph and RAG systems on one side, and React, Vue, Laravel, FastAPI, and AWS on the other — taken through to something you can actually ship.",
  availabilityNote:
    "Available for freelance projects, consulting, and contract work.",
  pricing:
    "Short projects are usually a fixed price. Longer work can be hourly or a monthly retainer. Consulting is billed hourly. Every quote is based on the scope.",
};

export const expertise = [
  {
    title: "Cloud & delivery",
    detail: "AWS · Docker · Terraform · n8n",
  },
  {
    title: "Full-stack products",
    detail: "React · Vue · Laravel · FastAPI",
  },
  {
    title: "RAG & context engineering",
    detail: "Search, chunking, source-aware answers",
  },
  {
    title: "Agentic AI workflows",
    detail: "LangGraph · LangChain · tool use",
  },
];

export const processSteps = [
  {
    n: "01",
    title: "Discovery call",
    text: "We talk through the goal, the timeline, and what done should feel like.",
  },
  {
    n: "02",
    title: "Proposal",
    text: "Scope, milestones, and price — refined until the plan is one you trust.",
  },
  {
    n: "03",
    title: "Build in the open",
    text: "Regular demos, so you can steer while the work is still easy to change.",
  },
  {
    n: "04",
    title: "Launch & support",
    text: "Testing, deployment, documentation, and help after it goes live.",
  },
];

export const tools = [
  "Python",
  "PHP",
  "Laravel",
  "Django",
  "FastAPI",
  "React",
  "Vue.js",
  "LangChain",
  "LangGraph",
  "RAG",
  "AWS",
  "MySQL",
  "MongoDB",
  "Vector DBs",
  "Docker",
  "n8n",
  "Git",
];

export const categories = ["All", "AI/ML", "Full-Stack", "DevOps"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  id: string;
  title: string;
  summary: string;
  category: Exclude<Category, "All">;
  tags: string[];
  highlight?: string;
};

export const projects: Project[] = [
  {
    id: "rag",
    title: "Enterprise RAG System",
    summary:
      "Retrieval for enterprise knowledge: document chunking, semantic search, and answers that cite their sources. Built to handle 10K+ documents with sub-second queries.",
    category: "AI/ML",
    tags: ["LangChain", "LangGraph", "Vector DBs", "FastAPI", "Python"],
    highlight: "10K+ documents · sub-second queries",
  },
  {
    id: "sql",
    title: "Text-to-SQL AI Assistant",
    summary:
      "Turns plain English into SQL so non-technical people can query a database. Includes query validation and execution safeguards, with about 95% accuracy.",
    category: "AI/ML",
    tags: ["LangChain", "Python", "FastAPI", "PostgreSQL", "OpenAI"],
    highlight: "About 95% accuracy, with safeguards",
  },
  {
    id: "chatbot",
    title: "AI Chatbot Platform",
    summary:
      "Conversational AI with context awareness, multi-language support, and streaming responses.",
    category: "AI/ML",
    tags: ["React", "Python", "FastAPI", "OpenAI", "MongoDB"],
  },
  {
    id: "vision",
    title: "AI Image Recognition",
    summary:
      "Object detection and classification with custom models, reaching 95% accuracy on real-world datasets.",
    category: "AI/ML",
    tags: ["Python", "TensorFlow", "OpenCV", "AWS"],
    highlight: "95% accuracy on real-world sets",
  },
  {
    id: "automation",
    title: "AI Workflow Automation",
    summary:
      "n8n workflows with AI decision-making. Automates business processes, cuts manual work by about 80%, and connects to the tools already in use.",
    category: "AI/ML",
    tags: ["n8n", "Python", "LangChain", "FastAPI", "MongoDB"],
    highlight: "About 80% less manual work",
  },
  {
    id: "analytics",
    title: "Real-Time Analytics Engine",
    summary:
      "Analytics platform for millions of events a second, with live dashboards, predictive insights, and custom reporting.",
    category: "Full-Stack",
    tags: ["React", "FastAPI", "MongoDB", "Redis", "WebSocket"],
    highlight: "Millions of events a second",
  },
  {
    id: "saas",
    title: "Multi-Tenant SaaS Platform",
    summary:
      "Tenant isolation, subscription management, and customizable workflows. Serves 1,000+ active users.",
    category: "Full-Stack",
    tags: ["Laravel", "Vue.js", "MySQL", "Redis", "Stripe"],
    highlight: "1,000+ active users",
  },
  {
    id: "commerce",
    title: "E-Commerce Dashboard",
    summary:
      "Admin dashboard for live analytics, inventory, orders, and customer insights.",
    category: "Full-Stack",
    tags: ["Laravel", "Vue.js", "MySQL", "Redis"],
  },
  {
    id: "cloud",
    title: "Cloud Infrastructure Automation",
    summary:
      "Infrastructure as code for provisioning and managing cloud resources, cutting deployment time by about 70% with intelligent scaling.",
    category: "DevOps",
    tags: ["AWS", "Python", "Terraform", "Docker"],
    highlight: "About 70% faster deploys",
  },
];

export const collageIds = ["sql", "vision", "rag"] as const;

export const services = [
  {
    title: "Full-stack web",
    text: "Interfaces, APIs, data models, and the deploy that holds them together.",
    points: ["React & Vue", "Laravel & FastAPI", "MySQL & MongoDB"],
  },
  {
    title: "AI integration",
    text: "Agents, retrieval, and language features that belong in the product.",
    points: ["LangGraph agents", "RAG with sources", "Text-to-SQL"],
  },
  {
    title: "Cloud & DevOps",
    text: "Infrastructure on AWS that ships faster and stays observable.",
    points: ["AWS setup", "Docker & CI", "Terraform"],
  },
  {
    title: "Technical consulting",
    text: "A second opinion on architecture, stack, and the code itself.",
    points: ["Architecture review", "Stack advice", "Code review"],
  },
];

export const reasons = [
  {
    title: "Technical care",
    text: "Production systems, maintainable code, and habits that survive the handoff.",
  },
  {
    title: "Clear updates",
    text: "Timelines, demos, and an honest read on where the work actually is.",
  },
  {
    title: "Problems, not tickets",
    text: "Experience, performance, and what happens when the usage grows.",
  },
  {
    title: "Steady delivery",
    text: "Deadlines and budgets stay visible. The point is the launch.",
  },
];

export const nav = [
  { href: "#top", label: "Top" },
  { href: "#expertise", label: "Expertise" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export function projectById(id: string) {
  return projects.find((project) => project.id === id);
}
