// All home page copy lives here so it can be edited without touching layout code.

export const profile = {
  name: "Bilal Ashraf",
  role: ["SOFTWARE", "ENGINEER"],
  intro: "I build and run production web platforms, and connect AI (Claude, MCP) to real business data.",
  status: "Based in Pakistan · Working remotely",
  about:
    "I'm a software engineer with a BS in Information Technology from the University of Sargodha (CGPA 3.51). At Afflix Media I own the internal platform used daily by 30+ employees, clients and creators. It's built with React, TypeScript and Supabase and self-hosted on a VPS with Coolify. I also built an MCP server that lets Claude read and add records in the company's live data. Before that I worked 8 months as a research assistant building an IoT testbed for a PhD study, which led to a peer-reviewed paper I co-authored, and I delivered freelance web projects for clients.",
  email: "bilalm3313@gmail.com",
  whatsapp: "https://wa.me/message/2YBTYHJJN6XZE1",
  location: "Pakistan",
};

export const navigation = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Projects", href: "/projects" },
];

export const socials = [
  { name: "GitHub", href: "https://github.com/MBilal-21/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/bilalashraf72/" },
  { name: "Hugging Face", href: "https://huggingface.co/spaces/MBilal-72/" },
];

export const services = [
  {
    title: "Full-Stack Web Apps",
    text: "React, Next.js, TypeScript, Supabase. Internal tools, dashboards, client portals with role-based access.",
    tags: ["React", "Next.js", "TypeScript", "Supabase"],
  },
  {
    title: "AI Integrations",
    text: "Connect Claude or other LLMs to your business data with MCP servers, chatbots and AI tools.",
    tags: ["Claude", "MCP", "Chatbots"],
  },
];

export const stats = [
  { value: 1, suffix: "+", label: "Year of Experience" },
  { value: 10, suffix: "+", label: "Projects Completed" },
  { value: 3, suffix: "", label: "Clients Served" },
];

type ExperiencePoint = string | { name: string; href: string; text: string };

export const experience: {
  role: string;
  company?: string;
  companyHref?: string;
  period: string;
  mode: string;
  points: ExperiencePoint[];
}[] = [
  {
    role: "Full-Stack Web Developer",
    company: "Afflix Media",
    companyHref: "https://afflixmedia.com/",
    period: "June 2026 – Present",
    mode: "Onsite",
    points: [
      "Own and maintain the internal platform (React, TypeScript, Supabase) used daily by 30+ employees, plus external clients who view reports and creators who complete contract signing.",
      "Build new features and fix production bugs on a live system with separate access for employees, clients and creators.",
      "Run a self-hosted Supabase (Postgres, auth, storage) and other web and MCP applications on a Hostinger VPS, deployed and managed through Coolify.",
      "Built a custom MCP server for the self-hosted Supabase that lets Claude read and add records in natural language, and connected it to the team's communication channel.",
    ],
  },
  {
    role: "Research Assistant (IoT)",
    company: "PhD Research Project, University of Sargodha",
    period: "October 2025 – June 2026",
    mode: "Part-time",
    points: [
      "Designed and built a distributed IoT testbed with Raspberry Pi and ESP32 sensor nodes for a PhD researcher's study.",
      "Wrote the data-collection script that logged real-time sensor readings to CSV across three environments, and set it to start automatically on boot so logging resumed on its own after power cuts.",
    ],
  },
  {
    role: "Freelance Web Developer",
    period: "May 2024 – October 2025",
    mode: "Remote, project-based",
    points: [
      { name: "Falafel Kabob (Oct 2025)", href: "https://falafel-kabob.vercel.app/", text: "turned Figma designs into a Laravel restaurant web app with a dynamic menu, cart and checkout." },
      { name: "Majesticon, UK (Oct 2025)", href: "https://www.majesticon.co.uk/", text: "deployed a WordPress site on Hostinger, fixed every pre-launch bug, built the /projects page and added a WhatsApp widget." },
      { name: "Seraphic Medium (May 2024)", href: "http://seraphicmedium.com/", text: "designed and launched a marketing agency site with an SEO-friendly structure and lead-capture forms." },
    ],
  },
];

