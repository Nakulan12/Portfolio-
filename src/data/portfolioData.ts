export interface ProjectDetail {
  problem: string;
  idea: string;
  approach: string;
  architectureNodes: string[];
  implementation: string;
  contribution: string;
  challenges?: string;
  outcome: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  oneLiner: string;
  engineeringContext: string;
  techStack: string[];
  category: 'ALL' | 'SOFTWARE' | 'BACKEND' | 'IOT';
  flagship?: boolean;
  githubUrl?: string;
  liveUrl?: string;
  detail: ProjectDetail;
}

export interface ProfessionalExperience {
  number: string;
  role: string;
  company: string;
  employmentType: string;
  duration: string;
  locationType: string;
  description?: string;
}

export interface LeadershipExperience {
  organization: string;
  role: string;
  tag: string;
  description: string;
}

export interface Achievement {
  metric: string;
  title: string;
  description: string;
}

export interface Discipline {
  name: string;
  summary: string;
}

export interface CurrentlyBuildingItem {
  id: string;
  title: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  personalInfo: {
    name: "NAKULAN R.",
    role: "SOFTWARE ENGINEER",
    specializations: ["BACKEND", "CLOUD", "SYSTEMS", "AI"],
    headline: "I BUILD SYSTEMS TO UNDERSTAND HOW THEY WORK.",
    subtagline: "The gallery isn't finished. Neither am I.",
    bioStatements: [
      "I started programming out of curiosity — I wanted to understand how the applications and systems I used actually worked.",
      "Building projects and seeing an idea turn into something real made me want to go deeper into software engineering.",
      "Today, I'm especially curious about backend architecture, cloud-native systems, scalability, distributed systems, and AI-powered applications."
    ],
    futureStatement: "Currently building deeper expertise in backend and cloud engineering, strengthening my DSA and system design foundations, and turning ideas into real-world software systems.",
    goalStatement: "My goal is to grow from someone who can build applications into an engineer who can design and scale reliable software systems.",
    status: "OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES",
    location: "Coimbatore, India",
    phone: "+91 98428 87813",
    institution: "Sri Krishna Arts and Science College (SKASC)",
    degree: "M.Sc Software Systems (5-Year Integrated Program)",
    cgpa: "8.0",
    expectedGraduation: "March 2029",
    duration: "June 2024 - March 2029",
    tagline: "STILL LEARNING. STILL BUILDING.",
    socials: {
      github: "https://github.com/Nakulan12",
      githubHandle: "github.com/Nakulan12",
      linkedin: "https://linkedin.com/in/nakulan-r",
      linkedinHandle: "linkedin.com/in/nakulan-r",
      email: "mailto:nakulanr307@gmail.com",
      emailAddress: "nakulanr307@gmail.com",
      resumeUrl: "/Nakulan_R_Resume.pdf",
      resumeAltUrl: "/Nakul's%20Resume.pdf",
    }
  },

  whatIBuild: [
    {
      title: "BACKEND SYSTEMS",
      description: "APIs, microservices, authentication protocols, business logic, and data-driven applications."
    },
    {
      title: "CLOUD APPLICATIONS",
      description: "Cloud-native applications, serverless functions, containerized deployments, and infrastructure."
    },
    {
      title: "AI-POWERED SOFTWARE",
      description: "Machine learning pipelines, predictive model endpoints, MLOps workflows, and practical AI applications."
    }
  ],

