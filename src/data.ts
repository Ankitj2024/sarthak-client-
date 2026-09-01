import { Project, SkillCategory, Education } from './types';

export const PERSONAL_INFO = {
  name: "Sarthak Jha",
  role: "Computer Science & Engineering Student | Software Developer | IoT & Embedded Systems Enthusiast",
  email: "Sarthak.gjha1005@gmail.com",
  phone: "7972656594",
  github: "https://github.com/Valverde-8",
  linkedin: "www.linkedin.com/in/sarthak-jha-91076a/",
  cgpa: "9.58",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C++", description: "Problem solving & programming" },
      { name: "Python", description: "Programming & automation" },
      { name: "C", description: "System level programming" },
      { name: "JavaScript", description: "Interactive web experiences" },
    ]
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Tableau", description: "Data visualization & analytics" },
      { name: "Arduino", description: "Embedded systems & hardware" },
      { name: "ESP32", description: "IoT & connected systems" },
      { name: "MS SQL Server", description: "Data & database management" },
      { name: "Git", description: "Version control" },
      { name: "GitHub", description: "Collaboration & code hosting" },
    ]
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Problem Solving", description: "Analytical approach to challenges" },
      { name: "Team Player", description: "Effective collaboration" },
      { name: "Adaptability", description: "Quick learning of new technologies" },
      { name: "Multitasking", description: "Managing multiple priorities" },
      { name: "Continuous Learning", description: "Always exploring new concepts" },
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "Arduino-Based Rainwater Harvesting System",
    tags: ["Arduino", "Sensors", "Embedded Systems"],
    description: "Designed and developed an automated rainwater harvesting system using Arduino to improve rainwater collection and management.",
    keyFeatures: [
      "Integrated sensors to monitor water levels.",
      "Automated system operations based on real-time conditions.",
      "Combined hardware and software for monitoring and control.",
      "Focused on efficient collection, management, and utilization of rainwater."
    ],
    overview: "An automated solution to harvest and manage rainwater efficiently using microcontroller technology.",
    problem: "Manual rainwater collection is inefficient and lacks real-time monitoring of water levels, leading to wastage or inadequate storage.",
    solution: "An Arduino-driven automated system that utilizes sensors to detect water levels and control the flow and storage without human intervention.",
    technologies: ["Arduino", "Water Level Sensors", "C/C++", "Hardware Integration"],
    learnings: [
      "Interfacing physical sensors with microcontrollers.",
      "Developing logic for real-time automation based on sensor data.",
      "Understanding power and hardware constraints in embedded systems."
    ]
  },
  {
    id: "02",
    title: "ESP32-Based Library Management System",
    tags: ["ESP32", "Embedded Systems", "IoT"],
    description: "Developed a smart library management system using ESP32 to streamline and digitize routine library operations.",
    keyFeatures: [
      "ESP32-based system architecture.",
      "Book-related information processing and management.",
      "More organized record management.",
      "Reduced manual effort.",
      "Improved efficiency of book issuance and returns."
    ],
    overview: "A hardware-assisted solution to streamline book issuance, returns, and inventory tracking.",
    problem: "Traditional library management relies heavily on manual ledgers or disconnected software, making issuance and tracking slow and prone to errors.",
    solution: "A connected ESP32 system that processes and manages library records digitally, reducing manual overhead and organizing data efficiently.",
    technologies: ["ESP32", "IoT Protocols", "Embedded C++", "Data Processing"],
    learnings: [
      "Building connected IoT architectures using ESP32.",
      "Processing and managing state data on an embedded device.",
      "Designing systems that bridge hardware interactions with organized record keeping."
    ]
  },
  {
    id: "03",
    title: "Construction & Real-Estate Website",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    description: "Designed and developed a responsive website for a construction and real-estate business to showcase projects, services, and company information.",
    keyFeatures: [
      "Responsive layouts",
      "Desktop and mobile compatibility",
      "Structured and user-friendly pages",
      "Interactive JavaScript components",
      "Clean navigation",
      "Professional user interface"
    ],
    overview: "A professional digital presence for a real-estate business, highlighting their portfolio and services.",
    problem: "The client needed a modern, mobile-friendly platform to showcase their properties and services to potential clients.",
    solution: "A fully responsive, interactive website built with foundational web technologies, focusing on clean UI and seamless navigation across all devices.",
    technologies: ["HTML5", "CSS3", "JavaScript", "UI/UX Design"],
    learnings: [
      "Implementing responsive design principles for various screen sizes.",
      "Creating interactive UI components with vanilla JavaScript.",
      "Structuring content for optimal user experience and professional presentation."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    id: "1",
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    degree: "Bachelor of Technology, Computer Science and Engineering",
    period: "Aug 2026 – Present",
    score: "CGPA: 9.58"
  },
  {
    id: "2",
    institution: "KV No.3 9BRD",
    location: "Pune, Maharashtra",
    degree: "Intermediate, PCM",
    period: "Mar 2023 – May 2024",
    score: "86%"
  },
  {
    id: "3",
    institution: "KV No.3 9BRD",
    location: "Pune, Maharashtra",
    degree: "Matriculation",
    period: "Mar 2021 – May 2022",
    score: "92%"
  }
];

export const CERTIFICATIONS: import('./types').Certification[] = [
  {
    title: "Big Data",
    issuer: "Infosys Springboard",
    date: "Mar 2026",
    link: "https://drive.google.com/file/d/1bw7JI062vHS2HYC1eUmPgeQLsaarWHYI/view?usp=sharing" // Replace this '#' with your actual Google Drive link
  },
  {
    title: "Data Science",
    issuer: "Infosys Springboard",
    date: "Mar 2026",
    link: "https://drive.google.com/file/d/1Wl4IN-KhdnAZfKIpPz9Wa_Sp2uySOmsv/view?usp=sharing" // Replace this '#' with your actual Google Drive link
  },
  {
    title: "C",
    issuer: "Lovely Professional University & iamneo",
    date: "May 2026",
    link: "https://drive.google.com/file/d/1vQaUkgtnbK5GWSSEvvnsHRs-NTTAbz70/view?usp=sharing" // Replace this '#' with your actual Google Drive link
  }
];
