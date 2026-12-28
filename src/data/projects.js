export const PROFILE = {
  brand: "NITHESH.",
  name: "Addaguduru Nithesh Bharadwajj",
  role: "AI/ML Engineer and Python Developer",
  availability: "AVAILABLE FOR OPPORTUNITIES",
  headline: "Ideas into intelligence. Code into reality.",
  intro:
    "Hi, I'm Addaguduru Nithesh Bharadwajj — AI/ML Engineer and Python Developer.",
  email: "nitheshbharadwajj@gmail.com",
  github: "https://github.com/nithesh-bharadwajj-04",
  linkedin: "https://www.linkedin.com/in/nithesh-bharadwajj/",
  resumeUrl: "file:///home/nithesh/Downloads/A_Nithesh_Bharadwajj.pdf",
};

export const PROJECTS = [
  {
    id: "lingua-ai",
    code: "01",
    title: "LinguaAI – AI Answer Evaluator",
    category: "AI & Backend",
    summary:
      "AI-powered answer evaluation application built using Python, Streamlit, and the Gemini API to assess written responses with structured feedback.",
    stack: ["Python", "Streamlit", "Gemini API", "REST APIs"],
    repoUrl: "https://github.com/nithesh-bharadwajj-04",
    liveUrl: "https://streamlit.app",
    overview:
      "An interactive assessment tool designed to evaluate learner answers against reference criteria and return actionable rubric-based feedback.",
    problem:
      "Manual grading of open-ended written responses is time-consuming and lacks immediate feedback loops for learners.",
    implementation:
      "Built a Streamlit frontend connected to a Python evaluation pipeline using Google's Gemini API and REST integrations to score responses and highlight improvement areas.",
    challenges:
      "Balancing prompt structure for consistent rubric scoring while keeping response latency low for interactive sessions.",
  },
  {
    id: "f1-predictions",
    code: "02",
    title: "F1 Predictions",
    category: "Machine Learning",
    summary:
      "Formula 1 machine learning prediction workflow analyzing historical race and driver data to model race outcomes.",
    stack: ["Python", "Machine Learning", "F1 Data"],
    repoUrl: "https://github.com/nithesh-bharadwajj-04/F1-predictions",
    liveUrl: "",
    overview:
      "A machine learning pipeline structured to process historical Formula 1 race datasets and predict race performance outcomes.",
    problem:
      "Formula 1 race results depend on interacting variables across qualifying pace, circuit characteristics, and constructor performance.",
    implementation:
      "Engineered features from historical Formula 1 race datasets in Python and trained supervised machine learning models to evaluate predictive accuracy across race weekends.",
    challenges:
      "Handling non-linear race variables such as safety cars, weather shifts, and constructor regulation changes across seasons.",
  },
  {
    id: "f1-analytics-pipeline",
    code: "03",
    title: "F1 Data Analytics Pipeline",
    category: "Cloud & Data",
    summary:
      "Cloud-based Formula 1 data analytics workflow built on Google Cloud using BigQuery SQL, Cloud Storage, and Looker Studio.",
    stack: ["Google Cloud", "BigQuery SQL", "Cloud Storage", "Looker Studio"],
    repoUrl: "https://github.com/nithesh-bharadwajj-04",
    liveUrl: "",
    overview:
      "An end-to-end cloud analytics pipeline that ingests, transforms, and visualizes Formula 1 race and driver statistics.",
    problem:
      "Raw multi-season motorsport datasets require structured cloud warehousing before race engineers or analysts can query trends efficiently.",
    implementation:
      "Staged raw datasets in Google Cloud Storage, modeled analytical tables in BigQuery using SQL, and connected Looker Studio dashboards for interactive reporting.",
    challenges:
      "Structuring partitioned tables and clean relational schemas in BigQuery to keep dashboard queries fast and cost-efficient.",
  },
  {
    id: "nifty-50-predictor",
    code: "04",
    title: "NIFTY 50 Stock Return Predictor",
    category: "Machine Learning",
    summary:
      "Machine learning web application exploring stock-return prediction on NIFTY 50 index data using Random Forest and Linear Regression models.",
    stack: ["Python", "Random Forest", "Linear Regression", "Streamlit"],
    repoUrl: "https://github.com",
    liveUrl: "",
    overview:
      "An interactive financial ML application comparing ensemble and linear regression approaches on historical NIFTY 50 return series.",
    problem:
      "Financial return series exhibit high noise and non-stationarity, making single-model assumptions brittle without comparative evaluation.",
    implementation:
      "Preprocessed historical market data in Python, trained Random Forest and Linear Regression models, and exposed interactive model comparisons in Streamlit.",
    challenges:
      "Preventing data leakage in time-ordered splits and interpreting variance differences between linear baselines and tree ensembles.",
  },
  {
    id: "monoposto-telemetry",
    code: "05",
    title: "Monoposto Telemetry Analyser",
    category: "Data Visualization",
    summary:
      "Browser-based racing telemetry analysis and visualization tool built with React, Recharts, and client-side IndexedDB storage.",
    stack: ["React", "JavaScript", "Recharts", "IndexedDB"],
    repoUrl: "https://github.com/nithesh-bharadwajj-04",
    liveUrl: "",
    overview:
      "A local-first telemetry analysis interface allowing drivers to store, inspect, and compare lap telemetry traces directly in the browser.",
    problem:
      "Reviewing multi-lap telemetry sessions often requires heavy desktop software or server uploads.",
    implementation:
      "Used IndexedDB for persistent client-side session storage and Recharts to render interactive lap-by-lap telemetry comparisons in React.",
    challenges:
      "Rendering dense telemetry time-series smoothly in browser charts while keeping session persistence responsive.",
  },
];

