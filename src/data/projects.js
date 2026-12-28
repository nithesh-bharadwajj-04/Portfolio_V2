export const PROFILE = {
  brand: "NITHESH.",
  name: "Addaguduru Nithesh Bharadwajj",
  role: "AI/ML Engineer & Python Developer",
  availability: "AVAILABLE FOR OPPORTUNITIES",
  headline: "Ideas into intelligence. Code into reality.",
  intro:
    "Hi, I'm Addaguduru Nithesh Bharadwajj — AI/ML Engineer and Python Developer.",
  email: "nitheshbharadwajj@gmail.com",
  github: "https://github.com/nithesh-bharadwajj-04",
  linkedin: "https://www.linkedin.com/in/nithesh-bharadwajj/",
  resumeUrl: "/resume.pdf",
};

export const PROJECTS = [
  {
    id: "lingua-ai",
    code: "01",
    category: "AI APPLICATION",
    title: "LinguaAI: AI Answer Evaluator",
    summary:
      "AI-powered subjective answer evaluation platform that grades student responses against reference rubrics with structured, criterion-level feedback.",
    stack: ["Python", "Streamlit", "Gemini API", "REST APIs"],
    repoUrl: "https://github.com/nithesh-bharadwajj-04/lingua-ai",
    liveUrl: "", // Add verified Streamlit URL if deployed
    imageUrl: "", // Optional: "/projects/lingua-ai.png"
    overview:
      "LinguaAI automates subjective answer grading by comparing learner submissions against model answers and structured marking rubrics, returning point-by-point justifications and improvement suggestions.",
    problem:
      "Manual evaluation of descriptive answers is time-consuming and inconsistent, while simple keyword matching fails to recognize valid paraphrasing or partial conceptual understanding.",
    dataset:
      "User-submitted question prompts, reference answer keys, rubric weightings, and structured JSON evaluation schemas processed via Gemini API and REST endpoints.",
    implementation:
      "Built a multi-step Streamlit interface backed by Python prompt-orchestration modules that enforce structured JSON outputs from the Gemini API, separating concept coverage, clarity, and factual accuracy.",
    results:
      "Delivers repeatable criterion-by-criterion scoring and actionable feedback within seconds per submission, eliminating manual rubric tallying during practice assessments.",
    challenges:
      "Handling inconsistent LLM output formatting and edge-case short answers required strict schema validation, fallback parsing, and calibrated prompt constraints.",
  },
  {
    id: "f1-predictions",
    code: "02",
    category: "MACHINE LEARNING",
    title: "F1 Predictions",
    summary:
      "Formula 1 qualifying and race-pace prediction pipeline leveraging historical session telemetry and machine learning regression models.",
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "FastF1"],
    repoUrl: "https://github.com",
    liveUrl: "",
    imageUrl: "",
    overview:
      "An end-to-end Formula 1 predictive modeling workflow that ingests historical session timing, sector splits, and compound data to forecast driver lap times and race performance.",
    problem:
      "Formula 1 performance varies sharply across circuits, tire compounds, and track evolution, making naive historical averages unreliable for predicting weekend pace.",
    dataset:
      "Historical Formula 1 session timing, sector deltas, tire compound stints, and driver/constructor performance logs structured into clean tabular features.",
    implementation:
      "Engineered domain-specific pace and delta features in Python using Pandas and NumPy, training regression models in Scikit-learn with strict chronological train/test splits to prevent data leakage.",
    results:
      "Evaluated on the 2024 United States Grand Prix benchmark, achieving 0.3639s Mean Absolute Error (MAE) compared to a 0.3921s baseline, with an R² score of 0.8333.",
    challenges:
      "Accounting for outlier laps caused by safety cars, traffic, and wet-to-dry transitions required careful lap filtering and feature normalization.",
  },
  {
    id: "f1-analytics-pipeline",
    code: "03",
    category: "CLOUD & DATA ENGINEERING",
    title: "F1 Data Analytics Pipeline",
    summary:
      "Cloud-native Formula 1 data warehouse and analytics pipeline built on Google Cloud Storage, BigQuery SQL, and Looker Studio.",
    stack: ["Google Cloud", "BigQuery SQL", "Cloud Storage", "Looker Studio"],
    repoUrl: "https://github.com",
    liveUrl: "",
    imageUrl: "",
    overview:
      "A cloud data engineering pipeline designed to ingest raw Formula 1 race datasets into Google Cloud Storage, transform them into analytical tables in BigQuery, and visualize race strategy trends in Looker Studio.",
    problem:
      "Raw motorsport race logs are fragmented across multiple tables and nested schemas, making ad-hoc SQL querying slow and difficult to explore visually.",
    dataset:
      "Multi-season Formula 1 race results, lap timings, pit-stop durations, and constructor standings stored as partitioned datasets in Cloud Storage and BigQuery.",
    implementation:
      "Staged raw files in Google Cloud Storage buckets, authored modular BigQuery SQL transformation views using window functions and aggregations, and connected curated tables to interactive Looker Studio dashboards.",
    results:
      "Enabled sub-second analytical queries across multi-season lap and pit-stop records with interactive filtering by circuit, constructor, and season.",
    challenges:
      "Designing partitioned and clustered BigQuery schemas to minimize bytes scanned while keeping SQL transformations readable and maintainable.",
  },
  {
    id: "nifty-50-predictor",
    code: "04",
    category: "QUANTITATIVE ML",
    title: "NIFTY 50 Stock Return Predictor",
    summary:
      "Interactive equity return forecasting web application comparing Random Forest and Linear Regression models on historical NIFTY 50 market data.",
    stack: ["Python", "Random Forest", "Linear Regression", "Streamlit"],
    repoUrl: "https://github.com",
    liveUrl: "",
    imageUrl: "",
    overview:
      "A financial machine learning dashboard that processes historical NIFTY 50 index and constituent price series to model next-period return behavior and compare linear versus ensemble regressors.",
    problem:
      "Financial time-series data exhibits high noise and non-stationary volatility, requiring disciplined feature engineering and out-of-sample validation to avoid overfitting.",
    dataset:
      "Historical OHLCV market data for NIFTY 50 stocks enriched with rolling moving averages, lagged returns, and realized volatility indicators.",
    implementation:
      "Built a Python preprocessing and feature pipeline paired with Scikit-learn Random Forest and Linear Regression estimators, surfaced through an interactive Streamlit dashboard for model inspection.",
    results:
      "Provides side-by-side out-of-sample error comparisons (MAE/RMSE) and predicted-versus-actual return trajectories across selectable forecast horizons.",
    challenges:
      "Preventing look-ahead bias during rolling window calculations and balancing tree depth in Random Forest to control variance on noisy market regimes.",
  },
  {
    id: "monoposto-telemetry",
    code: "05",
    category: "FRONTEND & TELEMETRY",
    title: "Monoposto Telemetry Analyser",
    summary:
      "Browser-based racing telemetry visualization and lap-comparison tool powered by React, Recharts, and local IndexedDB persistence.",
    stack: ["React", "JavaScript", "Recharts", "IndexedDB"],
    repoUrl: "https://github.com",
    liveUrl: "",
    imageUrl: "",
    overview:
      "An offline-capable web application for inspecting single-seater racing telemetry traces—allowing drivers and analysts to overlay speed, throttle, brake, and gear channels across laps.",
    problem:
      "Large telemetry session exports are cumbersome to inspect in spreadsheets and often require heavy desktop software for multi-lap trace comparison.",
    dataset:
      "Client-side imported telemetry session logs containing distance-indexed speed, throttle, braking, RPM, and gear channels persisted in browser IndexedDB.",
    implementation:
      "Developed a responsive React interface using Recharts for synchronized multi-channel line charts and IndexedDB for fast local storage and retrieval of multi-megabyte session files without backend latency.",
    results:
      "Supports instant client-side session loading, smooth multi-lap channel overlays, and persistent local session management across browser reloads.",
    challenges:
      "Maintaining smooth chart rendering performance across dense telemetry sample arrays required data downsampling and memoized React state updates.",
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
    items: [
      "Scikit-learn",
      "XGBoost",
      "Random Forest",
      "Regression",
      "Feature Engineering",
    ],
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
    label: "Data Visualisation",
    items: ["Power BI", "Looker Studio", "Matplotlib", "Pandas", "NumPy"],
    relatedProjectIds: [
      "f1-analytics-pipeline",
      "f1-predictions",
      "monoposto-telemetry",
    ],
  },
  {
    id: "dev-tools",
    label: "Development Tools",
    items: ["Git", "GitHub", "Jupyter Notebook"],
    relatedProjectIds: ["f1-predictions", "lingua-ai", "monoposto-telemetry"],
  },
];

export const EDUCATION = {
  degree: "B.Tech – Artificial Intelligence and Machine Learning",
  institution: "Marri Laxman Reddy Institute of Technology & Management",
  period: "2022 – 2026",
  score: "CGPA: 8.2 / 10",
};

export const CREDENTIALS = [
  {
    type: "Certification",
    title: "Google Cloud Associate Data Practitioner",
    issuer: "Google Cloud",
    date: "Verified Credential",
    verifyUrl: "", // Add Credly/Google verification link when ready
  },
  {
    type: "Virtual Internship",
    title: "AI/ML Virtual Internship",
    issuer: "AWS Academy & EduSkills",
    date: "Internship Program",
    verifyUrl: "",
  },
  {
    type: "Project-Based Learning",
    title: "Agentic AI Project-Based Learning",
    issuer: "IBM SkillsBuild",
    date: "Learning Program",
    verifyUrl: "",
  },
];
