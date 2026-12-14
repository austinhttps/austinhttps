export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category?: string;
  period?: string;
  tags: string[];
  featured?: boolean;
  demoUrl?: string;
  githubUrl?: string;
  metrics?: string;
  imageUrl?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialUrl?: string;
  badgeIcon?: string;
}

export interface Award {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level?: string; icon?: string }[];
}

export interface BlogPost {
  id: string;
  title: string;
  snippet: string;
  date: string;
  readTime: string;
  tags: string[];
  url?: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    handle: string;
    headline: string;
    location: string;
    bio: string;
    avatarUrl?: string;
    resumeUrl: string;
    contactEmail: string;
    socials: {
      github: string;
      linkedin: string;
      twitter?: string;
      email: string;
    };
  };
  skills: SkillCategory[];
  projects: Project[];
  certifications: Certification[];
  awards: Award[];
  experience: Experience[];
  education: Education[];
  blogPosts: BlogPost[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Austin Mirando",
    handle: "austinhttps",
    headline: "Cybersecurity & AI Student",
    location: "Raleigh, NC",
    bio: [
      "I'm a dual-enrolled Associate in Arts student at Wake Technical Community College (Expected May 2028) and high school student at Buckhorn Preserve Academy (Expected May 2027), planning to pursue a bachelor's degree in cybersecurity. My technical focus spans network security, threat detection, and applied artificial intelligence.",
      "At Wake Tech, I serve as AI Club Secretary and an AI Workstream member for Communication, Awareness and Events, collaborating on technical builds and competitions including CampusCompass AI, Scribblboard, and RoboUI. I am also a recipient of Wake Tech's First Place: AI in the Cloud and Communication & Storytelling Award.",
      "Outside the classroom, I serve as a National Key Volunteer and Regional Vice President of Training for the Order of the Arrow, Scouting America, and have earned Eagle Scout and Vigil Honor recognition. Those roles shaped how I approach engineering: plan operations carefully, communicate clearly, and keep teams aligned.",
      "I'm seeking cybersecurity and software engineering internships, externships, and collaborative projects where I can contribute to resilient systems and learn from experienced practitioners.",
    ].join("\n\n"),
    resumeUrl: "https://linkedin.com/in/austinmirando/",
    contactEmail: "contact@austinmirando.com",
    socials: {
      github: "https://github.com/austinhttps",
      linkedin: "https://linkedin.com/in/austinmirando/",
      email: "mailto:contact@austinmirando.com",
    },
  },
  skills: [
    {
      title: "Cybersecurity & Leadership",
      skills: [
        { name: "Cybersecurity" },
        { name: "Artificial Intelligence" },
        { name: "Network Security" },
        { name: "Threat Analysis" },
        { name: "Privacy-First Systems" },
        { name: "Project Management" },
        { name: "Strategic Planning" },
        { name: "Public Speaking" },
        { name: "Leadership" },
        { name: "Emergency Preparedness" },
      ],
    },
    {
      title: "Languages & Runtimes",
      skills: [
        { name: "Python" },
        { name: "TypeScript" },
        { name: "JavaScript" },
        { name: "Node.js" },
        { name: "SQL" },
        { name: "HTML / CSS" },
        { name: "YAML" },
        { name: "C#" },
      ],
    },
    {
      title: "Cloud, Systems & Tools",
      skills: [
        { name: "Linux" },
        { name: "Git" },
        { name: "AWS" },
        { name: "GCP" },
        { name: "Cloudflare" },
        { name: "DigitalOcean" },
        { name: "Vercel" },
        { name: "Docker" },
        { name: "Ollama" },
        { name: "Gemini" },
        { name: "Antigravity" },
        { name: "Codex" },
        { name: "VS Code" },
        { name: "Asana" },
        { name: "Notion" },
      ],
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        { name: "React" },
        { name: "Next.js" },
        { name: "Tailwind CSS" },
        { name: "Konva / Yjs" },
        { name: "WebSockets" },
        { name: "Wireshark / Nmap" },
      ],
    },
  ],
  projects: [
    {
      id: "project-ndr",
      title: "NDR & Encrypted Botnet Fingerprinting",
      category: "CYBERSECURITY CAPSTONE",
      description:
        "Hybrid build-and-study Network Detection and Response capstone investigating whether automated botnet activity can be detected solely from encrypted network metadata without inspecting decrypted payloads.",
      longDescription:
        "Runs two simultaneous sensors on an isolated cloud host to produce verified ground-truth labels: a Cowrie honeypot decoy layer on TCP/22 capturing attacker credentials and commands, paired with a passive Zeek + HASSH NDR sensor recording encrypted flow metadata (conn.log) and SSH handshake fingerprints (ssh.log).",
      tags: ["Cybersecurity", "Python", "Network Security", "Threat Detection", "Systems"],
      featured: true,
      githubUrl: "https://github.com/austinhttps/ndrcapstone",
      metrics: "Zeek + Cowrie + HASSH",
    },
    {
      id: "project-wazuh",
      title: "Wazuh SOC & SIEM Home Lab",
      category: "CYBERSECURITY LAB",
      description:
        "Reproducible Security Operations Center (SOC) and SIEM home lab built on single-node Wazuh 4.9 and Docker Compose for detection engineering, adversary emulation, and incident response validation.",
      longDescription:
        "Containerized mini-SIEM environment mapped to MITRE ATT&CK v14.1 for testing custom detection rules, simulating adversary techniques, and validating automated active-defense workflows.",
      tags: ["Cybersecurity", "Docker", "SIEM", "Systems"],
      featured: true,
      githubUrl: "https://github.com/austinhttps/Wazuh-SOC-Lab",
      metrics: "Wazuh 4.9 • MITRE ATT&CK",
    },
    {
      id: "project-1",
      title: "CampusCompass AI",
      category: "COLLEGIATE AI",
      period: "Sept 2026 — Nov 2026",
      description:
        "AI academic planning tool built at Wake Technical Community College to turn disparate course syllabi and variable work shift schedules into practical weekly study plans for community college students.",
      longDescription:
        "Ingests disparate course syllabi and variable student work shifts to generate actionable weekly study schedules tailored for community college students balancing classes and employment.",
      tags: ["AI", "Web", "Product Design", "Education Tech", "Wake Tech"],
      featured: true,
      demoUrl: "https://campuscompass-ai.github.io/campuscompass-ai/",
      metrics: "Wake Tech • Sept–Nov 2026",
    },
    {
      id: "project-2",
      title: "Scribblboard — Real-Time Collaborative Canvas",
      category: "PERSONAL PROJECT",
      period: "Sept 2026 — Present",
      description:
        "Collaborative whiteboard web application built with React, Konva, and Yjs CRDT synchronization with local IndexedDB persistence and low-latency drawing.",
      longDescription:
        "Built with React 19, Konva.js canvas rendering, Yjs CRDT conflict-free state resolution, and y-indexeddb local-first persistence with an architecture ready for real-time multiplayer collaboration.",
      tags: ["TypeScript", "React", "Web", "Konva", "Yjs", "WebSockets"],
      featured: true,
      demoUrl: "https://scribblboard.vercel.app",
      githubUrl: "https://github.com/austinhttps/scribblboard",
      metrics: "Sept 2026 — Present",
    },
    {
      id: "project-3",
      title: "RoboUI — Hacktoberfest Hack Day @ NC State",
      category: "HACKATHON",
      period: "Oct 2026",
      description:
        "Hackathon submission built during Hacktoberfest Hack Day Raleigh hosted by Hack_NCState and the Applied AI Club at NC State.",
      longDescription:
        "On-device sketch-to-code web generator built during Hacktoberfest Hack Day Raleigh hosted by Hack_NCState and the Applied AI Club at NC State.",
      tags: ["AI", "Web", "UI/UX", "Hackathon"],
      featured: true,
      demoUrl:
        "https://www.mlh.com/events/hacktoberfest-hack-day-raleigh-x-hack_ncstate-applied-ai-club-at-nc-state/submissions/01a19342-a9d6-7c5a-0037-d4288f555f3a",
      githubUrl: "https://github.com/austinhttps/roboui",
      metrics: "Oct 2026",
    },
    {
      id: "project-4",
      title: "Eagle Innovation Challenge",
      category: "COLLEGIATE",
      period: "Nov 2026 — Present",
      description:
        "Ongoing collegiate innovation and venture challenge project at Wake Technical Community College.",
      tags: ["AI", "Innovation", "Wake Tech"],
      featured: false,
      metrics: "Nov 2026 — Present",
    },
    {
      id: "project-5",
      title: "Eagle Scout Service Project — Bat Conservation Houses",
      category: "LEADERSHIP",
      period: "Jan 2023 — Oct 2023",
      description:
        "Led the design, build, and installation of two predator-proof bat conservation houses for a local park, engineered 12 feet high facing southeast with thermal heat-retaining features, while supervising volunteers and coordinating site permissions with the local Community Service District.",
      longDescription:
        "Engineered two predator-proof bat conservation houses elevated 12 feet high facing southeast with thermal heat-retaining features, while supervising a volunteer crew on material preparation and installation and coordinating site permissions with the local Community Service District.",
      tags: ["Leadership", "Project Management", "Scouting"],
      featured: false,
      demoUrl: "https://eagle.austinmirando.com",
      githubUrl: "https://github.com/austinhttps/gonebatty-eaglescout",
      metrics: "Jan–Oct 2023",
    },
    {
      id: "project-6",
      title: "MiteAI — On-Device Private Intelligence",
      category: "OPEN SOURCE",
      description:
        "Native Windows assistant engineered to execute local language models and an on-device private knowledge base with zero telemetry and complete data isolation.",
      longDescription:
        "Native Windows 11 assistant running local language models and a private on-device knowledge base with zero cloud telemetry and strict data isolation.",
      tags: ["AI", "Systems", "C#", ".NET", "Local LLMs", "Windows", "Privacy AI"],
      featured: true,
      demoUrl: "https://github.com/austinhttps/miteai",
      githubUrl: "https://github.com/austinhttps/miteai",
      metrics: "100% On-Device",
    },
    {
      id: "project-7",
      title: "PixelMirror — Win11<>Android Mirroring System",
      category: "OPEN SOURCE",
      description:
        "A WinUI and APK application designed to connect Pixel phones to Windows computers.",
      tags: ["Systems", "C++", "Kotlin", "Dart", "Python", "Windows", "CMake", "C", "Android"],
      featured: false,
      demoUrl: "https://github.com/austinhttps/pixelmirror",
      githubUrl: "https://github.com/austinhttps/pixelmirror",
      metrics: "Cross-Platform",
    },
    {
      id: "project-8",
      title: "Kitchen Rush — Cooperative Multiplayer Simulator",
      category: "OPEN SOURCE",
      description:
        "Fast-paced cooperative cooking game featuring an asynchronous Python game server communicating with browser-based interactive client sessions.",
      longDescription:
        "Real-time cooperative kitchen simulator featuring an async Python WebSocket game server, interactive browser client sessions, optional bots, and guided demos.",
      tags: ["Python", "Web", "JavaScript", "WebSockets", "Game Design"],
      featured: false,
      demoUrl: "https://kitchenrush.austinmirando.com",
      githubUrl: "https://github.com/austinhttps/kitchenrush",
      metrics: "WebSockets",
    },
    {
      id: "project-9",
      title: "Atmosphere — Lightweight Weather Web Application",
      category: "OPEN SOURCE",
      description:
        "A modern, responsive, mobile-first weather web application powered by the free Open-Meteo API. Built with Vanilla JavaScript (ESModules), Vite, and Vitest.",
      tags: ["Web", "API", "JavaScript", "Open-Meteo", "Vite", "HTML", "CSS", "Responsive"],
      featured: false,
      demoUrl: "http://atmosphere.austinmirando.com/",
      githubUrl: "https://github.com/austinhttps/atmosphere",
      metrics: "Open-Meteo API",
    },
  ],
  certifications: [
    {
      id: "cert-1",
      name: "Cybersecurity Fundamentals",
      issuer: "IBM",
      issueDate: "Completed",
    },
    {
      id: "cert-2",
      name: "AI Literacy",
      issuer: "IBM",
      issueDate: "Completed",
    },
    {
      id: "cert-3",
      name: "Introduction to Cybersecurity",
      issuer: "Cisco",
      issueDate: "Completed",
    },
    {
      id: "cert-4",
      name: "Lifeguard",
      issuer: "American Red Cross",
      issueDate: "Completed",
    },
    {
      id: "cert-5",
      name: "Rescue Scuba Diver",
      issuer: "PADI",
      issueDate: "Completed",
    },
    {
      id: "cert-6",
      name: "CompTIA Security+",
      issuer: "CompTIA",
      issueDate: "In Progress",
    },
    {
      id: "cert-7",
      name: "CompTIA Network+",
      issuer: "CompTIA",
      issueDate: "In Progress",
    },
    {
      id: "cert-8",
      name: "CompTIA Tech+",
      issuer: "CompTIA",
      issueDate: "In Progress",
    },
    {
      id: "cert-9",
      name: "CCST Cybersecurity",
      issuer: "Cisco",
      issueDate: "In Progress",
    },
    {
      id: "cert-10",
      name: "CS50 Cybersecurity",
      issuer: "HarvardX",
      issueDate: "In Progress",
    },
  ],
  awards: [
    {
      id: "award-1",
      name: "First Place: AI in the Cloud",
      issuer: "Wake Technical Community College",
      date: "Nov 2026",
    },
    {
      id: "award-2",
      name: "Communication & Storytelling Award",
      issuer: "Wake Technical Community College",
      date: "Nov 2026",
    },
    {
      id: "award-3",
      name: "Vigil Honor",
      issuer: "Order of the Arrow, Scouting America",
      date: "Oct 2025",
      credentialUrl: "https://oa-scouting.org/about/membership",
    },
    {
      id: "award-4",
      name: "Eagle Scout",
      issuer: "Scouting America",
      date: "Dec 2023",
      credentialUrl: "https://www.credly.com/badges/843da9f2-9957-4c54-9010-62336c5a0cb7",
    },
  ],
  experience: [
    {
      id: "exp-1",
      role: "AI Club Secretary",
      company: "Wake Technical Community College",
      location: "Raleigh, NC (Hybrid)",
      period: "Oct 2026 — Present",
      description: [
        "Record meeting minutes documenting club discussions, decisions, and action items.",
        "Manage member communications, announcements, and onboarding forms to support club operations.",
        "Coordinate and present at AI Club events to engage students in artificial intelligence.",
      ],
      skills: ["Artificial Intelligence", "Event Coordination", "Documentation", "Public Speaking"],
    },
    {
      id: "exp-2",
      role: "AI Workstream for Communication, Awareness and Events Member",
      company: "Wake Technical Community College",
      location: "Raleigh, NC (Hybrid)",
      period: "Nov 2026 — Present",
      description: [
        "Support AI communication, campus awareness initiatives, and event planning across Wake Technical Community College.",
      ],
      skills: ["Artificial Intelligence", "Stakeholder Communication", "Event Planning"],
    },
    {
      id: "exp-3",
      role: "Regional Vice President of Training",
      company: "Order of the Arrow, Scouting America",
      location: "Hybrid",
      period: "Jan 2025 — Present",
      description: [
        "Direct the Order of the Arrow Experience (OAX) interactive exhibition and training seminar for a regional conference of 1,000+ attendees.",
        "Manage a diverse portfolio of exhibitors and subject matter experts delivering transferable leadership workshops.",
        "Lead a dedicated operations team and develop resource toolkits to maintain safety standards and seamless event delivery.",
      ],
      skills: ["Leadership", "Strategic Planning", "Project Management", "Public Speaking"],
    },
    {
      id: "exp-4",
      role: "National Key Volunteer",
      company: "Order of the Arrow, Scouting America",
      location: "Hybrid",
      period: "Jan 2024 — Present",
      description: [
        "Lead the Partner Pillar for the National Communications Committee, directing sub-brand management and strategic outreach.",
        "Manage a cross-functional team of strategists on annual and quarterly marketing plans, resource allocation, and brand guideline reviews.",
        "Support national communications and event media operations for the National Order of the Arrow Conference (NOAC) and Operation Arrow.",
      ],
      skills: ["Strategic Planning", "Brand Strategy", "Stakeholder Communication", "Team Coordination"],
    },
    {
      id: "exp-5",
      role: "Lifeguard Assistant Manager",
      company: "Wendell Swim Club",
      location: "Wendell, NC (On-site)",
      period: "May 2025 — Sept 2026",
      description: [
        "Progressed from Lifeguard (May–Sept 2025) to Lifeguard Assistant Manager (May–Sept 2026), helping lead the lifeguard team in active pool surveillance and accident prevention.",
        "Enforced facility safety rules, provided first aid and member check-in/customer service, and supported party operations.",
        "Maintained water chemistry, pool deck cleanliness, and facility safety standards.",
      ],
      skills: ["Emergency Preparedness", "Team Leadership", "Safety Compliance", "Customer Service"],
    },
    {
      id: "exp-6",
      role: "National Venturing Social Media Lead",
      company: "Scouting America",
      location: "Hybrid",
      period: "Dec 2023 — Dec 2025",
      description: [
        "Collaborated with Scouting America's National Venturing Committee and stakeholders to plan multi-platform social media campaigns.",
        "Published annual content calendars, reviewed engagement analytics, created campaign copy and designs, and managed community responses.",
      ],
      skills: ["Digital Communications", "Content Strategy", "Analytics", "Stakeholder Alignment"],
    },
  ],
  education: [
    {
      id: "edu-1",
      degree: "Associate in Arts (Dual Enrollment)",
      institution: "Wake Technical Community College, Raleigh, NC",
      period: "Expected May 2028",
      details:
        "Relevant Activities: AI Club, Cybersecurity Club, Programming Club, Debate Club, Eagle Innovation Challenge",
    },
    {
      id: "edu-2",
      degree: "High School Diploma",
      institution: "Buckhorn Preserve Academy, Middlesex, NC",
      period: "Expected May 2027",
      details:
        "Completed concurrently alongside Dual Enrollment coursework at Wake Technical Community College.",
    },
  ],
  blogPosts: [
    {
      id: "post-1",
      title: "Building Privacy-First AI on Local Hardware",
      snippet: "Architectural patterns for running on-device inference with zero cloud data leaks, telemetry isolation, and local vector retrieval.",
      date: "Nov 2026",
      readTime: "5 min read",
      tags: ["AI", "Security", "Privacy"],
      url: "#",
    },
    {
      id: "post-2",
      title: "Real-Time Canvas Collaboration with CRDTs & Yjs",
      snippet: "Lessons learned while building ScribblBoard: handling latency compensation, conflict-free state resolution, and local-first persistence.",
      date: "Aug 2026",
      readTime: "7 min read",
      tags: ["WebSockets", "CRDT", "React"],
      url: "#",
    },
    {
      id: "post-3",
      title: "Essential Defensive Tactics for Modern Web Applications",
      snippet: "A practical breakdown of Content Security Policy (CSP), sanitize pipelines, and header hardening in Next.js App Router applications.",
      date: "Apr 2026",
      readTime: "6 min read",
      tags: ["Cybersecurity", "Next.js", "AppSec"],
      url: "#",
    },
  ],
};
