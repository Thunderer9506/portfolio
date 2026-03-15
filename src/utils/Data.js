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

export { skillsData, titles };