  projects: [
    {
      id: "smarttrack",
      number: "01",
      title: "SMARTTRACK",
      subtitle: "IoT Railway Crack Detection & Monitoring System",
      oneLiner: "Detecting railway track abnormalities through connected sensing, real-time data flow, backend processing and map-based monitoring.",
      engineeringContext: "IoT · Backend · Real-time Systems",
      techStack: ["ESP32", "MQTT", "Node.js", "MongoDB", "React", "Tailwind CSS", "Leaflet"],
      category: "IOT",
      flagship: true,
      githubUrl: "https://github.com/Nakulan12",
      detail: {
        problem: "Manual railway track inspections are slow, labor-intensive, and prone to oversight, risking catastrophic derailments.",
        idea: "An IoT-based continuous sensing system that streams vibration and alignment telemetry to a central monitoring pipeline.",
        approach: "Deployed edge sensor nodes along tracks to collect continuous vibration and alignment telemetry, streamed over lightweight MQTT to a central ingestion backend.",
        architectureNodes: ["Edge Sensor Nodes (ESP32)", "MQTT Broker", "Express/Node.js Pipeline", "Geo-spatial Store (MongoDB)", "Leaflet Command Center"],
        implementation: "Built edge firmware telemetry handlers, MQTT subscriber microservice, REST API endpoints for telemetry querying, and interactive Leaflet map interface.",
        contribution: "Designed the end-to-end hardware-to-cloud data ingestion pipeline and real-time alert dispatching service.",
        challenges: "Ensuring reliable low-latency MQTT data ingestion during high-frequency sensor telemetry bursts.",
        outcome: "Functional hardware prototype demonstrating real-time crack anomaly detection with geographic mapping, selected under Sustainable Cities category at Hackathon 2025."
      }
    },
    {
      id: "udcf",
      number: "02",
      title: "UNIVERSAL DATA CONSENT FIREWALL",
      subtitle: "Privacy-focused user data access & consent engine",
      oneLiner: "A system built around user-controlled data access, explicit permission policies, and real-time consent auditing.",
      engineeringContext: "Backend · Privacy & Security · Proxy API",
      techStack: ["TypeScript", "Node.js", "Express", "React", "Cryptography", "REST API"],
      category: "BACKEND",
      flagship: false,
      githubUrl: "https://github.com/Nakulan12",
      detail: {
        problem: "Applications frequently harvest user data without providing granular, dynamic control over authorization boundaries.",
        idea: "Interposing an authorization firewall proxy that evaluates access requests against user-configured dynamic rules.",
        approach: "Built a permission evaluation engine that intercepts incoming API requests and verifies cryptographically signed consent tokens.",
        architectureNodes: ["Client Request", "Consent Enforcement Proxy", "Policy Verification Engine", "Masked / Authorized Upstream Stream"],
        implementation: "Developed Express.js middleware proxy, policy evaluation engine, and policy management dashboard using TypeScript and Node.js.",
        contribution: "Engineered rule evaluation engine and granular permission token validation system.",
        outcome: "Architected a functional prototype demonstrating real-time request intercept and user-policy enforcement."
      }
    },
    {
      id: "icd-mapping",
      number: "03",
      title: "ICD MAPPING SYSTEM",
      subtitle: "Structured Healthcare Diagnosis Mapping Engine",
      oneLiner: "A system for organizing, processing, and mapping complex healthcare diagnosis text to standardized ICD codes.",
      engineeringContext: "Backend · Search & Indexing · Data Processing",
      techStack: ["TypeScript", "Backend Systems", "SQL", "PostgreSQL", "Flask", "React"],
      category: "BACKEND",
      flagship: false,
      githubUrl: "https://github.com/Nakulan12",
      detail: {
        problem: "Unstructured clinical notes require intensive manual translation into standardized International Classification of Diseases (ICD) codes.",
        idea: "Automated parsing and concept matching pipeline to convert diagnostic text into canonical healthcare codes.",
        approach: "Utilizes structured text parsing and string matching algorithms to index diagnostic entries into hierarchical ICD code structures with optimized SQL retrieval.",
        architectureNodes: ["Clinical Entry Data Ingestion", "Preprocessing & Tokenization", "Concept Matcher", "Standardized ICD Output"],
        implementation: "Implemented database indexing schema, REST endpoints, search querying, and frontend lookup interface.",
        contribution: "Built database indexing schema and algorithmic candidate matcher for rapid code lookup.",
        outcome: "Demonstrated efficient mapping of complex clinical terminology into canonical healthcare codes."
      }
    }
  ] as Project[],

