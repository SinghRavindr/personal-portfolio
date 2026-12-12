
export interface Skill {
  name: string;
  icon?: string;
  color?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accent: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "The foundation of everything I build.",
    accent: "#a78bfa",
    skills: [
      { name: "C++", icon: "cplusplus", color: "#659AD2" },
      { name: "Python", icon: "python", color: "#FFD343" },
      { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
      { name: "SQL", color: "#60A5FA" },
    ],
  },

  {
    id: "frontend",
    title: "Frontend Development",
    description: "Building responsive and interactive interfaces.",
    accent: "#60a5fa",
    skills: [
      { name: "HTML5", icon: "html5", color: "#E34F26" },
      { name: "CSS3", icon: "css3", color: "#1572B6" },
      { name: "React.js", icon: "react", color: "#61DAFB" },
      { name: "Next.js", icon: "nextdotjs", color: "#FFFFFF" },
      { name: "Tailwind CSS", icon: "tailwindcss", color: "#38BDF8" },
    ],
  },

  {
    id: "backend",
    title: "Backend & Database",
    description: "Application logic and persistent data.",
    accent: "#4ade80",
    skills: [
      { name: "Node.js", icon: "nodedotjs", color: "#83CD29" },
      { name: "Express.js", icon: "express", color: "#FFFFFF" },
      { name: "MongoDB", icon: "mongodb", color: "#47A248" },
      { name: "Firebase", icon: "firebase", color: "#FFCA28" },
    ],
  },

  {
    id: "ai",
    title: "AI & API Integration",
    description: "Connecting applications with intelligent systems.",
    accent: "#f472b6",
    skills: [
      { name: "Groq API", color: "#F97316" },
      { name: "REST APIs", color: "#34D399" },
      { name: "Prompt Engineering", color: "#F472B6" },
      { name: "JSON", icon: "json", color: "#D4D4D8" },
      { name: "Async Programming", color: "#A78BFA" },
    ],
  },

  {
    id: "data",
    title: "Data Science & Analytics",
    description: "Turning raw data into meaningful insights.",
    accent: "#22d3ee",
    skills: [
      { name: "Pandas", icon: "pandas", color: "#A78BFA" },
      { name: "NumPy", icon: "numpy", color: "#4DABCF" },
      { name: "Data Cleaning", color: "#34D399" },
      { name: "EDA", color: "#22D3EE" },
      { name: "Statistical Analysis", color: "#60A5FA" },
      { name: "Data Visualization", color: "#FBBF24" },
      { name: "Time-Series Forecasting", color: "#A78BFA" },
      { name: "Machine Learning", color: "#F472B6" },
    ],
  },

  {
    id: "tools",
    title: "Developer Tools",
    description: "Tools behind an efficient development workflow.",
    accent: "#fbbf24",
    skills: [
      { name: "Git", icon: "git", color: "#F05032" },
      { name: "GitHub", icon: "github", color: "#FFFFFF" },
      { name: "npm", icon: "npm", color: "#CB3837" },
      { name: "VS Code", icon: "visualstudiocode", color: "#007ACC" },
    ],
  },

  {
    id: "fundamentals",
    title: "Core Computer Science",
    description: "The principles behind reliable software systems.",
    accent: "#a78bfa",
    skills: [
      { name: "Data Structures & Algorithms", color: "#A78BFA" },
      { name: "Object-Oriented Programming", color: "#60A5FA" },
      { name: "DBMS", color: "#34D399" },
      { name: "Operating Systems", color: "#FBBF24" },
      { name: "Computer Networks", color: "#22D3EE" },
      { name: "Software Engineering", color: "#F472B6" },
    ],
  },
];
