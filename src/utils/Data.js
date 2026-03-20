const titles = ["Backend Developer", "Full Stack Developer", "Python Developer", "Automation"];

const socialLinks = {
  linkedin: "https://www.linkedin.com",
  github: "https://github.com/Thunderer9506",
  blog: "https://www.linkedin.com"
};

const navigationLinks = [
  { name: "Home", to: "/", icon: "fa-solid fa-house" },
  { name: "Blog", href: socialLinks.blog, icon: "fa-solid fa-book" },
  { name: "Projects", to: "/projects", icon: "fa-solid fa-code" },
  { name: "Contact", to: "/contact", icon: "fa-solid fa-phone" },
  { name: "GitHub", href: socialLinks.github, icon: "fa-brands fa-github" }
];


const skillsData = {
  All: [],
  Frontend: [
    "React",
    "JavaScript",
    "TypeScript",
    "HTML",
    "CSS",
    "Tailwind",
    "Vue",
  ],
  Backend: [
    "Node.js",
    "Express",
    "Python",
    "Django",
    "Flask",
    "SQL",
    "NoSQL",
  ],
  "Dev Tools": [
    "Git",
    "Docker",
    "Jenkins",
    "VS Code",
    "Postman",
  ],
  Languages: [
    "JavaScript",
    "TypeScript",
    "Python",
    "Java",
    "C#",
    "Go",
  ],
  Other: [
    "REST APIs",
    "GraphQL",
    "Unit Testing",
    "CI/CD",
    "Agile",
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
      "Developed a machine learning model to predict student performance based on historical data, achieving an accuracy of 85%.",
      "Implemented data preprocessing techniques to clean and prepare the dataset, improving model performance by 15%.",
      "Collaborated with a team of data scientists and educators to identify key features influencing student success.",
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
      "Coordinated with stakeholders to ensure compliance with educational standards."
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
    title: "AI-Powered Chat Application",
    description: "A real-time chat application with AI-powered message suggestions, sentiment analysis, and smart reply features. Built with React, Node.js, and integrated with OpenAI API.",
    image: "/projects/chat-app.png",
    technologies: ["React", "Node.js", "Socket.io", "OpenAI", "MongoDB"],
    github: "https://github.com/Thunderer9506/ai-chat-app",
    liveDemo: "https://ai-chat-demo.vercel.app"
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description: "Full-featured e-commerce platform with user authentication, payment processing, inventory management, and admin dashboard. Includes cart functionality and order tracking.",
    image: "/projects/ecommerce.png",
    technologies: ["React", "Django", "PostgreSQL", "Stripe", "Redis"],
    github: "https://github.com/Thunderer9506/ecommerce-platform",
    liveDemo: "https://ecommerce-demo.vercel.app"
  },
  {
    id: 3,
    title: "Task Management System",
    description: "Collaborative task management tool with drag-and-drop functionality, real-time updates, team collaboration features, and advanced filtering options.",
    image: "/projects/task-manager.png",
    technologies: ["Vue.js", "Express", "PostgreSQL", "Docker", "WebSocket"],
    github: "https://github.com/Thunderer9506/task-manager",
    liveDemo: null
  },
  {
    id: 4,
    title: "Weather Forecast Dashboard",
    description: "Interactive weather dashboard with location-based forecasts, historical data visualization, severe weather alerts, and beautiful animated weather icons.",
    image: "/projects/weather-app.png",
    technologies: ["React", "TypeScript", "Weather API", "Chart.js", "Tailwind"],
    github: "https://github.com/Thunderer9506/weather-dashboard",
    liveDemo: "https://weather-demo.vercel.app"
  }
]

export { skillsData, titles, experience, education, socialLinks, navigationLinks, projects };