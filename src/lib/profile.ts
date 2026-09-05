import resumeAsset from "@/assets/resume.pdf.asset.json";
import portraitAsset from "@/assets/portrait.jpg.asset.json";

export const resumeUrl = resumeAsset.url;
export const portraitUrl = portraitAsset.url;

export const profile = {
  name: "MADAKAM HARISH",
  role: "AI Engineer & Software Engineer",
  location: "Dharmavaram, Sri Sathya Sai District, Andhra Pradesh",
  email: "harishmadakam101@gmail.com",
  phone: "+91 7671000584",
  linkedin: "https://linkedin.com/in/harish-m-805830379",
  github: "https://github.com/HARISH-gif-web",
  leetcode: "https://leetcode.com/u/HARISHMADAKAM101",
  objective:
    "Aspiring AI Engineer and Software Engineer with strong foundations in Python, Java, SQL, Data Structures & Algorithms, and Full Stack Development. Passionate about building AI-powered applications that solve real-world problems. Seeking Software Engineering or AI internship opportunities to contribute technical skills while gaining industry experience.",
};

export const education = [
  {
    degree: "B.Tech in Computer Science & Engineering (AI)",
    period: "2025–2028 (Pursuing)",
    school: "Sri Venkateswara College of Engineering and Technology, Chittoor",
    detail: null as string | null,
    current: true,
  },
  {
    degree: "Diploma in Computer Engineering",
    period: "2022–2025",
    school: "Vemu Institute of Technology, Pakala",
    detail: "Percentage: 83.82%",
    current: false,
  },
];

export const skillGroups = [
  { title: "Programming", items: ["Python", "Java"] },
  { title: "Web", items: ["HTML", "CSS", "JavaScript"] },
  { title: "Database", items: ["SQL", "MySQL"] },
  { title: "Concepts", items: ["Data Structures & Algorithms", "OOP", "Problem Solving"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code"] },
  { title: "Interests", items: ["AI", "Software Engineering", "Full Stack Development"] },
];

export const projects = [
  {
    name: "Praja Mitra",
    subtitle: "AI-Powered Public Grievance Platform",
    description:
      "AI-powered grievance management platform for complaint registration and tracking.",
    features: [
      "AI-powered grievance management",
      "Complaint registration and tracking",
      "Responsive UI with categorization",
      "Transparency features",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "MongoDB"],
  },
  {
    name: "Smart Travel Planner",
    subtitle: "Intelligent Trip Planning System",
    description: "Travel recommendation platform generating optimized travel plans.",
    features: [
      "Intelligent travel recommendations",
      "Optimized travel planning",
      "Responsive UI",
      "Intuitive user experience",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "JavaScript", "Python", "FastAPI", "MongoDB"],
  },
];

export const hackathons = [
  {
    name: "GDG Hackathon",
    format: "8-Hour Hackathon",
    date: "March 1, 2026",
    detail: "Collaborated on innovative software solutions under strict time constraints.",
  },
  {
    name: "Auristra Hackathon",
    format: "48-Hour Hackathon",
    date: "March 25–26, 2026",
    detail: "Built practical software solutions during a two-day hackathon sprint.",
  },
  {
    name: "Innovahack Hackathon",
    format: "24-Hour Hackathon",
    date: "July 25–26, 2026",
    detail:
      "Collaborated with a team to develop an innovative technology solution within a competitive hackathon environment.",
  },
  {
    name: "HackITxMRDU",
    format: "24-Hour Hackathon",
    date: "August 22–23, 2026",
    detail: "Developed and presented a software solution during an intensive 24-hour hackathon.",
  },
];

export const achievements = [
  "Participated in multiple hackathons and developed AI-powered software solutions for real-world problems.",
  "Presented technical papers at SVCET and Vemu Institute of Technology, demonstrating strong technical and problem-solving skills.",
];

export const certifications = [
  { title: "HackerRank Programming & Problem Solving", date: "March 10, 2026" },
  { title: "Technical Paper Presentation – SVCET", date: "March 7, 2026" },
  { title: "Technical Paper Presentation – Vemu Institute of Technology", date: "March 5, 2026" },
];

export const softSkills = [
  "Problem Solving",
  "Communication",
  "Teamwork",
  "Adaptability",
  "Quick Learner",
];
