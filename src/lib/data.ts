/**
 * Single source of truth for all portfolio content.
 * Edit this file to update the site — components read from here.
 */

export const siteUrl = "https://bhavyaverdia.me";

export const profile = {
  name: "Bhavya Verdia",
  firstName: "Bhavya",
  role: "AI & Analytics Engineer",
  tagline: "Building intelligent systems with Vision AI & LLMs",
  summary:
    "I design and deploy production-grade Generative AI agents, RAG pipelines, and computer-vision systems — turning research-grade models into reliable products.",
  location: "Pune, Maharashtra, India",
  email: "verdiabhavya08@gmail.com",
  phone: "+91 8905040118",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/Bhavya-Verdia",
    linkedin: "https://linkedin.com/in/bhavyaverdia",
  },
};

/** Headline numbers shown in the hero / about strip. */
export const stats: { value: string; label: string }[] = [
  { value: "97%", label: "Vision AI detection accuracy" },
  { value: "4+", label: "LLM agents designed & shipped" },
  { value: "2", label: "Full-stack AI platforms built" },
  { value: "2026", label: "B.Tech CSE — AI & Analytics" },
];

export type TimelineItem = {
  kind: "work" | "education";
  role: string;
  org: string;
  location: string;
  period: string;
  points: string[];
  current?: boolean;
};

export const timeline: TimelineItem[] = [
  {
    kind: "work",
    role: "AI Intern, Manufacturing IT",
    org: "Mahindra & Mahindra Ltd.",
    location: "Pune",
    period: "Feb 2026 — May 2026",
    points: [
      "Built an LLM-based buffer-monitoring agent (LangGraph + XGBoost) integrated with plant databases to forecast buffer starvation and overflow, issuing real-time PPC alerts ahead of line disruptions.",
      "Developed a computer-vision system using YOLO and OpenCV (LAB colour space) to detect part mismatches across Thar SUV variants, tuned for real-world edge cases.",
      "Automated the wheel center-cap quality-inspection workflow end to end, achieving 97% detection accuracy and cutting manual validation effort on the line.",
      "Contributed to the Smart Sequencing Digital Twin production-flow system by testing and validating it against real production scenarios, helping ensure reliability across TCF shop blocks.",
    ],
  },
  {
    kind: "education",
    role: "B.Tech, Computer Science (AI & Analytics)",
    org: "MIT ADT University",
    location: "Pune",
    period: "2022 — 2026",
    points: [
      "Graduated with a focus on production AI: LLM agents, RAG pipelines, and computer vision.",
      "Strong foundations in DSA, OOP, DBMS, machine learning, and system design.",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  description: string;
  longDescription: string;
  highlights: string[];
  tags: string[];
  links: { github?: string; live?: string };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "ayura",
    title: "Ayura AI",
    subtitle: "AI-powered health & wellness platform",
    year: "2025",
    featured: true,
    description:
      "Personalized Gym, Yoga, Diet, Panchakarma, and Home-Remedy plans via a 4-tier pipeline: rule engine → RAG retrieval → LLM reasoning → safety supervisor.",
    longDescription:
      "Ayura AI generates personalized Gym, Yoga, Diet, Panchakarma, and Home-Remedy plans through a 4-tier pipeline with medical contraindication filters. GPT-5.4 mini runs on Azure AI Foundry with JSON-mode structured output and tool use for multi-step health-profile reasoning, falling back to Gemini 2.0 Flash. A ChromaDB RAG pipeline over curated Ayurvedic knowledge bases grounds every recommendation and checks drug–herb interactions, while a LangGraph system of four specialized agents — plus an AI health chatbot with conversational memory — keeps a real-time safety supervisor in the loop.",
    highlights: [
      "4-tier safety-checked pipeline with medical contraindication filters",
      "GPT-5.4 mini on Azure AI Foundry with Gemini 2.0 Flash fallback",
      "RAG over Ayurvedic knowledge bases with drug–herb interaction checks",
      "LangGraph multi-agent system with 4 specialized agents + health chatbot",
    ],
    tags: ["Python", "FastAPI", "LangGraph", "ChromaDB", "Azure AI Foundry", "React", "GCP"],
    links: { github: "https://github.com/Bhavya-Verdia/Ayura-Ai", live: "https://ayuraai.in" },
  },
  {
    id: "placify",
    title: "Placify AI",
    subtitle: "Placement prediction & career platform",
    year: "2025",
    featured: true,
    description:
      "Full-stack AI platform that predicts job roles, salaries, and placement readiness — and coaches candidates with a ReAct-based agent and adaptive mock interviews.",
    longDescription:
      "Placify AI helps students get placement-ready. Machine-learning models predict job roles, salaries, and placement readiness, while RAG pipelines built with OpenAI, LangChain, and ChromaDB deliver personalized career guidance and skill-gap recommendations. Multi-LLM workflows across Azure OpenAI and Gemini power ATS résumé feedback and AI-generated career insights. A ReAct-based career-coach agent with persistent memory and autonomous tool-calling runs alongside an adaptive mock-interview system with real-time AI evaluation and dynamic follow-up generation.",
    highlights: [
      "ML models for job-role, salary & placement-readiness prediction",
      "RAG-based career guidance and skill-gap recommendations",
      "Multi-LLM ATS résumé feedback (Azure OpenAI + Gemini)",
      "ReAct career-coach agent + adaptive mock interviews with real-time evaluation",
    ],
    tags: ["React", "FastAPI", "Scikit-learn", "LangChain", "ChromaDB", "GCP"],
    links: { github: "https://github.com/Bhavya-Verdia/Placify-MP", live: "https://www.placifyai.dev" },
  },
];

export type MiniProject = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
};

