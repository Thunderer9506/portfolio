const titles = ["AI Engineer","Backend Engineer", "Full Stack Developer", "Python Developer", "Automation"];

const socialLinks = {
  linkedin: "https://www.linkedin.com",
  github: "https://github.com/Thunderer9506",
  blog: "https://blogdojo.onrender.com/"
};

const navigationLinks = [
  { name: "Home", to: "/", icon: "fa-solid fa-house" },
  { name: "Projects", to: "/projects", icon: "fa-solid fa-code" },
  { name: "Contact", to: "/contact", icon: "fa-solid fa-phone" },
  { name: "Blog", href: socialLinks.blog, icon: "fa-solid fa-book" },
  { name: "GitHub", href: socialLinks.github, icon: "fa-brands fa-github" }
];


const skillsData = {
  All: [],
  Frontend: [
    "React",
    "HTML",
    "CSS",
    "GSAP",
    "Tailwind",
    "Bootstrap",
    "Streamlit",
    "Vite",
  ],
  Backend: [
    "FastAPI",
    "Langchain",
    "Langgraph",
    "Flask",
    "Alembic",
    "SQLAlchemy",
    "Node.js",
    "Express",
    "SQLite",
    "PostgreSQL",
    "MongoDB",
    "Supabase",
    "Firebase",
    "Redis",
    "Open-CV",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Matplotlib",
    "Seaborn",
    "Selenium",
  ],
  "Dev Tools": [
    "Git",
    "Github",
    "Docker",
    "VS Code",
    "Postman",
    "Figma",
    "OAuth"
  ],
  Languages: [
    "JavaScript",
    "Python",
    "C++",
  ],
  Other: [
    "REST APIs",
    "Unit Testing",
    "AWS",
    "Claude",
    "Gemini",
    "Ollama",
    "LM Studio",
    "Blender",
    "Arduino"

  ],
};

// Build the `All` category from every other key
skillsData.All = Array.from(
  new Set([
    ...skillsData.Languages,
    ...skillsData.Backend,
    ...skillsData.Frontend,
    ...skillsData["Dev Tools"],
    ...skillsData.Other,
  ])
);

const experience = {
  "Unified Mentor": {
    title: "Machine Learning Intern",
    duration: "Aug - Nov 2025",
    location: "Gurgaon (Remote)",
    logo: "/experience/unifiedmentor_logo.jpg",
    description: [
      "Independently designed and shipped 5 end-to-end ML pipelines, covering preprocessing, training, evaluation, and Streamlit-based deployment.",
      "Applied supervised learning algorithms (regression, classification, ensemble methods) with Scikit-learn, NumPy, and Pandas, automating visualization with Matplotlib and Seaborn.",
    ],
  },
  "Online Proctor Exam System": {
    title: "Team Lead",
    duration: "Feb - Present 2025",
    location: "Greater Noida",
    logo: "",
    description: [
      "Led a team of 5 to build an AI-powered exam proctoring system (Flask, OpenCV, Socket.IO, MongoDB) with real-time face detection via WebSocket streams to flag tab switches and multiple faces.",
      "Implemented role-based access control, bcrypt authentication, and an admin dashboard with live violation analytics",
      "Designed scalable architecture to handle 1000+ concurrent exam sessions.",
    ],
  }
}

const education = [
  {
    institution: "IILM University",
    degree: "B.Tech in CSE Specialization in AI/ML",
    duration: "2024 - 2028",
    logo: "/education/iilm.jpg",
  },
  {
    institution: "Ralli International School",
    degree: "12th Grade",
    duration: "2022 - 2024",
    logo: "/education/ralli.png",
  },
]

const projects = [
  {
    title: "Dev Mind",
    description: "Dev Mind is an intelligent, agentic system designed to autonomously analyze GitHub repositories for security vulnerabilities, propose fixes, and automatically create Pull Requests with the corrected code. It leverages a sophisticated multi-layered architecture combining LangGraph for workflow orchestration and FastAPI for high-performance API handling.",
    image: "project/dev-mind.png",
    technologies: ["FastAPI", "Groq", "Langgraph", "GithubAPI", "PostgreSQL", "Docker"],
    github: "https://github.com/Thunderer9506/Dev-Mind",
    liveDemo: "https://devmin.streamlit.app/"
  },
  {
    title: "Blog Dojo",
    description: "BlogDojo is a simple yet elegant blog web application built with Flask and Postgresql. Designed as a personal learning project, BlogDojo lets users create, edit, and view rich-text blog posts using a Quill-powered editor.",
    image: "project/blog-dojo.png",
    technologies: ["Flask", "Postgresql", "Quill.js", "SQLAlchemy"],
    github: "https://github.com/Thunderer9506/BlogDojo",
    liveDemo: "https://blogdojo.onrender.com/"
  },
  {
    title: "Attendance Management System",
    description: "Uses AI Face recognition to identify person and mark his/her attendance and this software made using tkinter give you full control of the database",
    image: "/project/attendance-system.png",
    technologies: ["Python", "OpenCV", "Tkinter", "SQLite", "PIL"],
    github: "https://github.com/Thunderer9506/Attendance-System",
    liveDemo: null
  },
  {
    title: "Animal Classification",
    description: "A simple yet powerful web application built with Streamlit to classify animal images using a custom-trained YOLOv8 model. Upload an image and see the model predict which animal it is!",
    image: "/project/animal-classification.png",
    technologies: ["Python", "Streamlit", "YOLOv8", "OpenCV"],
    github: "https://github.com/Thunderer9506/Animal-Classification-Website",
    liveDemo: "https://thunderer9506-animal-classification-website-home-ao1kf2.streamlit.app/"
  },
  {
    title: "Pokédex",
    description: "A modern Pokédex web app built with React and Vite. Instantly browse, search, and explore the first 151 Pokémon with detailed stats, types, and moves. Fast, responsive, and easy to use!",
    image: "/project/pokedex.png",
    technologies: ["React", "Vite", "PokéAPI", "Tailwind"],
    github: "https://github.com/Thunderer9506/Pokedex",
    liveDemo: "https://pokemon-search-webapp.netlify.app/"
  },
  {
    title: "Quiz Game V3",
    description: "A modern, full-stack quiz application powered by AI that generates dynamic questions, manages user authentication, handles payments, and provides a complete quiz experience with real-time evaluation.",
    image: "/project/quiz-game.png",
    technologies: ["Flask", "Langchain", "Redis", "Postgresql"],
    github: "https://github.com/Thunderer9506/Quiz_Game-V3",
    liveDemo: "https://quiz-game-v3.onrender.com"
  }
]

export { skillsData, titles, experience, education, socialLinks, navigationLinks, projects };