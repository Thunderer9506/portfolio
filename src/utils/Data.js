const titles = ["Backend Developer", "Full Stack Developer", "Python Developer","Automation"]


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
    logo: "/experience/online_proctor_logo.png",
    description: [
      "Developed a machine learning model to predict student performance based on historical data, achieving an accuracy of 85%.",
      "Implemented data preprocessing techniques to clean and prepare the dataset, improving model performance by 15%.",
      "Collaborated with a team of data scientists and educators to identify key features influencing student success.",
    ],
  }
}

const education = [
  {
    institution: "IILM University",
    degree: "B.Tech in CSE Specialization in AI/ML",
    duration: "2024-2028",
    logo: "/education/iilm.jpg",
  },
  {
    institution: "Ralli International School",
    degree: "12th Grade",
    duration: "2022-2024",
    logo: "/education/ralli.png",
  },
]

export { skillsData, titles, experience, education };