import { SITE } from './site';

export type FeaturedProject = {
  repo: string;
  title: string;
  subtitle: string;
  tags: string[];
  points: string[];
  github: string;
  demo?: string;
};

export type RepoCard = {
  name: string;
  description: string | null;
  language: string | null;
  topics: string[];
  github: string;
  demo?: string | null;
};

// The three projects shown first — written up from the resume.
export const FEATURED: FeaturedProject[] = [
  {
    repo: 'climate-environmental-intelligence',
    title: 'Climate Almanac',
    subtitle: 'AI application with third-party API integration',
    tags: ['Python', 'FastAPI', 'PostgreSQL/pgvector', 'Next.js', 'Gemini API', 'Open-Meteo API', 'Google OAuth', 'Vercel', 'Render'],
    points: [
      'Designed and delivered a production RAG application answering climate and air-quality questions from curated sources, with every response traced to a cited source.',
      'Integrated Google Gemini (generation), Open-Meteo (live weather and air quality) and Google OAuth (sign-in) into one workflow, with per-user rate limiting.',
      'Built hybrid retrieval across a three-tier architecture, combining pgvector cosine similarity with PostgreSQL full-text search via Reciprocal Rank Fusion.',
      'Deployed on Vercel and Render, with similarity-based filtering that rejects out-of-scope queries before they reach the LLM.',
    ],
    github: `${SITE.github}/climate-environmental-intelligence`,
    demo: 'https://climate-environmental-intelligence.vercel.app',
  },
  {
    repo: 'Orange-Defect-Classification',
    title: 'Orange Defect Classification',
    subtitle: 'Computer vision & image quality inspection',
    tags: ['Python', 'TensorFlow/Keras', 'MobileNetV2', 'Scikit-learn', 'OpenCV', 'NumPy', 'Pandas', 'Matplotlib'],
    points: [
      'Built a computer-vision pipeline that classifies defects from product images and estimates visible spoilage using HSV colour-space thresholding.',
      'Benchmarked Random Forest on RGB colour features against MobileNetV2 transfer learning on one held-out test set, and analysed the effect of class imbalance on accuracy.',
    ],
    github: `${SITE.github}/Orange-Defect-Classification`,
  },
  {
    repo: 'Realibility-Aware-Data-Agent',
    title: 'RADA — Reliability-Aware Data Agent',
    subtitle: 'AI data analysis with reliability scoring',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Pandas', 'Gemini API', 'GitHub Actions', 'Docker'],
    points: [
      'Developed an AI data-analysis platform that turns CSV/XLSX uploads into results carrying a reliability assessment.',
      'An LLM proposes analysis specifications; the backend validates and runs alternative model configurations, then reports stability through reliability scores and sensitivity analysis.',
      'Added an independent query-verification and auditing layer that re-checks results and supports reproducibility runs.',
    ],
    github: `${SITE.github}/Realibility-Aware-Data-Agent`,
  },
];

// Repos that should never be listed as projects.
export const EXCLUDED_REPOS = ['Meghana-s-Portfolio', 'Test_repo'];

// Display names for repos whose GitHub name reads poorly.
export const TITLE_OVERRIDES: Record<string, string> = {
  'AI-interview-monitoring-system': 'AI Interview Monitoring System',
  'AI-Proctor-FaceMonitor': 'AI Proctor Face Monitor',
  'medical-image-generation-gan': 'Medical Image Generation with DCGAN',
  'Crop-Price-Prediction-': 'Crop Price Prediction',
  'Recipe-management-system': 'Recipe Management System',
  'Focus-Sense': 'FocusSense',
  'API-gateway-container': 'API Gateway Container',
  'expense-tracker': 'Expense Tracker',
  GalaxyGeeks: 'GalaxyGeeks',
  SkillSpark: 'SkillSpark',
  AgriNova: 'AgriNova',
};

// Offline fallback, used if the GitHub API is unreachable or rate-limited.
const r = (name: string, description: string | null, language: string | null, topics: string[] = [], demo?: string): RepoCard => ({
  name, description, language, topics, github: `${SITE.github}/${name}`, demo,
});

export const FALLBACK_REPOS: RepoCard[] = [
  r('AI-interview-monitoring-system', 'AI-driven interview monitoring platform using computer vision, gaze and face analysis, audio monitoring and risk scoring for real-time behavioural insights.', 'TypeScript', ['mediapipe', 'opencv', 'flask', 'next-js']),
  r('medical-image-generation-gan', 'DCGAN-based synthetic medical image generation and real-vs-fake image detection using PyTorch.', 'Python', ['gan', 'pytorch', 'medical-imaging']),
  r('SkillSpark', 'AI-powered learning platform for interview and exam preparation with smart quizzes, adaptive flashcards and progress analytics.', null, [], 'https://skill-spark-seven.vercel.app'),
  r('GalaxyGeeks', 'SpaceTrash Hack: Revolutionizing Recycling on Mars.', null, [], 'https://galaxy-geeks.vercel.app'),
  r('AgriNova', 'AI-powered agriculture platform helping farmers make smarter crop and soil decisions using ML, soil data and weather patterns.', null),
  r('AI-Proctor-FaceMonitor', 'Real-time face monitoring for secure online interviews — detects face presence, absence and multiple faces.', 'Python'),
  r('Focus-Sense', 'Real-time iris-based attention monitoring that tracks eye movement via webcam and alerts on excessive distraction.', 'Python'),
  r('Crop-Price-Prediction-', 'Predicts crop prices from historical AGMARKNET market data for 5–6 major Indian crops.', null),
  r('Recipe-management-system', 'Recipe recommendation and ingredient substitution app built with FastAPI and MongoDB Atlas.', 'HTML', ['fastapi', 'mongodb']),
  r('API-gateway-container', null, 'Python'),
  r('expense-tracker', null, 'HTML'),
];
