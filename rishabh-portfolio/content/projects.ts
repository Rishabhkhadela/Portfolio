export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  achievements: string[];
  image: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  accent?: "blue" | "violet" | "emerald" | "amber";
};

export const projects: Project[] = [
  {
    slug: "railway-vision-ai",
    name: "Railway Vision AI",
    tagline: "Automated Train Inspection Platform",
    description:
      "A production-grade computer vision platform automating railway spring health classification using YOLOv8, real-time WebSocket pipelines, and Groq Vision LLMs.",
    stack: [
      "YOLOv8",
      "BoT-SORT",
      "FastAPI",
      "React.js",
      "Groq API",
      "Supabase",
      "WebSockets"
    ],
    achievements: [
      "Fine-tuned YOLOv8 on 10,000+ annotated images achieving 98.27% mAP@50.",
      "Engineered real-time 30 FPS WebSocket video pipeline with BoT-SORT tracking and IoU deduplication.",
      "Integrated Groq Vision API (Llama-3.2-11b) for spring condition classification (Healthy/Degraded/Critical).",
      "Delivered a React.js dashboard with Supabase audit trails for predictive maintenance."
    ],
    image: "/projects/railway-vision.svg",
    featured: true,
    accent: "blue",
  },
  {
    slug: "medical-report-captioning",
    name: "Multimodal Medical Report Captioning",
    tagline: "Vision-Language Diagnosis Captioning",
    description:
      "A deep learning pipeline that generates accurate clinical captions for medical reports using a vision-language framework with retrieval-augmented generation.",
    stack: ["PyTorch", "ViT", "GPT-2", "OpenAI API", "RAG", "FAISS"],
    achievements: [
      "Designed a ViT encoder + GPT-2 decoder pipeline for clinical image feature extraction and text generation.",
      "Integrated RAG over a medical corpus, improving caption factual accuracy by 30%.",
      "Used OpenAI API for clinical relevance refinement and automated evaluation."
    ],
    image: "/projects/medical-captioning.svg",
    featured: true,
    accent: "emerald",
  },
  {
    slug: "rag-customer-support",
    name: "RAG Customer Support Chatbot",
    tagline: "Stateful Agentic Customer Support Chatbot",
    description:
      "An advanced customer support agent orchestration system built with LangGraph, utilizing hybrid dense-sparse retrieval and structured tools.",
    stack: ["LangChain", "LangGraph", "FAISS", "HuggingFace", "FastAPI"],
    achievements: [
      "Built a state-of-the-art LLM chatbot with hybrid dense + sparse retrieval, reducing irrelevant responses by 40%.",
      "Used LangGraph for stateful multi-step agent orchestration with tool-calling and structured decision branching."
    ],
    image: "/projects/rag-chatbot.svg",
    featured: true,
    accent: "violet",
  },
  {
    slug: "legal-outcome-prediction",
    name: "Legal Case Outcome Prediction",
    tagline: "NLP Classification & Knowledge Graphs for Indian Case Precedents",
    description:
      "An NLP document classification model coupled with a large knowledge graph designed to recommend relevant legal precedents and predict case outcomes.",
    stack: ["InLegalBERT", "Neo4j", "LangChain", "Cypher"],
    achievements: [
      "Fine-tuned InLegalBERT for precise Indian legal document classification.",
      "Integrated a 50,000+ node Neo4j knowledge graph with Cypher queries for precedent-based recommendations."
    ],
    image: "/projects/legal-prediction.svg",
    featured: true,
    accent: "amber",
  },
];

