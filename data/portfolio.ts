import {
  Bot, BrainCircuit, ChartCandlestick, ChartLine, CircleCheckBig, Cloud, Database, Glasses,
  HeartPulse, MessageCircle, Monitor, Pill, QrCode, Server, ShieldCheck, Shirt, ShoppingCart,
  Smartphone, Warehouse, Workflow, type LucideIcon,
} from "lucide-react";

/** Everything shown on the site lives here. Edit this file to update the content. */

export const profile = {
  name: "Muhammad Furqan Saleem",
  shortName: "Furqan Saleem",
  intro:
    "Senior full stack JavaScript engineer. I build web and mobile products with React, Angular, Next.js and Node.js, from the first screen to the server behind it.",
  headline: "More than five years of building products that people rely on every working day.",
  summary:
    "I take features end to end, and I have led developers through architecture, code review and delivery along the way.",
  photo: "/furqan.jpg",
  contactText:
    "Tell me what the product should do and where it stands today. I am based in Pakistan and work in English and Urdu.",
};

export const contacts = [
  { label: "Email", text: "furkansaleem02@gmail.com", href: "mailto:furkansaleem02@gmail.com" },
  {
    label: "LinkedIn",
    text: "linkedin.com/in/muhammad-furqan-saleem-057b6616a",
    href: "https://www.linkedin.com/in/muhammad-furqan-saleem-057b6616a/",
  },
];

export type Project = { icon: LucideIcon; name: string; context: string; text: string; tags: string[] };

export const projects: Project[] = [
  { icon: ShieldCheck, name: "StrikeReady", context: "Technogenics", text: "A cybersecurity dashboard where analysts watch alerts arrive in real time and move each incident through a Jira-style workflow.", tags: ["Angular", "Real-time alerts", "REST APIs"] },
  { icon: ChartLine, name: "SalesApp", context: "xiQ, Inc.", text: "An AI sales intelligence platform. I led the front end architecture and one shared component library used across four modules.", tags: ["React", "Component library", "REST APIs"] },
  { icon: ChartCandlestick, name: "Swiss-Block", context: "Trading", text: "A centralised exchange dashboard fed by live market data.", tags: ["React", "Redux Toolkit", "Node.js"] },
  { icon: QrCode, name: "Restro App", context: "Restaurants", text: "Mobile ordering by QR code: scan at the table, order from your phone.", tags: ["React Native", "Recoil", "SWR"] },
  { icon: ShoppingCart, name: "VerbDB", context: "E-commerce", text: "An online store with a redesigned checkout and smoother mobile shopping.", tags: ["React", "MongoDB", "REST APIs"] },
  { icon: HeartPulse, name: "Data Rovers", context: "Healthcare", text: "A backend I migrated to Node.js 18, clearing old dependency conflicts and improving response times.", tags: ["Node.js 18", "Migration"] },
  { icon: Warehouse, name: "ERP systems", context: "Medical, warehouse and fuel retail", text: "Three systems, including one for a client running several petrol pumps in the USA.", tags: ["Angular", "Dashboards"] },
];

export type Product = { icon: LucideIcon; name: string; text: string; stack: string; status: string };

export const products: Product[] = [
  { icon: Shirt, name: "Almeer Collections", text: "An online store for my unstitched dresses brand, with an admin panel for designs, prices and stock. Stock is reserved so two customers cannot order the same piece.", stack: "Next.js, Redis, cPanel hosting", status: "Launched 2026" },
  { icon: Bot, name: "AI clinic receptionist", text: "A receptionist and operations agent for clinics in Pakistan and abroad.", stack: "FastAPI, React, PostgreSQL", status: "In development" },
  { icon: Pill, name: "PharmaDesk", text: "Inventory and sales for pharmacies. Each pharmacy gets its own admin and staff logins, all working from one synced stock.", stack: "Desktop app, web admin dashboard", status: "In development" },
  { icon: Glasses, name: "Eyewear store", text: "An optical shop with live camera and 3D try-on, and automatic sizing of glasses images in the admin panel.", stack: "Next.js, MongoDB, Docker Compose", status: "In development" },
  { icon: MessageCircle, name: "ReelChat", text: "A mobile chat app with groups, voice and video calls, and reels you can share and watch without leaving the conversation.", stack: "Mobile, Firebase", status: "In development" },
];

export type Skill = { icon: LucideIcon; name: string; text: string };

export const skills: Skill[] = [
  { icon: Monitor, name: "Interfaces", text: "React, Next.js, Angular, TypeScript, Tailwind, Storybook, AG Grid" },
  { icon: Workflow, name: "State and data", text: "Redux Toolkit, NgRx, Signals, Zustand, TanStack Query, WebSockets" },
  { icon: Smartphone, name: "Mobile", text: "React Native, Firebase, push notifications, store releases" },
  { icon: Server, name: "Backend", text: "Node.js, Express, FastAPI, ASP.NET Core, RabbitMQ, JWT and RBAC" },
  { icon: Database, name: "Databases", text: "MongoDB, PostgreSQL, SQL Server, MySQL, Redis" },
  { icon: Cloud, name: "Cloud", text: "AWS, Docker, Kubernetes, GitHub Actions, Nginx, Grafana" },
  { icon: CircleCheckBig, name: "Testing", text: "Jest, Vitest, Cypress, Playwright, xUnit" },
  { icon: BrainCircuit, name: "AI", text: "LLM integration, vector search, Claude Code, MCP servers" },
];

export const jobs = [
  { dates: "Nov 2024 to present", company: "Technogenics", role: "Software Engineer, Full Stack Developer", text: "I build StrikeReady’s security dashboard and own features end to end: React, Next.js and Angular on the front, Node.js, Express and MongoDB behind, with RabbitMQ and AWS." },
  { dates: "Nov 2023 to Sep 2024", company: "xiQ, Inc.", role: "Frontend Developer (Integration)", text: "Led the React front end architecture of SalesApp, a B2B sales intelligence platform, and moved its reusable components into one shared library." },
  { dates: "Nov 2022 to Nov 2024", company: "InvoZone", role: "Software Engineer, Senior Frontend Engineer", text: "Built React and Next.js products with Node.js and MongoDB services. Led and mentored developers, reviewed code and took part in architecture decisions." },
  { dates: "Oct 2020 to Nov 2022", company: "OptimusFox", role: "Software Engineer, React Developer", text: "Built responsive React applications with Redux and reusable components, and contributed to Node.js and Express services." },
];

export const education = [
  { title: "BS Computer Science", text: "Government College University Faisalabad, 2017 to 2021. CGPA 3.37 out of 4." },
  { title: "Coursera certificate", text: "Johns Hopkins University, May to August 2020." },
];
