
export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  description: string;
  highlights: string[];
  color: string;
  icon: string;
  certificate?: string;
}

export const achievements: Achievement[] = [
  {
    id: "adobe-hackathon",
    title: "Adobe India Hackathon",
    subtitle: "Nationwide Qualifier",
    category: "Hackathon",
    date: "2025",

    description:
      "Ranked among the top 4,000 teams out of 80,000+ teams participating nationwide.",

    highlights: [
      "Top 4,000 teams",
      "80,000+ competing teams",
      "Nationwide competition",
    ],

    color: "#f87171",
    icon: "trophy",
  },

  {
    id: "hackvision",
    title: "HackVision",
    subtitle: "Hackathon Finalist",
    category: "Hackathon",
    date: "",

    description:
      "Secured a finalist position among the top 30 teams out of more than 400 participating teams.",

    highlights: [
      "Top 30 teams",
      "400+ competing teams",
      "Hackathon finalist",
    ],

    color: "#a78bfa",
    icon: "trophy",
  },

  {
    id: "pixel-pursuit",
    title: "Pixel Pursuit",
    subtitle: "Hackathon Finalist",
    category: "Hackathon",
    date: "",

    description:
      "Secured a finalist position among the top 7 teams out of more than 100 participating teams.",

    highlights: [
      "Top 7 teams",
      "100+ competing teams",
      "Hackathon finalist",
    ],

    color: "#fbbf24",
    icon: "trophy",
  },

  {
    id: "devcomm",
    title: "DevComm NSUT",
    subtitle: "DSA Head",
    category: "Technical Leadership",
    date: "NSUT",

    description:
      "Mentored over 150 juniors in Data Structures and Algorithms through structured sessions focused on algorithmic thinking, complexity analysis and implementation techniques.",

    highlights: [
      "150+ juniors mentored",
      "Structured DSA sessions",
      "Algorithmic thinking",
      "Complexity analysis",
    ],

    color: "#60a5fa",
    icon: "users",
  },

  {
    id: "resonanz",
    title: "Resonanz NSUT",
    subtitle: "Technical Team Member",
    category: "Web Development",
    date: "NSUT",

    description:
      "Contributed to the development of the official annual cultural festival website as a member of the Resonanz technical team.",

    highlights: [
      "Official annual fest website",
      "Web development",
      "Collaborative development",
    ],

    color: "#5eead4",
    icon: "monitor",
  },
];
