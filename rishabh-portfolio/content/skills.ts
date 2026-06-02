export type SkillGroup = {
  label: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "SQL", "C", "C++"],
  },
  {
    label: "AI / ML",
    items: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Transformers (BERT, GPT, ViT)",
      "Generative AI",
      "Diffusion Models",
      "RAG",
      "OCR",
      "Computer Vision",
      "YOLO",
      "BoT-SORT",
      "LLM Fine-Tuning",
      "LoRA",
      "Prompt Engineering",
      "Transfer Learning",
    ],
  },
  {
    label: "Frameworks & Libs",
    items: [
      "PyTorch",
      "TensorFlow",
      "LangChain",
      "LangGraph",
      "HuggingFace Transformers",
      "Scikit-learn",
      "OpenCV",
      "Ultralytics",
      "Pandas",
      "NumPy",
      "Streamlit",
    ],
  },
  {
    label: "APIs & GenAI",
    items: [
      "OpenAI API",
      "Google Gemini API",
      "Groq API",
      "Stable Diffusion",
      "ControlNet",
    ],
  },
  {
    label: "Backend",
    items: [
      "FastAPI",
      "REST API",
      "WebSocket Streaming",
      "Redis",
      "Async Processing",
      "Microservices",
      "Load Balancing",
    ],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "Supabase", "Neo4j", "FAISS", "ChromaDB"],
  },
  {
    label: "MLOps & Cloud",
    items: [
      "MLflow",
      "Docker",
      "GCP",
      "Google Cloud Vertex AI",
      "GitHub Actions (CI/CD)",
    ],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "Roboflow", "Jupyter Notebook", "Linux"],
  },
];

