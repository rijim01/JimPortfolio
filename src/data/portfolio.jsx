import evetora from "../assets/evetora.png";
import restourent from "../assets/restourent.png";
import exchangebari from "../assets/exchangebari.png";
import fundrising1 from "../assets/fundrising1.jpg";
import bsc from "../assets/bsc.jpg";
import gaza from "../assets/gaza.jpg";
import echogpt from "../assets/echogpt.jpg";

export const WHATSAPP_URL = "https://wa.me/8801741454076";
export const EMAIL = "jim.sec14@gmail.com";

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#leadership", label: "Leadership" },
  { href: "#impact", label: "Impact" },
  { href: "#contact", label: "Contact" },
];

export const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#leadership", label: "Leadership" },
  { href: "#impact", label: "Impact" },
];

export const typingWords = [
  "Digital Growth",
  "Brand Storytelling",
  "Event Management",
  "Community Marketing",
];

export const socialLinks = [
  {
    href: "https://github.com/rijim01",
    label: "GitHub",
    icon: "fa-brands fa-github",
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/rijimsec20331543/",
    label: "LinkedIn",
    icon: "fa-brands fa-linkedin-in",
    external: true,
  },
  {
    href: `mailto:${EMAIL}`,
    label: "Email",
    icon: "fa-solid fa-envelope",
    external: false,
  },
  {
    href: WHATSAPP_URL,
    label: "WhatsApp",
    icon: "fa-brands fa-whatsapp",
    external: true,
  },
];

export const aboutStats = [
  { value: "5L+", label: "BDT Raised for Community Causes" },
  { value: "01", label: "Career Club Founded" },
  { value: "03", label: "Q1 ML/AI Papers in Review" },
  { value: "CSE", label: "Alumni Association Coordinator" },
];

export const education = [
  {
    year: "2022 — 2026",
    icon: "fa-solid fa-graduation-cap",
    status: "Undergraduate Degree",
    degree: "B.Sc. (Eng.) in Computer Science & Engineering",
    institution: "Sylhet Engineering College, Sylhet",
    description:
      "Engineering degree in Computer Science & Engineering with a focus on software development, computer science fundamentals and technology.",
    details: [
      { label: "CGPA", value: "2.99 / 4.00" },
      { label: "Academic Period", value: "Feb 2022 — Oct 2026" },
    ],
    featured: true,
  },
  {
    year: "2018 — 2020",
    icon: "fa-solid fa-school",
    status: "Higher Secondary Certificate",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Lions School & College, Saidpur",
    details: [
      { label: "GPA", value: "5.00 / 5.00" },
      { label: "Academic Period", value: "2018 — 2020" },
    ],
  },
];

