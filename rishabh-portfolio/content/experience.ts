export type Role = {
  company: string;
  role: string;
  period: string;
  location?: string;
  bullets: string[];
  current?: boolean;
};

export const experience: Role[] = [
  {
    company: "Wizcoder",
    role: "AI Developer",
    period: "Dec 2025 – Present",
    location: "Surat, India",
    bullets: [
      "Built production OCR pipeline using PaddleOCR and TesseractOCR extracting structured bank transaction data from PDFs/images, reducing manual data entry by 80%.",
      "Developed US Tax Form Extractor (W-2, 1098, 1099-INT, 1099-DIV) with intelligent field detection, achieving ~99% extraction accuracy and cutting CPA processing time from hours to minutes.",
      "Engineered Generative AI Headshot System using Stable Diffusion, ControlNet, and Google Gemini API with custom LoRA fine-tuning for on-demand professional portrait generation.",
      "Designed scalable FastAPI backend with async processing, Redis caching, rate limiting, and Docker microservices for real-time ML inference; established MLOps workflow via MLflow, GitHub Actions CI/CD, and Google Cloud Vertex AI."
    ],
    current: true,
  },
  {
    company: "Codveda Technologies",
    role: "AI / ML Intern",
    period: "Oct 2025 – Nov 2025",
    location: "Remote",
    bullets: [
      "Optimized ensemble ML models (XGBoost, Random Forest, Gradient Boosting) via hyperparameter tuning and feature selection, improving accuracy by 15%; built automated preprocessing pipelines cutting setup time by 60%."
    ],
  },
  {
    company: "Null Class",
    role: "Data Science Intern",
    period: "Aug 2025 – Sep 2025",
    location: "Remote",
    bullets: [
      "Performed EDA and feature engineering on 500,000+ record datasets; built predictive models and Streamlit dashboards, improving business forecast accuracy by 22%."
    ],
  },
];