// Authors are split around the site owner's name so it can be shown in bold.
export const publications = [
  {
    authorsBefore: "M. Abbas, H. Ijaz, M. Fahad, B. Jamil, ",
    authorSelf: "B. Ashraf",
    authorsAfter: ", K. Munir",
    title:
      "H-RADIS: An Adaptive Edge-Centric Lightweight Framework for Real-Time Multi-Stream Anomaly Detection in Smart Building IoT Systems",
    venue: "Proceedings of the Pakistan Academy of Sciences: A. Physical and Computational Sciences, vol. 63, no. 3, 2026.",
    href: "https://doi.org/10.53560/PPASA(63-3)720",
  },
];

export const techStack = {
  main: ["React", "TypeScript", "Next.js", "Supabase", "MCP", "Node.js", "PostgreSQL", "Tailwind CSS", "Python", "GitHub Actions", "Vercel", "Coolify"],
  also: ["Laravel", "WordPress", "MongoDB", "Firebase", "Kotlin", "ESP32", "Raspberry Pi"],
};

export const certifications = [
  {
    name: "Generative AI Mastermind",
    issuer: "Outskill",
    date: "Aug 2025",
    href: "https://s3.ap-south-1.amazonaws.com/assets.growthschool.io/certificates/9b12a4b6-af33-4ace-90ee-855f609f2da3_cert.pdf",
  },
  {
    name: "Generative AI Application Developer",
    issuer: "Pak Angels with iCodeGuru and ASpire Pakistan",
    date: "Aug 2025",
    href: "https://quiz.ideagist.com/ideagist-certificate/?cert_hash=1ea953e83cd8be24",
  },
  {
    name: "Introduction to Embedded Machine Learning",
    issuer: "Coursera",
    date: "June 2025",
    href: "https://www.coursera.org/account/accomplishments/verify/C99C070SWB4V",
  },
  {
    name: "Computer Vision with Embedded Machine Learning",
    issuer: "Coursera",
    date: "June 2025",
    href: "https://www.coursera.org/account/accomplishments/verify/K1WAVLY3HAEZ",
  },
];

export const awards = [
  { name: "2nd Place, AI Prompt Engineering Competition", issuer: "Namal Mianwali", date: "2025" },
  { name: "Top 10 Finalist, GenAI Hackathon", issuer: "Pak Angels", date: "2025" },
];

export const faqs = [
  {
    q: "What projects do you take on?",
    a: "Web apps, internal tools and client portals (React, Next.js, Supabase), and AI integrations that connect Claude or other LLMs to your business data.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on scope. After a short call I send a fixed timeline before any work starts.",
  },
  {
    q: "What do you need from me to start?",
    a: "A short description of the problem, who will use it, any designs or existing systems, and access to the tools it needs to connect to.",
  },
  {
    q: "Can you add an AI chatbot or assistant to my existing site or app?",
    a: "Yes. I can connect it to your own data (database, docs, CRM) so it answers from your information, not generic web knowledge.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Bug fixes for 3 months after launch are included, and ongoing support is available by agreement.",
  },
];

// Blog cards are hidden until the articles are published.
// Set this to true (and add an `href` to each post) to show the section again.
export const showInsights = false;

export const insights = [
  {
    tag: "AI Search",
    title: "What Generative Engine Optimization means for your website",
    text: "How AI search tools pick their sources, and simple changes that make your content easier for them to cite.",
    img: "/assets/projects-images/Generative_Engine_Optimzation_tool_1.png",
  },
  {
    tag: "Development",
    title: "Turning a static HTML site into a React app",
    text: "Lessons from rebuilding a restaurant website as reusable React components.",
    img: "/assets/projects-images/hummusgrill.png",
  },
];
