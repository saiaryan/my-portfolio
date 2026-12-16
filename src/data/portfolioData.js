export const PROFILE = {
  name: "M Sai Kumar",
  role: "Senior Full Stack Developer",
  tagline: "React.js • Next.js • Node.js • MERN Stack • React Native",
  location: "Hyderabad, India",
  email: "ssaikumar5121@gmail.com",
  phone: "+91 9052931111",
  linkedin: "https://www.linkedin.com/in/sai-kumar-m-012099129",
  github: "https://github.com/saiaryan",
  availability: "Open to Senior Full Stack / SDE-2 & SDE-3 Roles",
  summary:
    "Senior Full Stack Developer with 7 years of experience building and running production web and mobile products on the MERN stack (MongoDB, Express.js, React.js, Node.js), Next.js, and React Native. Delivered features end to end on Alohaa, a cloud telephony platform serving 50+ businesses and 1,000+ agents and handling 2.5M+ calls a month.",
  highlights: [
    { value: "7+ Years", label: "MERN & Mobile Production Exp." },
    { value: "2.5M+", label: "Monthly Calls Handled" },
    { value: "1,000+", label: "Active Agents Served" },
    { value: "50+", label: "B2B Enterprise Clients" },
  ],
};

export const SKILLS = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    category: "Frontend & Mobile",
    items: [
      "React.js",
      "Next.js",
      "React Hooks",
      "Redux",
      "Redux-Saga",
      "React Native (Android)",
    ],
  },
  {
    category: "Backend & Messaging",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Microservices",
      "JWT Auth",
      "Webhooks",
      "RabbitMQ (Async & Retries)",
    ],
  },
  {
    category: "Databases & Caching",
    items: [
      "MongoDB (Schema Design)",
      "Indexing & Aggregation Pipelines",
      "Redis",
    ],
  },
  {
    category: "Cloud, DevOps & Observability",
    items: [
      "AWS (EC2, S3, Route 53, ALB, WAF)",
      "Docker",
      "Git",
      "Bitbucket",
      "Kibana",
      "Postman",
      "Jira",
    ],
  },
  {
    category: "AI & Telephony Integrations",
    items: [
      "OpenAI Whisper (Speech-to-Text)",
      "GPT Transcript Q&A",
      "Asterisk ARI Call Flows",
      "Zoho CRM",
      "HubSpot",
      "Zendesk",
    ],
  },
];

