export const profile = {
  name: "Abdul Moiz",
  role: "Software Engineer & AI/ML Developer",
  location: "Islamabad, Pakistan",
  email: "moizmemon457@gmail.com",
  phone: "+92 313 3502069",
  github: "https://github.com/AbdulMoiz132",
  linkedin: "https://linkedin.com/in/abdul-moiz-b88a97292",
  resumeUrl: "/Abdul-Moiz-Resume.pdf",
  tagline:
    "I build full-stack web apps, AI-powered tools, and intelligent automation systems.",
  summary:
    "Computer Science undergraduate at NUST with experience in full-stack development, AI-powered applications, data visualization, and automation. Skilled in React, Next.js, Spring Boot, Node.js, MongoDB, and Python, with hands-on experience building scalable web applications, REST APIs, AI agents, and intelligent automation systems. Seeking Software Engineering, AI/ML, or Full-Stack Development internship opportunities.",
};

export const stats = [
  { label: "CGPA at NUST", value: 3.62, suffix: "/4.0" },
  { label: "Projects Shipped", value: 10, suffix: "+" },
  { label: "Certifications", value: 6, suffix: "" },
  { label: "Expected Grad.", value: 2027, suffix: "" },
];

export type SkillCategory = {
  title: string;
  skills: string[];
};

export const stackGroups: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "Java", "C / C++", "SQL"],
  },
  {
    title: "Web & Backend",
    skills: ["React", "Next.js", "Node.js", "Spring Boot", "Express", "REST APIs"],
  },
  {
    title: "AI & Data",
    skills: ["Transformers", "CNNs / RNNs", "Generative AI", "AI Agents", "Tableau", "Power BI"],
  },
  {
    title: "Cloud & Tools",
    skills: ["Docker", "Kubernetes", "MongoDB", "Supabase", "Firebase", "Git & CI/CD"],
  },
];

export type Project = {
  name: string;
  description: string;
  tech: string[];
  github?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Vozora",
    description:
      "AI-powered dialogue generation tool that transforms written content into multi-character conversations with AI-generated multi-voice text-to-speech and animated visual representations.",
    tech: ["Next.js", "TypeScript", "FastAPI", "DeepSeek AI", "TTS"],
    github: "https://github.com/AbdulMoiz132/Vozora",
    featured: true,
  },
  {
    name: "AceTransit",
    description:
      "Door-to-door courier and delivery platform with smart bill calculation, live shipment tracking, auto location detection, and an AI chatbot for booking support.",
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind", "Framer Motion"],
    github: "https://github.com/AbdulMoiz132/AceTransit",
    featured: true,
  },
  {
    name: "AegleCove",
    description:
      "Healthcare management platform for digital health records, symptom analysis, disease lookup, and medicine recommendations, built around core DSA techniques.",
    tech: ["React", "Spring Boot", "Chart.js", "JSON Storage"],
    github: "https://github.com/AbdulMoiz132/AegleCove",
    featured: true,
  },
  {
    name: "AegleKart",
    description:
      "E-pharmacy system with a medicine catalogue, purchasing workflow, and paywall integration backed by a secure, modular MERN backend.",
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  {
    name: "vART — Virtual Art Gallery",
    description:
      "Android app where artists post, browse, and purchase artwork, with authentication, artist profiles, and image feeds powered by Firebase.",
    tech: ["Java", "Android", "Firebase"],
    github: "https://github.com/AbdulMoiz132/vART",
  },
  {
    name: "NLP & ML Suite",
    description:
      "A set of applied NLP projects: topic modeling with LDA/NMF, review sentiment analysis, a BERT-based question answering system, and a fake news classifier.",
    tech: ["Python", "BERT", "TF-IDF", "scikit-learn"],
    github: "https://github.com/AbdulMoiz132?tab=repositories",
  },
];

export const education = {
  school: "National University of Sciences and Technology (NUST)",
  location: "Islamabad, Pakistan",
  degree: "B.Sc. in Computer Science",
  period: "Sep 2023 – Present · Expected Graduation 2027",
  cgpa: "CGPA: 3.62 / 4.0",
  coursework: [
    "Data Structures & Algorithms",
    "OOP",
    "Databases",
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Web Technologies",
    "Data Visualization",
    "Cyber Security",
    "Parallel & Distributed Computing",
    "Software Engineering",
  ],
};

export const certifications = [
  { name: "CS50: Introduction to Computer Science", org: "Harvard University", year: "2023" },
  { name: "Elements of AI (2 ECTS)", org: "University of Helsinki", year: "" },
  { name: "Introduction to Quantum Safe Cryptography", org: "IBM", year: "" },
  { name: "Networking Basics", org: "Cisco Academy", year: "" },
  { name: "Deep Learning", org: "Coursera", year: "" },
  { name: "Fundamentals of Digital Marketing", org: "Google Digital Garage", year: "" },
];

export const leadership = [
  {
    role: "Executive Member",
    org: "NUST Entrepreneur Club (NEC)",
    description: "Contributing to entrepreneurship initiatives and events across campus.",
  },
  {
    role: "Web Development Team Member",
    org: "Google Developer Group (GDG)",
    description: "Collaborating on web development projects and community tech sessions.",
  },
];

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];
