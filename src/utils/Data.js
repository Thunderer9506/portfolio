const titles = ["Backend Developer", "Full Stack Developer", "Python Developer", "Automation"];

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
    "JavaScript",
    "HTML",
    "CSS",
    "GSAP",
    "Tailwind",
    "Bootstrap",
    "Streamlit",
  ],
  Backend: [
    "Node.js",
    "Express",
    "Python",
    "Flask",
    "SQLite",
    "FastAPI",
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
    "Seaborn"
  ],
  "Dev Tools": [
    "Git",
    "Github",
    "Docker",
    "VS Code",
    "Postman",
    "Figma"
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
    "Ollama"
  ],
};

// Build the `All` category from every other key
skillsData.All = Array.from(
  new Set([
    ...skillsData.Frontend,
    ...skillsData.Backend,
    ...skillsData["Dev Tools"],
    ...skillsData.Languages,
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
      "Built 5+ end-to-end ML web apps — vehicle prediction, fraud detection, heart disease, forest cover, and animal classification with full frontend + model integration.",
      "Covered the complete ML pipeline — data preprocessing, model training, and Flask-based deployment across diverse real-world domains.",
      "Completed a certified ML internship — gaining professional exposure to machine learning workflows beyond personal projects."
    ],
  },
  "Online Proctor Exam System": {
    title: "Team Lead",
    duration: "Feb - Present 2025",
    location: "Greater Noida",
    logo: "",
    description: [
      "Led a team to develop an online proctoring system with real-time monitoring capabilities.",
      "Implemented AI-powered cheating detection using computer vision and behavioral analysis.",
      "Designed scalable architecture to handle 1000+ concurrent exam sessions.",
    ],
  }
}

const education = [
  {
    institution: "IILM University",
    degree: "B.Tech in CSE Specialization in AI/ML",
    duration: "2024 - Present",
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
    id: 1,
    title: "Blog Dojo",
    description: "BlogDojo is a simple yet elegant blog web application built with Flask and Postgresql. Designed as a personal learning project, BlogDojo lets users create, edit, and view rich-text blog posts using a Quill-powered editor.",
    image: "project/blog-dojo.png",
    technologies: ["Flask", "Postgresql", "Quill.js", "SQLAlchemy"],
    github: "https://github.com/Thunderer9506/BlogDojo",
    liveDemo: "https://blogdojo.onrender.com/"
  },
  {
    id: 2,
    title: "Attendance Management System",
    description: "Uses AI Face recognition to identify person and mark his/her attendance and this software made using tkinter give you full control of the database",
    image: "/project/attendance-system.png",
    technologies: ["Python", "OpenCV", "Tkinter", "SQLite", "PIL"],
    github: "https://github.com/Thunderer9506/Attendance-System",
    liveDemo: null
  },
  {
    id: 3,
    title: "Animal Classification",
    description: "A simple yet powerful web application built with Streamlit to classify animal images using a custom-trained YOLOv8 model. Upload an image and see the model predict which animal it is!",
    image: "/project/animal-classification.png",
    technologies: ["Python", "Streamlit", "YOLOv8", "OpenCV"],
    github: "https://github.com/Thunderer9506/Animal-Classification-Website",
    liveDemo: "https://thunderer9506-animal-classification-website-home-ao1kf2.streamlit.app/"
  },
  {
    id: 4,
    title: "Pokédex",
    description: "A modern Pokédex web app built with React and Vite. Instantly browse, search, and explore the first 151 Pokémon with detailed stats, types, and moves. Fast, responsive, and easy to use!",
    image: "/project/pokedex.png",
    technologies: ["React", "Vite", "PokéAPI", "Tailwind"],
    github: "https://github.com/Thunderer9506/Pokedex",
    liveDemo: "https://pokemon-search-webapp.netlify.app/"
  },
  {
    id: 5,
    title: "Quiz Game V3",
    description: "A modern, full-stack quiz application powered by AI that generates dynamic questions, manages user authentication, handles payments, and provides a complete quiz experience with real-time evaluation.",
    image: "/project/quiz-game.png",
    technologies: ["Flask", "Langchain", "Redis", "Postgresql"],
    github: "https://github.com/Thunderer9506/Quiz_Game-V3",
    liveDemo: "https://quiz-game-v3.onrender.com"
  }
]

export { skillsData, titles, experience, education, socialLinks, navigationLinks, projects };