  disciplines: [
    {
      name: "C++ / DSA",
      summary: "Problem solving, data structures, and algorithmic complexity fundamentals."
    },
    {
      name: "Backend Engineering",
      summary: "REST APIs, microservices architecture, authentication protocols, and core business logic."
    },
    {
      name: "C# / ASP.NET Core",
      summary: "Production-oriented, strongly-typed backend applications and web services."
    },
    {
      name: "Python / AI Engineering",
      summary: "AI-powered application integration, workflow automation, and data processing pipelines."
    },
    {
      name: "SQL / Databases",
      summary: "Relational data modeling, query optimization, indexing, and transactional persistence."
    },
    {
      name: "Cloud (Azure · AWS)",
      summary: "Cloud infrastructure, serverless functions, object storage, and cloud deployment patterns."
    },
    {
      name: "Containers (Docker · Kubernetes)",
      summary: "Containerization, reproducible deployment environments, and cluster orchestration."
    },
    {
      name: "System Design",
      summary: "Reliable, scalable, fault-tolerant, and distributed system architectures."
    }
  ] as Discipline[],

  professionalExperience: [
    {
      number: "01",
      role: "Technical Specialist",
      company: "kural.offl",
      employmentType: "Full-time",
      duration: "October 2025 – Present · 11 mos",
      locationType: "Hybrid",
      description: "Provided technical support and troubleshooting for software systems and operational workflows. Assisted in process optimization and resolution of technical issues to improve system reliability."
    },
    {
      number: "02",
      role: "Developer",
      company: "PiXel CognitiX",
      employmentType: "Full-time",
      duration: "September 2025 – October 2025 · 2 mos",
      locationType: "Hybrid",
      description: "Contributed to application development, testing, and debugging to enhance software functionality. Collaborated with development teams to implement features and improve system performance."
    },
    {
      number: "03",
      role: "Frontend Developer",
      company: "CloudsBySunil",
      employmentType: "Internship",
      duration: "June 2025 – September 2025 · 4 mos",
      locationType: "Remote",
      description: "Developed responsive user interfaces using React.js and Tailwind CSS for web applications. Integrated frontend components with APIs and improved user experience across devices."
    }
  ] as ProfessionalExperience[],

  leadership: [
    {
      organization: "AWS Student Builders Group",
      role: "Core Team Member",
      tag: "LEADERSHIP",
      description: "Leading peer cloud workshops, building cloud-native projects, and organizing technical tracks."
    },
    {
      organization: "DEVOPS HEAD",
      role: "Leadership Role",
      tag: "DEVOPS",
      description: "Leading DevOps activities, coordinating infrastructure and deployment workflows, and contributing to automation and technical operations."
    }
  ] as LeadershipExperience[],

  achievements: [
    {
      metric: "2nd Prize",
      title: "HackVision 2025 — Innovation Award",
      description: "Secured 2nd Prize for rapid software prototype engineering and solution development."
    },
    {
      metric: "Top 5",
      title: "TechExpo 2025 — Finalist Position",
      description: "Achieved Top 5 Finalist rank among competing engineering projects."
    },
    {
      metric: "5+",
      title: "National Level Hackathons Finalist",
      description: "Selected as National Level Finalist in 5+ competitive engineering hackathons."
    },
    {
      metric: "Paper",
      title: "Technical Paper Presentation — Eclipse Net",
      description: "Presented Eclipse Net project concepts and technical insights in paper presentation event."
    }
  ] as Achievement[],

  currentlyBuilding: [
    {
      id: "01",
      title: "Backend Engineering",
      description: "Building stronger API, service and architecture fundamentals."
    },
    {
      id: "02",
      title: "Cloud Engineering",
      description: "Deepening Azure and AWS knowledge."
    },
    {
      id: "03",
      title: "Data Structures & Algorithms",
      description: "Strengthening algorithmic problem solving."
    },
    {
      id: "04",
      title: "System Design",
      description: "Learning reliable and scalable system architecture."
    },
    {
      id: "05",
      title: "AI Engineering",
      description: "Building practical AI-powered applications."
    }
  ] as CurrentlyBuildingItem[],

  engineeringJourney: [
    "CURIOSITY",
    "PROGRAMMING",
    "BUILDING",
    "BACKEND",
    "CLOUD",
    "AI",
    "SYSTEMS"
  ],

  education: {
    institution: "Sri Krishna Arts and Science College (SKASC)",
    degree: "M.Sc Software Systems (5-Year Integrated Program)",
    cgpa: "8.0",
    duration: "June 2024 - March 2029",
    expectedGraduation: "March 2029",
    status: "CGPA: 8.0",
    location: "Coimbatore, Tamil Nadu, India"
  }
};
