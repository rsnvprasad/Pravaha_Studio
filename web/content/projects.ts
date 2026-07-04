export const projectsContent = {
  hero: {
    eyebrow: "Engineering Lab",
    title: "Projects, Experiments, and Case Studies",
    description:
      "Engineering is best understood through what we build. Every project in this lab represents an opportunity to explore an engineering challenge, experiment with new ideas, and transform learning into practical solutions.",
  },

  featuredProjects: [
    {
      title: "3D Bumper Beam AI",
      category: "Crashworthiness · Machine Learning · Surrogate Modelling",
      status: "Flagship Project",
      description:
        "A crashworthiness-focused machine learning workflow built from OpenRadioss simulations to predict bumper beam structural response (Peak Displacement & Peak Force Transfer) using regression models, interpolators, neural networks, and interactive visualization.",
      highlights: [
       "OpenRadioss crash simulation workflow", 
        "100 DOE simulations",
        "Random Forest, Gradient Boosting, XGBoost, Neural Networks, RBF, and RBFNN model comparison",
        "Interactive Streamlit dashboard",
      ],
      technologies: [
        "OpenRadioss",
        "LS PrePost",
        "Paraview",
        "Python",
        "Scikit-learn",
        "PyTorch",
        "Optuna",
        "Streamlit",
      ],
      links: {
        github: "https://github.com/rsnvprasad/bumper-beam-crash-surrogate-modeling",
        huggingFace: "",
        caseStudy: "https://bumper-beam-crash-ai.streamlit.app/",
      },
    },
    {
      title: "1D Cantilever Beam AI",
      category: "Structural Analysis · Regression · Model Comparison",
      status: "Learning Foundation",
      description:
        "A foundational surrogate modelling project used to compare classical regression, ensemble methods, neural networks, and RBF interpolators for structural response (Deflection & Stress) prediction.",
      highlights: [
        "Physics-based structural synthetic dataset",
        "Regression and interpolation comparison",
        "Model credibility using R², MAE, and RMSE",
        "Interactive prediction workflow",
      ],
      technologies: [
        "Python",
        "Scikit-learn",
        "PyTorch",
        "RBF",
        "Streamlit",
      ],
      links: {
        github: "https://github.com/rsnvprasad/ml-for-cae-cantilever-beam-poc",
        huggingFace: "",
        caseStudy: "https://ml-for-cae-cantilever-beam-poc.streamlit.app/",
      },
    },
  ],

  softwareProjects: [
    {
      title: "Strava Insights Dashboard",
      category: "Sports Analytics · Data Visualization · Streamlit",
      status: "Personal Analytics",
      description:
        "A personal analytics dashboard that transforms my own cycling and running data into meaningful insights across distance, consistency, activity patterns, and endurance progress.",
      highlights: [
        "Cycling and running analytics",
        "Performance trend visualization",
        "Interactive dashboard design",
        "Personal endurance tracking",
      ],
      technologies: ["Python", "Pandas", "Plotly", "Strava API", "Garmin Data", "Streamlit"],
      links: {
        github: "https://github.com/rsnvprasad/prasads-multi-sports-insights-dashboard",
        huggingFace: "https://huggingface.co/datasets/rsnvprasad/bumper-beam-crash-ai-journey/tree/main",
        caseStudy: "https://prasads-multi-sports-insights-dashboard.streamlit.app/",
      },
    },
    {
      title: "Pravaha Studio",
      category: "Personal Website · Product Design · Lifelong Learning",
      status: "Live Portfolio",
      description:
        "A personal digital studio built to bring together engineering experience, AI projects, sports, teaching, volunteering, agriculture, and lifelong learning.",
      highlights: [
        "Next.js portfolio architecture",
        "Content-driven design",
        "Responsive user interface",
        "Foundation for Pravaha Lab",
      ],
      technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
      links: {
        github: "",
        huggingFace: "",
        caseStudy: "https://prasads-pravaha-studio.streamlit.app/",
      },
    },
  ],

  upcomingProjects: [
    "Pravaha Lab",
    "CAE & ML Foundations",
    "PINNs for Engineering",
    "MeshGraphNet Exploration",
    "Digital Twins",
    "Agricultural AI for Farmers",
  ],
};