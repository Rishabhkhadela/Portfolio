export const profile = {
  name: "Rishabh Khadela",
  role: "AI Engineer",
  headline:
    "AI Engineer | Machine Learning Engineer | Generative AI Developer",
  subtitle:
    "Building production-grade Generative AI, Computer Vision, and NLP systems with Python, PyTorch, and FastAPI.",

  // Update this to your real domain after deploy.
  siteUrl: "https://rishabhkhadela.com",

  metaDescription:
    "Rishabh Khadela is an AI Engineer building production-grade Generative AI, Computer Vision, OCR, and Retrieval-Augmented Generation systems with Python, PyTorch, FastAPI, LangChain, YOLOv8, and LLMs.",

  keywords: [
    "Rishabh Khadela",
    "AI Engineer",
    "Machine Learning Engineer",
    "Generative AI",
    "Computer Vision",
    "Intelligent Document Processing",
    "RAG",
    "LangChain",
    "PyTorch",
    "FastAPI",
    "YOLOv8",
    "NLP",
    "OCR",
  ],

  email: "rishabhkhadela235@gmail.com",
  phone: "+91 9106402834",
  github: "https://github.com/Rishabhkhadela",
  linkedin: "https://linkedin.com/in/rishabh-khadela-21b97b2b8",
  twitter: "@rishabhkhadela",

  resumeUrl: "/resume.pdf",

  location: "Surat, India",
  availability: "Open to AI Engineer roles",
} as const;

export type Profile = typeof profile;