// Featured groups are styled with the brand accent.
export const skillGroups = [
  {
    label: "Marketing & Growth",
    featured: true,
    skills: [
      "Social Media Marketing",
      "Content Strategy",
      "Event Management",
      "Google Analytics",
      "Canva",
    ],
  },
  {
    label: "AI Tools",
    skills: ["ChatGPT", "Claude", "Gemini Pro"],
  },
  {
    label: "Tech Foundations",
    skills: [
      "Python",
      "Node.js",
      "React",
      "NestJS",
      "Typescript",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
  },
];

// Ordered marketing & community first, technical roles last.
// Tags are plain strings, or { label, href } for linked tags.
export const experience = [
  {
    date: "Apr 2026 — Present · Formation stage",
    title: "Coordinator",
    organization: "SEC CSE Alumni Association",
    bullets: [
      "Coordinating alumni association for the Computer Science & Engineering department of Sylhet Engineering College.",
      "Managing community engagement and organizing events to bridge the gap between current students and ex students.",
    ],
    tags: [
      "Alumni Relations",
      "Networking",
      "Community Engagement",
      "Event Management",
    ],
  },
  {
    date: "2026 · 3 months · Remote",
    title: "Social Media Manager",
    organization: "Chadni Academy",
    bullets: [
      "Managed end-to-end social media strategies and produced engaging digital content to support student outreach for a higher education consultancy.",
      "Designed and executed targeted digital enrollment campaigns, optimizing content to increase engagement and drive lead generation.",
      "Monitored audience engagement metrics and digital trends to continuously refine content strategy and improve marketing outcomes.",
    ],
    tags: [
      "Social Media",
      "Student Outreach",
      "Content Management",
      "Communication",
    ],
  },
  {
    date: "Sep 2025 — Sep 2026",
    title: "Founder & Community Leader",
    organization: "Ex President (SEC Career Club)",
    bullets: [
      "Founded and led a student community dedicated to professional development, technical learning and career awareness.",
      "Managed end-to-end event logistics, membership campaigns, and student engagement strategies to build an strong platform.",
      "Led successful partnership nation wide and organized professional development seminars, workshops and competitions.",
    ],
    tags: ["Leadership", "Community", "Event Management"],
  },
  {
    date: "2025 — Present",
    title: "Junior Software Engineer",
    organization: "AppifyDevs",
    bullets: [
      "Developed and optimized production-ready web applications and backend APIs using modern JavaScript/TypeScript technologies.",
      "Gained deep, hands-on understanding of SaaS architectures, software lifecycles, and user-centric product development—providing a strong technical foundation for product marketing.",
    ],
    tags: ["Node.js", "NestJS", "PostgreSQL", "TypeORM", "React", "Nextjs"],
  },
  {
    date: "2022 — 2025",
    title: "Problem Solver",
    organization: "Competitive Programmer",
    bullets: [
      "Honed advanced problem-solving and analytical skills by solving 700+ algorithmic challenges across platforms like Codeforces, LeetCode, and HackerRank.",
      "Demonstrated strong logical thinking and data-driven decision-making abilities through participation in 50+ programming contests.",
    ],
    tags: [
      { label: "Codeforces", href: "https://codeforces.com/profile/MR_NEWB" },
      { label: "CodeChef", href: "https://www.codechef.com/users/rijim39" },
      { label: "LeetCode", href: "https://leetcode.com/u/MR_NEWB/" },
      {
        label: "HackerRank",
        href: "https://www.hackerrank.com/profile/MR_NEWB",
      },
    ],
  },
];

/*
  Project fields:
    category     "marketing" (Campaigns & Communities) or "tech" (Tech Projects)
    type         small label above the title
    title        project name
    role         optional subtitle, e.g. your role on the project
    description  optional paragraph
    bullets      optional list of points
    tags         chips under the content
    image, alt   optional; without an image the card shows a branded panel with `icon`
    icon         Font Awesome class for the panel (default: megaphone)
    link         optional; the "View Project" link is hidden without one
    linkLabel    optional link text (default: "View Project")
    featured     spans the full width of its group
*/
export const projects = [
  {
    category: "marketing",
    image: echogpt,
    alt: "EchoGPT product promotion",
    type: "PRODUCT LAUNCH & OUTREACH",
    title: "EchoGPT Product Launch & Outreach",
    role: "Tech Evangelist / Product Promoter",
    bullets: [
      "Spearheaded university outreach and product launch initiatives for an AI-powered SaaS platform, directly engaging with students to drive product adoption.",
      "Translated complex AI capabilities into clear, user-centric brand stories and presentations.",
      "Conducted live software pitches and gathered real-time user feedback to analyze market responses and refine promotional messaging.",
    ],
    tags: [
      "Product Launch",
      "University Outreach",
      "Brand Storytelling",
      "User Feedback",
    ],
    link: "https://echogpt.live/",
    linkLabel: "Visit EchoGPT",
    featured: true,
  },
  {
    category: "tech",
    image: evetora,
    alt: "Eventora project",
    type: "FULL-STACK APPLICATION",
    title: "Eventora",
    description:
      "An event management platform designed to simplify event creation, management and participation through a modern web experience.",
    tags: ["Node.js", "NestJS", "React", "MongoDB"],
    link: "https://eventora-client-ten.vercel.app/",
  },
  {
    category: "tech",
    image: restourent,
    alt: "E-commerce backend",
    type: "FULL STACK DEVELOPMENT",
    title: "AMIRER TONG",
    description:
      "A scalable architecture for products, authentication, orders, payments and database management.",
    tags: ["ReactJS", "NestJS", "PostgreSQL", "Prisma", "Redis"],
    link: "https://food-web-site-nkew5x3ab-rafiul-islam-jims-projects.vercel.app/",
  },
  {
    category: "tech",
    image: exchangebari,
    alt: "Backend development",
    type: "API DEVELOPMENT",
    title: "Backend Systems",
    description:
      "RESTful APIs and backend systems focused on authentication, data modeling, validation, security and maintainability.",
    tags: ["Express", "TypeScript", "MySQL", "Docker"],
    link: "https://exchange-bari.vercel.app/",
  },
];

export const leadership = [
  {
    icon: "♟",
    title: "Founder & President",
    organization: "SEC Career Club",
    description:
      "Founded and led a student-focused career community dedicated to professional development, technical learning and career awareness.",
    points: [
      "Organized workshops & webinars",
      "Built student engagement programs",
      "Led volunteer teams",
    ],
  },
  {
    icon: "✦",
    title: "ACM Lab Coordinator",
    organization: "SEC Programming Club",
    description:
      "Coordinated ACM lab infrastructure for programming workshops and contests, maintained programming environments, supported technical troubleshooting, and assisted in preparing lab systems for competitive programming activities.",
    points: [
      "ACM Lab Management",
      "Managed Workshop Support",
      "Organized Programming Contests",
    ],
  },
  {
    icon: "◈",
    title: "Campus Leadership & Institutional Advocacy",
    organization: "Sylhet Engineering College",
    description:
      "Actively engaged with policymakers and public representatives to advocate for initiatives aimed at the advancement of SEC and upgrading it to SUET.",
    points: [
      "Led Campus-Wide Student Initiatives",
      "Engaged Government & Public Representatives",
      "Advocated for SEC Student Development",
    ],
  },
];

export const impact = [
  {
    image: fundrising1,
    alt: "Fundraising initiative",
    badge: "FUNDRAISING",
    category: "Community Initiative",
    title: "Fundraising Initiative",
    description:
      "Led a fundraising campaign by coordinating volunteers, outreach and community participation to support people in need.",
    link: "https://www.facebook.com/permalink.php?story_fbid=pfbid028JuiMn7eSzv9K45oCMR6NaxuoSGPq5uT2xSHae2XKpTrE9hG639FmQAY6AUXg4NXl&id=61564973040608",
  },
  {
    image: bsc,
    alt: "Community support initiative",
    badge: "COMMUNITY",
    category: "Student Movement Leader",
    title: "BSc Engineers' Advocacy",
    description:
      "Led campus-wide advocacy by coordinating students, organizing collective action, and engaging government officials and public representatives for BSc engineers’ rights and student development.",
    link: "https://dailysylhetersokal.com/%e0%a6%9a%e0%a6%be%e0%a6%95%e0%a6%b0%e0%a6%bf%e0%a6%a4%e0%a7%87-%e0%a6%a1%e0%a6%bf%e0%a6%aa%e0%a7%8d%e0%a6%b2%e0%a7%8b%e0%a6%ae%e0%a6%be-%e0%a6%a1%e0%a6%bf%e0%a6%97%e0%a7%8d%e0%a6%b0%e0%a6%bf%e0%a6%a7/?fbclid=IwY2xjawUHpuhwZG9mBWV4dG4DYWVtAjEwAGJyaWQRMVZrVEp3SHNzcTBveDc3ZkFzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEeTdPYwfmAMS4Z5j5cmW5os2u9cJaaQ2tLqjNHYevsArZ94vdW3P_bGjE2Wrk_aem_tmpaM8aqPNtxf6O4DEbvjw",
  },
  {
    image: gaza,
    alt: "Volunteer initiative",
    badge: "FUNDRAISING",
    category: "HUMANITARIAN FUNDRAISING",
    title: "Humanitarian Initiative",
    description: (
      <>
        Led a community fundraising initiative that raised nearly{" "}
        <strong>BDT 150,000</strong> to support children and families in Gaza.
        The funds were coordinated through humanitarian channels to provide food
        and essential supplies.
      </>
    ),
    link: "#",
  },
];

export const achievements = [
  {
    title: "3 Q1 Papers in Review",
    description:
      "Co-authored three ML/AI research papers under review in Q1 journals.",
  },
  {
    title: "English Speaking",
    description: "Teach programming online to a Class 8 student in the USA.",
  },
  {
    title: "Leadership",
    description: "Founding President of the SEC Career Club (2025 — 2026).",
  },
  {
    title: "Community Impact",
    description: "Led fundraising and volunteer initiatives.",
  },
];