export const PROJECTS = [
  {
    name: "Alohaa — B2B Cloud Telephony Platform",
    company: "Ten20 Infomedia (Matr Innovations)",
    period: "2021 – Present",
    badge: "2.5M+ Calls / Month",
    links: [
      { label: "alohaa.ai", url: "https://www.alohaa.ai/" },
      { label: "business.alohaa.ai", url: "https://business.alohaa.ai/" },
    ],
    description:
      "Enterprise cloud telephony suite powering incoming/outgoing call flows, real-time agent dashboards, CRM syncs, and AI-powered post-call intelligence for 50+ businesses and 1,000+ agents.",
    architecturePoints: [
      "Owned incomingcall flows built in Node.js on Asterisk ARI.",
      "Owned mobile app built on react native.",
      "Engineered asynchronous AI call analytics with OpenAI Whisper transcription and GPT prompt-based Q&A via RabbitMQ workers.",
      "Expanded multilingual transcription accuracy (including Marathi and Malayalam) from real production audio audits.",
      "Built custom webhook pipelines for Zoho, HubSpot, and Zendesk CRMs alongside React/Redux-Saga dashboards and React Native Android apps.",
    ],
    tech: [
      "Node.js",
      "React.js",
      "Redux-Saga",
      "React Native",
      "MongoDB",
      "RabbitMQ",
      "Redis",
      "Asterisk ARI",
      "OpenAI Whisper & GPT",
      "AWS",
    ],
  },
  {
    name: "Doosra — Privacy-First Virtual Number App",
    company: "Ten20 Infomedia (Matr Innovations)",
    period: "2021 – Present",
    badge: "Consumer & B2B Mobile",
    links: [{ label: "doosra.com", url: "https://doosra.com/" }],
    description:
      "Privacy-focused virtual mobile number platform allowing users to share a secondary number without exposing their personal SIM.",
    architecturePoints: [
      "Maintained and shipped production releases for the Doosra React Native Android app and web experience.",
      "Developed resilient Node.js REST APIs and call-management workflows backed by MongoDB.",
      "Traced cross-service production incidents using Kibana logs during on-call rotations.",
    ],
    tech: ["React Native", "React.js", "Node.js", "Express.js", "MongoDB", "Kibana"],
  },
  {
    name: "Parcha — Travel Invoicing & Revenue Analytics",
    company: "Freelance Project",
    period: "2026",
    badge: "Freelance • Full Stack",
    links: [{ label: "parcha-rho.vercel.app", url: "https://parcha-rho.vercel.app/" }],
    description:
      "End-to-end travel agency invoicing and financial reporting application built to generate GST-compliant customer invoices and track monthly/annual business revenue.",
    architecturePoints: [
      "Built full-stack Next.js App Router application with protected authentication and MongoDB Atlas persistence.",
      "Automated INR invoice calculations covering base ticket fares, airline taxes, consultancy service charges, and SGST/CGST breakdowns.",
      "Engineered interactive monthly and full-year revenue analytics dashboards using MongoDB aggregation pipelines.",
    ],
    tech: ["Next.js", "React.js", "JavaScript (ES6+)", "MongoDB", "Tailwind CSS", "Vercel"],
  },
  {
    name: "JaiHo Kisan — Agri E-Commerce Platform",
    company: "NextGen Solutions",
    period: "2019 – 2021",
    badge: "Web & Android B2C",
    links: [{ label: "jaihokisan.in", url: "https://jaihokisan.in/" }],
    description:
      "B2C agricultural marketplace enabling farmers to browse and purchase seeds, fertilizers, pesticides, and farm equipment across web and mobile.",
    architecturePoints: [
      "Built scalable Node.js backend APIs and MongoDB data models for catalog, orders, and user workflows.",
      "Delivered end-to-end features across both the web storefront and Android mobile application.",
      "Mentored junior engineers through structured code reviews and pair programming.",
    ],
    tech: ["Node.js", "Express.js", "React.js", "Android", "MongoDB", "REST APIs"],
  },
];

export const EXPERIENCE = [
  {
    role: "SDE-2",
    company: "Ten20 Infomedia (now Matr Innovations)",
    location: "Hyderabad",
    period: "Oct 2021 – Present",
    products: "Alohaa (B2B Cloud Telephony Platform) & Doosra (Virtual Number App)",
    bullets: [
      "Delivered features end to end across the React.js web app, React Native Android apps, and Node.js APIs for products serving 50+ businesses and 1,000+ agents and handling 2.5M+ calls a month.",
      "Owned the incoming calls module: built incoming call flows in Node.js on Asterisk ARI.",
      "Owned the mobile application built on react native.",
      "Built AI call analytics: call transcription with OpenAI Whisper and prompt-based Q&A on transcripts with GPT models, processed asynchronously through RabbitMQ workers so APIs stayed responsive.",
      "Extended transcription to multilingual calls (including Marathi and Malayalam) after testing with real production recordings exposed gaps in the original setup.",
      "Built and supported custom webhook integrations for Zoho, HubSpot, and Zendesk CRMs to sync call data automatically.",
      "Developed REST APIs in a Node.js microservices architecture with MongoDB; designed schemas and resolved slow queries with indexing.",
      "Built React.js dashboards and call-management workflows with Redux and Redux-Saga, and maintained React Native Android releases.",
      "Handled on-call production support: traced issues across web, mobile, and backend services with Kibana logs, resolving incidents such as stalled RabbitMQ consumers.",
    ],
  },
  {
    role: "Software Developer",
    company: "NextGen Solutions",
    location: "Hyderabad",
    period: "Oct 2019 – Sep 2021",
    products: "JaiHo Kisan (B2C Agri E-Commerce Platform on Web & Android)",
    bullets: [
      "Built backend APIs in Node.js and delivered features for the web application and Android app for buying and selling seeds, fertilizers, pesticides, and farm equipment.",
      "Worked across the full stack, from database schemas and REST APIs to web and mobile user interfaces.",
      "Mentored junior developers through code reviews and pair programming.",
    ],
  },
];

export const EDUCATION = {
  degree: "B.Tech, Computer Science",
  institution: "RRS College of Engineering & Technology (JNTUH)",
  year: "2015",
};