export const ABOUT = {
  heading: "Curiosity drives what I build.",
  intro:
    "I'm an AI/ML graduate who enjoys understanding how things work, experimenting with data, and turning ideas into practical applications. I like exploring the intersection of machine learning, software development and data engineering.",
  highlights: [
    "B.Tech AI/ML Graduate",
    "Machine Learning Enthusiast",
    "Practical Problem Solver",
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: "programming",
    label: "Programming",
    items: ["Python", "SQL", "Java", "JavaScript"],
    relatedProjectIds: ["lingua-ai", "f1-predictions", "monoposto-telemetry"],
  },
  {
    id: "ml",
    label: "Machine Learning",
    items: ["Scikit-learn", "XGBoost", "Random Forest", "Regression", "Feature Engineering"],
    relatedProjectIds: ["f1-predictions", "nifty-50-predictor"],
  },
  {
    id: "ai-backend",
    label: "AI & Backend",
    items: ["Gemini API", "Flask", "REST APIs", "Streamlit"],
    relatedProjectIds: ["lingua-ai", "nifty-50-predictor"],
  },
  {
    id: "cloud-data",
    label: "Cloud & Data",
    items: ["Google Cloud", "BigQuery", "Cloud Storage", "MySQL"],
    relatedProjectIds: ["f1-analytics-pipeline"],
  },
  {
    id: "visualization",
    label: "Data Visualization",
    items: ["Power BI", "Looker Studio", "Matplotlib", "Pandas", "NumPy"],
    relatedProjectIds: ["f1-analytics-pipeline", "monoposto-telemetry"],
  },
  {
    id: "dev-tools",
    label: "Development Tools",
    items: ["Git", "GitHub", "Jupyter Notebook"],
    relatedProjectIds: ["f1-predictions", "nifty-50-predictor"],
  },
];

export const EDUCATION = {
  degree: "B.Tech – Artificial Intelligence and Machine Learning",
  institution: "Marri Laxman Reddy Institute of Technology & Management",
  period: "2022–2026",
  score: "CGPA: 8.2/10",
};

export const CREDENTIALS = [
  {
    type: "Certification",
    title: "Google Cloud Associate Data Practitioner",
    issuer: "Google Cloud",
    date: "Verified Credential",
    verifyUrl: "",
  },
  {
    type: "Internship",
    title: "AI/ML Virtual Internship",
    issuer: "AWS Academy & EduSkills",
    date: "Virtual Internship Programme",
    verifyUrl: "",
  },
  {
    type: "Learning Programme",
    title: "Agentic AI Project-Based Learning",
    issuer: "IBM SkillsBuild",
    date: "Project-Based Programme",
    verifyUrl: "",
  },
];