/** Compact cards shown under the featured case studies. */
export const moreProjects: MiniProject[] = [
  {
    title: "StyleForge",
    description:
      "Fine-tuned AI code assistant — Mistral-7B tuned with QLoRA on 18k Python instructions, served through an Apple MLX inference engine with side-by-side SSE streaming vs the base model and AST syntax validation.",
    tags: ["Python", "QLoRA", "Mistral-7B", "MLX", "FastAPI", "Docker"],
    github: "https://github.com/Bhavya-Verdia/StyleForge",
  },
  {
    title: "Wheel Center-Cap QC",
    description:
      "Production computer-vision QC built at Mahindra's Chakan plant — YOLO center-cap detection, an image-quality gate and LAB colour comparison classify each wheel scan as PASS / FAIL / UNCERTAIN, with an LLM layer for edge cases.",
    tags: ["Python", "YOLO", "OpenCV", "LLM", "FastAPI"],
    github: "https://github.com/Bhavya-Verdia/mahindra-wheel-qc",
  },
  {
    title: "IncidentIQ",
    description:
      "Autonomous DevOps triage agent — ingests error logs, opens an incident, and runs a LangGraph tool-calling agent that pulls runbooks via RAG to investigate and write a root-cause summary, tracked on a live incident timeline UI.",
    tags: ["Python", "LangGraph", "RAG", "ChromaDB", "FastAPI", "React"],
  },
  {
    title: "Vision-Language Grounding",
    description:
      "Grounds natural-language queries to bounding boxes in images, video and live webcam — spaCy phrase parsing, Grounding DINO / Florence-2 proposals and a CLIP re-ranker that cuts false positives on ambiguous queries.",
    tags: ["PyTorch", "Grounding DINO", "CLIP", "FastAPI", "Gradio", "Docker"],
  },
  {
    title: "Multi-Document Contract Analysis",
    description:
      "Cross-document reconciliation over related agreements (MSAs, SOWs, amendments, NDAs) — an agent that spots conflicting clauses and works out which one governs, backed by an LLM-judged eval suite.",
    tags: ["Python", "Azure OpenAI", "FastAPI", "Celery", "React", "Evals"],
  },
];

/** Terminal-card lines rendered in the About section. */
export const terminalLines: { key: string; value: string }[] = [
  { key: "name", value: '"Bhavya Verdia"' },
  { key: "role", value: '"AI & Analytics Engineer"' },
  { key: "location", value: '"Pune, India"' },
  { key: "education", value: '"MIT ADT University · 2022—26"' },
  { key: "focus", value: '["LLM agents", "RAG", "Vision AI"]' },
  { key: "status", value: '"open to AI/ML roles"' },
];

export type SkillGroup = { title: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & Machine Learning",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "YOLO", "OpenCV", "NLP", "Generative AI", "Pandas", "NumPy"],
  },
  {
    title: "Agentic AI & LLM Orchestration",
    skills: ["LangChain", "LangGraph", "Multi-Agent Orchestration", "RAG", "OpenAI APIs", "HuggingFace", "Azure AI Foundry"],
  },
  {
    title: "Full-Stack & Databases",
    skills: ["React", "HTML", "CSS", "FastAPI", "Flask", "REST APIs", "SQL", "MongoDB", "ChromaDB"],
  },
  {
    title: "Languages, Cloud & Tools",
    skills: ["Python", "C++", "DSA", "OOP", "GCP", "Microsoft Azure", "Docker", "Git"],
  },
];

export const navItems: { name: string; href: string }[] = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];
