
export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  github: string;
  liveUrl?: string;
  color: string;
  accent: string;
  technologies: string[];
  features: {
    title: string;
    description: string;
  }[];
  architecture: {
    title: string;
    description: string;
  }[];
  challenges: {
    title: string;
    description: string;
  }[];
  learnings: string[];
}

export const projects: Project[] = [
  {
    id: "ai-leetcode-debugger",
    number: "01",
    title: "AI LeetCode Debugger",
    subtitle: "Intelligence inside your coding workflow.",

    description:
      "A context-aware AI-powered Chrome extension that provides debugging assistance, hints and optimization suggestions directly inside LeetCode.",

    overview:
      "AI LeetCode Debugger integrates intelligent coding assistance into the LeetCode environment. It extracts problem context and user code, allowing developers to receive relevant assistance without repeatedly switching between applications.",

    problem:
      "Switching between LeetCode and external AI tools interrupts concentration and requires repeatedly copying problem statements and code.",

    solution:
      "A browser extension that automatically collects relevant coding context and provides AI-powered assistance through an integrated interface.",

    github:
      "https://github.com/SinghRavindr/AI-LeetCode-Debugger-V2",

    color: "#a78bfa",
    accent: "167, 139, 250",

    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Chrome APIs",
      "Groq API",
      "CSS",
    ],

    features: [
      {
        title: "Automatic Context Extraction",
        description:
          "Collects relevant problem information and written code directly from LeetCode.",
      },
      {
        title: "AI-Powered Debugging",
        description:
          "Provides contextual suggestions to identify logical errors and improve solutions.",
      },
      {
        title: "Intelligent Hints",
        description:
          "Guides problem solving without unnecessarily revealing complete solutions.",
      },
      {
        title: "Code Optimization",
        description:
          "Suggests more efficient approaches and improvements to algorithmic complexity.",
      },
      {
        title: "Integrated Chat Interface",
        description:
          "Provides a dedicated assistant interface within the coding environment.",
      },
      {
        title: "API Key Management",
        description:
          "Supports locally managed API credentials for AI integration.",
      },
    ],

    architecture: [
      {
        title: "LeetCode Page",
        description: "Problem statement and user code",
      },
      {
        title: "Content Script",
        description: "Context and DOM extraction",
      },
      {
        title: "Background Worker",
        description: "Extension messaging and requests",
      },
      {
        title: "Groq AI API",
        description: "Context-aware response generation",
      },
      {
        title: "React Interface",
        description: "Assistant response presentation",
      },
    ],

    challenges: [
      {
        title: "Browser Context Extraction",
        description:
          "Retrieving relevant information from a dynamic coding interface.",
      },
      {
        title: "Extension Communication",
        description:
          "Coordinating communication between content scripts, background workers and the interface.",
      },
      {
        title: "AI Response Handling",
        description:
          "Managing asynchronous requests, loading states and API errors.",
      },
    ],

    learnings: [
      "Chrome extension architecture",
      "DOM manipulation and extraction",
      "External AI API integration",
      "Asynchronous programming",
      "Component-based interface design",
    ],
  },

  {
    id: "weatheriq",
    number: "02",
    title: "WeatherIQ",
    subtitle: "Beyond the weather forecast.",

    description:
      "A weather intelligence application combining weather forecasting, air quality monitoring, historical analytics and predictive machine learning.",

    overview:
      "WeatherIQ combines real-time environmental information with analytical capabilities. It brings weather observations, forecasts, air quality and historical climate patterns into a unified application.",

    problem:
      "Weather information is often presented as isolated current conditions without meaningful historical analysis or predictive insights.",

    solution:
      "A modular Python application integrating weather APIs, data processing, visualization and analytical tools.",

    github:
      "https://github.com/SinghRavindr/WeatherIQ",

    color: "#5eead4",
    accent: "94, 234, 212",

    technologies: [
      "Python",
      "Streamlit",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Open-Meteo API",
    ],

    features: [
      {
        title: "Current Weather",
        description:
          "Retrieves temperature, humidity, wind speed and other atmospheric conditions.",
      },
      {
        title: "Air Quality Monitoring",
        description:
          "Displays AQI and relevant atmospheric pollutant measurements.",
      },
      {
        title: "Weather Forecasting",
        description:
          "Provides hourly and daily weather forecasts.",
      },
      {
        title: "Historical Analytics",
        description:
          "Explores historical weather observations and long-term patterns.",
      },
      {
        title: "Machine Learning",
        description:
          "Explores predictive temperature modelling using historical information.",
      },
      {
        title: "Data Visualization",
        description:
          "Presents environmental and analytical information through charts.",
      },
    ],

    architecture: [
      {
        title: "Location Input",
        description: "City search and geocoding",
      },
      {
        title: "Open-Meteo APIs",
        description: "Weather, forecasts and AQI",
      },
      {
        title: "Data Processing",
        description: "Cleaning and transformation",
      },
      {
        title: "Analytics Engine",
        description: "Statistics and prediction",
      },
      {
        title: "Dashboard",
        description: "Interactive data presentation",
      },
    ],

    challenges: [
      {
        title: "API Integration",
        description:
          "Combining data from different endpoints into consistent application structures.",
      },
      {
        title: "Data Quality",
        description:
          "Handling missing values, inconsistent observations and historical records.",
      },
      {
        title: "Modular Design",
        description:
          "Separating retrieval, processing, analytics and presentation.",
      },
    ],

    learnings: [
      "REST API integration",
      "Python application architecture",
      "Data cleaning and exploration",
      "Time-series analysis",
      "Analytical visualization",
    ],
  },

  {
    id: "lecturegoal",
    number: "03",
    title: "LectureGoal",
    subtitle: "Learn smarter, not just longer.",

    description:
      "An AI-powered educational workspace designed to transform lecture content into structured notes, flashcards and interactive assessments.",

    overview:
      "LectureGoal explores how artificial intelligence can turn educational content into organized study resources and active-recall materials.",

    problem:
      "Long educational videos can require considerable time to revise, summarize and convert into useful practice material.",

    solution:
      "An AI-assisted learning workspace that organizes lecture content into accessible and interactive study materials.",

    github:
      "https://github.com/SinghRavindr/AI-powered-Lectura",

    color: "#f0abfc",
    accent: "240, 171, 252",

    technologies: [
      "JavaScript",
      "Web Development",
      "AI Integration",
      "REST APIs",
      "Prompt Engineering",
    ],

    features: [
      {
        title: "Lecture Processing",
        description:
          "Uses educational lecture content as the basis for study resources.",
      },
      {
        title: "Structured Notes",
        description:
          "Organizes important concepts into readable summaries.",
      },
      {
        title: "Flashcards",
        description:
          "Supports active recall through question-and-answer study material.",
      },
      {
        title: "Practice Assessments",
        description:
          "Provides questions for testing understanding of lecture concepts.",
      },
      {
        title: "AI-Assisted Learning",
        description:
          "Uses generative AI to support educational content transformation.",
      },
      {
        title: "Learning Workspace",
        description:
          "Brings complementary study resources into a common interface.",
      },
    ],

    architecture: [
      {
        title: "Lecture Input",
        description: "Educational content",
      },
      {
        title: "Content Processing",
        description: "Preparation of learning context",
      },
      {
        title: "AI Integration",
        description: "Study resource generation",
      },
      {
        title: "Learning Resources",
        description: "Notes, cards and questions",
      },
      {
        title: "User Interface",
        description: "Interactive study experience",
      },
    ],

    challenges: [
      {
        title: "Content Organization",
        description:
          "Structuring educational information without losing important concepts.",
      },
      {
        title: "AI Output Formatting",
        description:
          "Converting generated responses into usable study materials.",
      },
      {
        title: "Learning Experience",
        description:
          "Creating a clear interface for navigating different study modes.",
      },
    ],

    learnings: [
      "AI-assisted content generation",
      "Prompt engineering",
      "Educational interface design",
      "Structured data presentation",
      "Interactive learning experiences",
    ],
  },

  {
    id: "calcify",
    number: "04",
    title: "Calcify",
    subtitle: "Make abstract concepts visible.",

    description:
      "An interactive mathematics and algorithm visualization platform built to make complex computational concepts easier to explore and understand.",

    overview:
      "Calcify provides an interactive environment for exploring mathematical and algorithmic concepts through computational tools and visual demonstrations.",

    problem:
      "Mathematical and algorithmic concepts can be difficult to understand when presented only through static formulas or text.",

    solution:
      "An interactive web application that combines computation with visual representations and user-driven exploration.",

    github:
      "https://github.com/SinghRavindr/calcify-new",

    color: "#86efac",
    accent: "134, 239, 172",

    technologies: [
      "Next.js",
      "React",
      "JavaScript",
      "Firebase",
      "Web Development",
    ],

    features: [
      {
        title: "Interactive Computation",
        description:
          "Allows users to explore mathematical concepts through interactive tools.",
      },
      {
        title: "Algorithm Visualization",
        description:
          "Represents computational processes visually.",
      },
      {
        title: "Mathematical Exploration",
        description:
          "Provides an environment for experimenting with mathematical ideas.",
      },
      {
        title: "Dynamic Interfaces",
        description:
          "Updates visual representations in response to user interaction.",
      },
      {
        title: "Firebase Integration",
        description:
          "Integrates Firebase services within the application.",
      },
      {
        title: "Responsive Design",
        description:
          "Supports exploration across different screen sizes.",
      },
    ],

    architecture: [
      {
        title: "User Input",
        description: "Parameters and operations",
      },
      {
        title: "Application Logic",
        description: "Input processing",
      },
      {
        title: "Computation",
        description: "Mathematical operations",
      },
      {
        title: "Visualization",
        description: "Dynamic representation",
      },
      {
        title: "Next.js Interface",
        description: "Interactive presentation",
      },
    ],

    challenges: [
      {
        title: "Visual Representation",
        description:
          "Making mathematical and algorithmic operations understandable through visuals.",
      },
      {
        title: "Interactive State",
        description:
          "Coordinating user input, computation and changing interface states.",
      },
      {
        title: "Application Integration",
        description:
          "Combining reusable interface components with application services.",
      },
    ],

    learnings: [
      "Next.js application development",
      "React component architecture",
      "Interactive data visualization",
      "Firebase integration",
      "Mathematical and algorithmic modelling",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.id === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex(
    (project) => project.id === slug
  );

  return projects[(index + 1) % projects.length];
}
