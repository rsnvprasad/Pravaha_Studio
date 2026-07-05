export interface Resource {
  title: string;
  description: string;

  type:
    | "Book"
    | "Paper"
    | "Video"
    | "Repository"
    | "Course"
    | "Article"
    | "Tool"
    | "Language"
    | "Solver"
    | "Pre-Processing Tool"
    | "Post-Processing Tool";

  learningStage?:
    | "📖 Foundational"
    | "⭐ Must Read"
    | "🧠 Deep Dive"
    | "🚀 Project Inspiration"
    | "🔬 Research"
    | "💡 Personal Favorite";

  author?: string;
  source?: string;

  links?: {
    paper?: string;
    github?: string;
    youtube?: string;
    website?: string;
    linkedin?: string;
    huggingface?: string;
  };

  notes?: string;
  featured?: boolean;
  tags: string[];
}

export interface Category {
  title: string;
  description: string;
  resources: Resource[];
}

export const knowledgeRiver = {
  eyebrow: "KNOWLEDGE RIVER",

  title: "A Curated Flow of Learning Resources",

  introduction:
    "Curiosity is the source of every learning journey. Every river is fed by countless streams. Likewise, every learner is shaped by countless teachers, books, conversations, and experiences. Knowledge River is my way of acknowledging those influences and sharing them with others.",

  categories: [
    {
      title: "Artificial Intelligence",
      description:
        "Machine Learning, Deep Learning, Scientific AI and Surrogate Modelling.",

      resources: [
        {
          title: "StatQuest",
          description:
            "My favorite YouTube channel for building intuition before mathematics.",
          type: "Video",
          learningStage: "📖 Foundational",
          author: "Dr. Josh Starmer",
          source: "YouTube",
          links: {
            youtube: "https://youtube.com/@statquest",
            website: "https://statquest.org",
          },
          featured: true,
          tags: ["Machine Learning", "Statistics", "Deep Learning"],
        },

        {
          title: "Steve Brunton",
          description:
            "One of the best educators for scientific machine learning, reduced-order modelling, dynamical systems, PINNs, and engineering AI.",
          type: "Video",
          learningStage: "🧠 Deep Dive",
          author: "Steve Brunton",
          source: "YouTube",
          links: {
            youtube: "https://www.youtube.com/@Eigensteve",
            website: "https://www.eigensteve.com",
          },
          featured: true,
          tags: [
            "Scientific Machine Learning",
            "PINNs",
            "Reduced Order Modelling",
            "Dynamical Systems",
            "Engineering AI",
          ],
        },

        {
          title: "CarCrashNet",
          description:
            "A public benchmark for data-driven structural crash simulation, combining bumper-beam and full-vehicle crash datasets with machine learning benchmarks for AI-driven crashworthiness research.",
          type: "Paper",
          learningStage: "🔬 Research",
          author: "Mohamed Elrefaie, Dule Shu, Matthew Klenk, Faez Ahmed",
          source: "LinkedIn / arXiv / GitHub",
          links: {
            paper: "https://arxiv.org/abs/2605.07098",
            github: "https://github.com/Mohamedelrefaie/CarCrashNet",
            linkedin:
              "https://www.linkedin.com/feed/update/urn:li:activity:7478417219056738304/",
          },
          featured: true,
          tags: [
            "Vehicle Safety",
            "OpenRadioss",
            "Crashworthiness",
            "Structural Simulation",
            "Scientific Machine Learning",
            "Surrogate Modelling",
          ],
        },

        {
          title: "Building Transolver from Scratch",
          description:
            "A detailed educational series explaining how to build a Transolver architecture from the ground up using OpenRadioss crash simulation data before extending it with NVIDIA PhysicsNeMo.",
          type: "Article",
          learningStage: "⭐ Must Read",
          author: "Dr. Sudeep Chavare",
          source: "LinkedIn / Medium",
          links: {
            linkedin:
              "https://www.linkedin.com/feed/update/urn:li:activity:7462112929119834112/",
            website:
              "https://medium.com/@sudeepdc/building-a-ground-up-transolver-on-openradioss-data-2fc2ded1fff4",
          },
          featured: true,
          tags: [
            "Crashworthiness",
            "OpenRadioss",
            "Scientific Machine Learning",
            "Transolver",
            "Neural Operators",
          ],
        },

        {
          title: "OpenRadioss2PhysicsNeMo",
          description:
            "A practical open-source workflow using Google Colab demonstrating how OpenRadioss crash simulation data can be integrated with NVIDIA PhysicsNeMo to build AI-driven surrogate models for structural crashworthiness.",
          type: "Repository",
          learningStage: "🚀 Project Inspiration",
          author: "Houssem Mouradi",
          source: "GitHub",
          links: {
            github:
              "https://github.com/HoussemMouradi/OpenRadioss2PhysicsNeMo",
          },
          featured: true,
          tags: [
            "Crashworthiness",
            "PhysicsNeMo",
            "OpenRadioss",
            "Google Colab",
            "Scientific Machine Learning",
            "Neural Operators",
            "Surrogate Modelling",
          ],
        },
      ],
    },

    {
      title: "Engineering",
      description: "Crashworthiness, CAE, optimization and simulation.",

      resources: [
        {
          title: "OpenRadioss",
          description:
            "An open-source finite element solver for dynamic, impact, and crash simulation. Highly relevant for crashworthiness studies, solver learning, and open CAE workflows.",
          type: "Solver",
          learningStage: "⭐ Must Read",
          author: "OpenRadioss Community",
          source: "Website / GitHub",
          links: {
            website: "https://openradioss.org/",
            github: "https://github.com/OpenRadioss/OpenRadioss",
          },
          featured: true,
          tags: [
            "Crashworthiness",
            "Finite Element Analysis",
            "Impact Simulation",
            "Open Source CAE",
            "Solver",
          ],
        },

        {
          title: "ParaView",
          description:
            "An open-source visualization platform widely used for scientific and engineering post-processing, including simulation results particularly for OpenRadioss, VTK data, and large-scale datasets.",
          type: "Post-Processing Tool",
          learningStage: "💡 Personal Favorite",
          author: "Kitware",
          source: "Website / Documentation",
          links: {
            website: "https://www.paraview.org/",
            paper: "https://docs.paraview.org/en/latest/",
          },
          featured: true,
          tags: [
            "Post Processing",
            "Visualization",
            "VTK",
            "CAE",
            "Scientific Computing",
          ],
        },

        {
          title: "LS-PrePost",
          description:
            "A free pre and post-processing tool widely used to create, edit, visualize, and analyze explicit finite element models for LS-DYNA explicit and implicit calculations. It can also be used to prepare keyword models that are compatible with OpenRadioss, making it an excellent companion for open-source crash simulation workflows.",
          type: "Pre-Processing Tool",
          learningStage: "📖 Foundational",
          author: "LSTC / Ansys",
          source: "Website / Documentation",
          links: {
            website: "https://lsdyna.ansys.com/ls-prepost-2/",
          },
          featured: true,
          tags: [
            "Pre Processing",
            "Post Processing",
            "LS-DYNA",
            "OpenRadioss",
            "Crashworthiness",
            "Keyword Editor",
          ],
        },
      ],
    },

    {
      title: "Programming",
      description: "Programming languages and frameworks.",

      resources: [
        {
          title: "Python",
          description:
            "The primary programming language powering modern engineering automation, data science, machine learning, and scientific computing.",
          type: "Language",
          learningStage: "📖 Foundational",
          author: "Python Software Foundation",
          source: "Official Website",
          links: {
            website: "https://www.python.org/",
          },
          featured: true,
          tags: [
            "Python",
            "Automation",
            "Machine Learning",
            "Scientific Computing",
            "Engineering",
          ],
        },

        {
          title: "PyTorch",
          description:
            "An open-source deep learning framework widely used for research and production. It forms the foundation for many modern AI and scientific machine learning applications.",
          type: "Tool",
          learningStage: "🧠 Deep Dive",
          author: "PyTorch Foundation",
          source: "Official Website",
          links: {
            website: "https://pytorch.org/",
            github: "https://github.com/pytorch/pytorch",
          },
          featured: true,
          tags: [
            "Deep Learning",
            "Neural Networks",
            "PyTorch",
            "Scientific AI",
          ],
        },

        {
          title: "Streamlit",
          description:
            "One of the simplest frameworks for transforming Python scripts into interactive web applications. It played an important role in developing my engineering AI proof-of-concepts.",
          type: "Tool",
          learningStage: "💡 Personal Favorite",
          author: "Snowflake",
          source: "Official Website",
          links: {
            website: "https://streamlit.io/",
            github: "https://github.com/streamlit/streamlit",
          },
          featured: true,
          tags: ["Python", "Dashboard", "AI", "Data Science", "Visualization"],
        },
      ],
    },

    {
      title: "Learning Shelf",
      description: "Books, videos, repositories and personal notes.",

      resources: [
        {
          title: "The StatQuest Illustrated Guide to Machine Learning",
          description:
            "One of the most intuitive books for understanding machine learning from first principles before diving into mathematical details.",
          type: "Book",
          learningStage: "⭐ Must Read",
          author: "Josh Starmer",
          source: "Book",
          links: {
            website: "https://statquest.org/statquest-store/",
          },
          featured: true,
          tags: ["Machine Learning", "Statistics", "Beginner"],
        },

        {
          title: "Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow",
          description:
            "A practical reference covering classical machine learning and deep learning with numerous hands-on examples.",
          type: "Book",
          learningStage: "🧠 Deep Dive",
          author: "Aurélien Géron",
          source: "Book",
          links: {
            website:
              "https://www.amazon.com/dp/1492032646?lv=shuf&channelId=500&plpRedirect=mhFallback",
          },
          featured: true,
          tags: ["Machine Learning", "Deep Learning", "Python"],
        },

        {
          title: "Deep Learning",
          description:
            "A comprehensive reference introducing the theoretical foundations of modern deep learning.",
          type: "Book",
          learningStage: "🔬 Research",
          author: "Ian Goodfellow, Yoshua Bengio, Aaron Courville",
          source: "Book",
          links: {
            website:
              "https://www.amazon.com/dp/0262035618?lv=shuf&channelId=500&plpRedirect=mhFallback",
          },
          featured: true,
          tags: ["Deep Learning", "Neural Networks", "AI"],
        },
      ],
    },
  ] as Category[],
};