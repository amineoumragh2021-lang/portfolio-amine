// All editable portfolio content. Leave unavailable URLs empty.
export const portfolio = {
  name: "Amine Oumragh",
  initials: "AO",
  role: "Développeur Full-Stack freelance",
  intro:
    "Je crée des sites web, boutiques en ligne et applications de gestion adaptés aux besoins de votre activité.",
  location: "Témara, Morocco",
  email: "amineoumragh2021@gmail.com",
  github: "https://github.com/amineoumragh2021-lang",
  linkedin: "https://www.linkedin.com/in/amine-oumragh-535161291/",
  whatsapp: "https://wa.me/212652485627",
  cvUrl: "",
  profileImage: "/images/optimized/amine-profile.webp",
  availability: "Disponible pour missions freelance, stages et emplois junior",
  about:
    "I am a fourth-year software development student with a strong interest in full-stack web development and artificial intelligence. I enjoy transforming ideas into useful, secure and intuitive digital products.",
  objective:
    "I am looking for an internship or junior opportunity where I can contribute to real-world projects, strengthen my technical skills, learn from experienced developers and grow as a software engineer.",
  skills: [
    {
      name: "Front-end",
      icon: "frontend",
      color: "cyan",
      description: "Responsive interfaces with thoughtful interactions.",
      items: ["React", "JavaScript", "HTML", "CSS"],
    },
    {
      name: "Back-end",
      icon: "backend",
      color: "green",
      description:
        "Reliable services, application logic and connected systems.",
      items: ["Laravel", "Spring Boot", "FastAPI", "Django", "REST APIs"],
    },
    {
      name: "Artificial Intelligence",
      shortName: "AI & LLM",
      icon: "ai",
      color: "violet",
      description: "Connecting language models to useful, grounded context.",
      items: ["LLM", "RAG", "LangChain", "Mistral AI", "ChromaDB"],
    },
    {
      name: "Databases",
      icon: "database",
      color: "blue",
      description: "Structured data, clear schemas and efficient queries.",
      items: ["MySQL", "H2", "SQL"],
    },
    {
      name: "Tools & Workflow",
      shortName: "Tools",
      icon: "tools",
      color: "cyan",
      description:
        "A practical workflow for building, testing and collaborating.",
      items: ["Git", "GitHub", "Postman", "VS Code"],
    },
  ],
  projects: [

    {
      name: "NovaSQL AI",
      category: "AI / Natural Language to SQL",
      image: "/images/optimized/novasql.webp",
      description:
        "An intelligent conversational assistant that allows users to query relational databases using natural language and automatically generates secure SQL queries.",
      technologies: [
        "React",
        "Spring Boot",
        "FastAPI",
        "LangChain",
        "Mistral AI",
        "ChromaDB",
        "H2",
      ],
      features: [
        "Natural language to SQL generation",
        "Context-aware responses using RAG",
        "Conversational memory",
        "Database schema pre-filtering",
        "SQL validation and execution",
        "Protection against unsafe UPDATE and DELETE queries",
      ],
      github: "https://github.com/amineoumragh2021-lang/NovaSQL-AI",
      demo: "",
      imageOriginal: "/images/projects/novasql.png",
      id: "novasql",
      tagline: "From natural language to SQL.",
      icon: "ai",
      color: "blue",
      challenge: "Make relational data accessible through natural language.",
      solution:
        "Schema-aware retrieval, conversational context and validated SQL.",
      architecture: ["Question", "RAG context", "SQL validation", "Database"],
      sample: {
        question: "Show the top 5 products by total sales.",
        sql: "SELECT p.name, SUM(o.total_amount) AS total_sales\nFROM products p\nJOIN orders o ON o.product_id = p.id\nGROUP BY p.name\nORDER BY total_sales DESC\nLIMIT 5;",
        rows: [
          ["Wireless headphones", "12,450"],
          ["Mechanical keyboard", "11,230"],
          ["4K monitor", "9,890"],
        ],
        caption:
          "Illustrative query and sample results — no database connection.",
      },
      role: "Full-Stack Developer",
    },
    {
      name: "AuditFlow",
      category: "FULL-STACK / AUDIT MANAGEMENT",
      image: "/images/optimized/auditflow.webp",
      description:
        "A digital audit management platform designed to organize audit missions, centralize findings, track corrective actions and provide a clear view of the audit process.",
      technologies: ["React", "Laravel", "MySQL"],
      features: [
        "Audit mission management",
        "Findings and observations tracking",
        "Corrective action monitoring",
        "Interactive dashboard",
        "Status and progress management",
        "Centralized audit information",
      ],
      github: "https://github.com/amineoumragh2021-lang/AuditFlow",
      demo: "https://audit-flow-blond.vercel.app",
      imageOriginal: "/images/projects/auditflow.png",
      id: "auditflow",
      tagline: "Clarity across the entire audit process.",
      icon: "audit",
      color: "blue",
      challenge:
        "Keep audit missions, findings and actions in one clear workflow.",
      solution:
        "A centralized dashboard with status and corrective-action tracking.",
      role: "Full-Stack Developer",
    },
    {
      name: "CalisthenicsX",
      category: "FULL-STACK / FITNESS PLATFORM",
      image: "/images/optimized/calisthenicsx.webp",
      description:
        "A modern calisthenics platform designed to showcase training programs, help athletes discover personalized coaching services and simplify communication with the coach.",
      technologies: ["React", "JavaScript", "CSS"],
      features: [
        "Calisthenics programs and services",
        "Modern and responsive interface",
        "Program and offer presentation",
        "Direct contact through WhatsApp",
        "Mobile-friendly navigation",
        "Administration and content management",
        "Reservation management dashboard",
      ],
      github: "https://github.com/amineoumragh2021-lang/CalisthenicsX",
      demo: "https://calisthenics-9czilcax8-amineoumragh2021-lang.vercel.app/#reservation",
      imageOriginal: "/images/projects/calisthenicsx.png",
      id: "calisthenicsx",
      tagline: "Built for movement. Designed for progress.",
      icon: "fitness",
      color: "green",
      challenge:
        "Make training programs and coaching services easy to discover.",
      solution:
        "A responsive program experience with direct coach communication.",
      role: "Full-Stack Developer",
    },
    {
  "name": "Gentleman Barber",
  "category": "WEB / BUSINESS SHOWCASE",
  "image": "/images/optimized/gentleman-barber.webp",
  "imageOriginal": "/images/optimized/gentleman-barber.webp",
  "description": "Site vitrine de démonstration pour un barber shop premium, avec catalogue de prestations, galerie et préparation de demandes de réservation WhatsApp.",
  "technologies": [
    "React",
    "JavaScript",
    "CSS",
    "Vite"
  ],
  "features": [
    "Design premium responsive",
    "Catalogue de prestations",
    "Galerie",
    "Interface français / arabe",
    "Demande de réservation WhatsApp (démo)"
  ],
  "github": "https://github.com/amineoumragh2021-lang/gentleman-barber",
  "demo": "https://gentleman-barber-alpha.vercel.app/",
  "id": "gentleman-barber",
  "tagline": "Plus qu’une coupe, une vraie expérience.",
  "icon": "frontend",
  "color": "cyan",
  "challenge": "Présenter les prestations d’un salon avec une identité premium.",
  "solution": "Une interface responsive et un parcours de demande de réservation.",
  "role": "Front-End Developer"
},
  ],
  education: [
    {
      period: "2023 – Present",
      title:
        "Software and Information Systems Engineering / Informatique et Réseaux",
      institution: "EMSI – École Marocaine des Sciences de l’Ingénieur",
      description:
        "Fourth-year engineering student developing skills in software engineering, full-stack web development, databases and applied artificial intelligence.",
      tags: [
        "Software Engineering",
        "Full-Stack Development",
        "Databases",
        "Applied AI",
      ],
      level: "4th Year",
    },
  ],
  profile: "Élève ingénieur en 4e année en Informatique et Réseaux",
  profileImageOriginal: "/images/amine-profile.jpg",
  navigation: [
    {
      id: "about",
      label: "About",
    },
    {
      id: "services",
      label: "Services",
    },
    {
      id: "work",
      label: "Projets",
    },
    {
      id: "stack",
      label: "Stack",
    },
    {
      id: "journey",
      label: "Journey",
    },
    {
      id: "contact",
      label: "Contact",
    },
  ],
  hero: {
    eyebrow: "Développement web · Maroc",
    headingStart: "Je transforme",
    headingAccent: "vos idées",
    headingEnd: "en solutions digitales.",
    primaryCta: "Demander un devis",
    secondaryCta: "Mes réalisations",
    education: "EMSI · 4th Year",
    quote: "Better software for a brighter tomorrow.",
    orbitLabel: "AI · Ideas to impact",
    signature: "Same curiosity. A brighter tomorrow.",
    note: ["Build", "Learn", "Improve", "Repeat"],
    orbit: [
      {
        name: "React",
        icon: "react",
        color: "cyan",
      },
      {
        name: "Spring Boot",
        icon: "backend",
        color: "green",
      },
      {
        name: "FastAPI",
        icon: "api",
        color: "cyan",
      },
      {
        name: "RAG",
        icon: "database",
        color: "violet",
      },
      {
        name: "LangChain",
        icon: "link",
        color: "blue",
      },
    ],
  },
  technologies: [
    "React",
    "JavaScript",
    "Laravel",
    "Spring Boot",
    "FastAPI",
    "LangChain",
    "Mistral AI",
    "ChromaDB",
    "MySQL",
    "Git",
  ],
  work: {
    eyebrow: "01 / Selected work",
    title: "Ideas, engineered into reality.",
    subtitle: "From intelligent data systems to useful everyday experiences.",
    imageCaption: "Project interface concept",
    role: "Full-Stack Developer",
  },
  capabilities: {
    eyebrow: "02 / Capabilities system",
    title: "Connected by curiosity.",
    subtitle: "The technologies, tools and mindset behind my work.",
  },
  journey: {
    eyebrow: "03 / My journey",
    title: "Always a student.",
    closing: "Learning. Building. Moving forward.",
  },
  githubPanel: {
    eyebrow: "04 / Building in public",
    title: "From ideas to commits.",
    subtitle: "Selected repositories from my GitHub profile.",
    cta: "View GitHub profile",
  },
  contact: {
    eyebrow: "05 / Let’s build together",
    heading: "Have an ambitious idea?",
    text: "Contactez-moi pour votre projet web, une mission freelance, un stage ou une opportunité junior.",
    formToggle: "Prefer to write a message?",
    formNotice: "Opens your email app. You send the message there.",
    formSuccess:
      "Your email app has been requested. Please send the prepared message there.",
    emailCta: "Email me",
  },
  footer: {
    signature: "Built with curiosity in Morocco.",
    backToTop: "Back to top",
  },
};
