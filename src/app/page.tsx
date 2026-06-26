"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Code,
  Calendar,
  Award,
  ArrowRight,
  CheckCircle,
  MessageSquare,
  Cpu,
  Cloud,
  Database,
  Sparkles,
  Laptop,
  ChevronDown,
  Star,
  BookOpen,
  GitBranch,
  Globe,
  Terminal,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CodingTerminal from "@/components/CodingTerminal";

// Tech stack marquee items
const TECH_STACK = [
  { name: "Next.js", color: "text-white bg-white/5 border-white/10" },
  { name: "NestJS", color: "text-red-400 bg-red-500/5 border-red-500/10" },
  { name: "Node.js", color: "text-green-400 bg-green-500/5 border-green-500/10" },
  { name: "MongoDB", color: "text-emerald-400 bg-emerald-500/5 border-emerald-500/10" },
  { name: "PostgreSQL", color: "text-blue-400 bg-blue-500/5 border-blue-500/10" },
  { name: "Docker", color: "text-cyan-400 bg-cyan-500/5 border-cyan-500/10" },
  { name: "CI/CD", color: "text-purple-400 bg-purple-500/5 border-purple-500/10" },
  { name: "Git & GitHub", color: "text-gray-300 bg-gray-500/5 border-gray-500/10" },
  { name: "TypeScript", color: "text-sky-400 bg-sky-500/5 border-sky-500/10" },
  { name: "JWT Auth", color: "text-yellow-400 bg-yellow-500/5 border-yellow-500/10" },
  { name: "REST APIs", color: "text-rose-400 bg-rose-500/5 border-rose-500/10" },
  { name: "AWS Basics", color: "text-orange-400 bg-orange-500/5 border-orange-500/10" },
  { name: "Linux", color: "text-yellow-500 bg-yellow-500/5 border-yellow-500/10" },
];

// Why 64xEngineers items
const WHY_US = [
  {
    title: "Learn by Building",
    description: "No dry slide decks. Master coding by building production-ready architectures from day one.",
    icon: <Code className="w-6 h-6 text-brand-accent" />,
  },
  {
    title: "Real-World Projects",
    description: "Develop 5+ fully deployed systems, implementing Docker containerization, CI/CD, and DB indexing.",
    icon: <Cpu className="w-6 h-6 text-indigo-400" />,
  },
  {
    title: "Community Support",
    description: "Join active study groups, get peer code reviews, and pair program with fellow cohort builders.",
    icon: <Users className="w-6 h-6 text-emerald-400" />,
  },
  {
    title: "Industry Ready",
    description: "Acquire professional system design, testing, security, and AWS deployment skills valued by companies.",
    icon: <Award className="w-6 h-6 text-purple-400" />,
  },
];

// Roadmap Curriculum data
const ROADMAP = [
  {
    week: "Weeks 1-2",
    title: "Web Core Foundation",
    description: "Deep dive into HTML5, CSS3, modern ES6+ JavaScript. Master responsive interfaces, flexbox/grid layout, DOM operations, asynchronous JS, APIs.",
    skills: ["HTML5", "CSS Grid", "ES6+ JS", "Fetch API", "DOM manipulation"],
  },
  {
    week: "Week 3",
    title: "Type Safety with TypeScript",
    description: "Understand static typing, custom interfaces, generics, type guards, and compile-time checkers. Write robust, maintainable full-stack systems.",
    skills: ["Static Types", "Interfaces", "Generics", "TS Config", "Union Types"],
  },
  {
    week: "Week 4",
    title: "Next.js Core Architecture",
    description: "Master React server components (RSC), App Router, dynamic routing, loading/error states, server actions, and static/dynamic rendering.",
    skills: ["App Router", "RSCs", "Server Actions", "Metadata", "Data Fetching"],
  },
  {
    week: "Week 5",
    title: "Backend API with Node.js",
    description: "Build robust servers using Node.js and Express. Undergo design of RESTful endpoints, request/response cycle, middleware chains, and file streams.",
    skills: ["Node.js", "Express", "Middleware", "CORS", "API Design"],
  },
  {
    week: "Week 6",
    title: "Enterprise Backend with NestJS",
    description: "Learn modular backend development. Inject dependencies, utilize decorators, custom filters, guards, pipes, and structure scalable monoliths.",
    skills: ["Modules", "Controllers", "Services", "Guards", "DTO Validation"],
  },
  {
    week: "Week 7",
    title: "NoSQL DB with MongoDB",
    description: "Model documents, index collections, and implement aggregations. Connect databases safely to Node/Nest backend applications using Mongoose.",
    skills: ["NoSQL Schema", "Mongoose", "Aggregation", "Indexes", "CRUD Operations"],
  },
  {
    week: "Week 8",
    title: "Relational DB with PostgreSQL",
    description: "Write raw SQL queries, manage relations, perform database migrations, and handle structured data using Prisma ORM.",
    skills: ["SQL", "Relational Mapping", "Prisma ORM", "Migrations", "Joins"],
  },
  {
    week: "Week 9",
    title: "Authentication & Security",
    description: "Implement JWT login, passport strategy authentication, hashed passwords with bcrypt, cookies sessions, and protect client routes.",
    skills: ["JWT tokens", "Bcrypt hashing", "Sessions", "Role-based Auth", "CORS headers"],
  },
  {
    week: "Week 10",
    title: "Containerization with Docker",
    description: "Create custom Dockerfiles, optimize builds with multi-stage layers, spin up environments with docker-compose, and isolate dependencies.",
    skills: ["Dockerfiles", "Docker Compose", "Multi-stage Builds", "Volumes", "Networks"],
  },
  {
    week: "Week 11",
    title: "CI/CD Automations",
    description: "Write automated CI/CD pipelines in GitHub Actions. Automate test runners, syntax linting, docker builds, and push images to registries.",
    skills: ["GitHub Actions", "Unit Testing", "ESLint Automation", "Docker Registry"],
  },
  {
    week: "Week 12",
    title: "Cloud Deployment & Ops",
    description: "Deploy systems to production. Build environments on AWS EC2, run Nginx reverse proxies, configure SSL certs, and connect custom domains.",
    skills: ["AWS EC2", "Nginx", "SSL (Let's Encrypt)", "PM2", "Domain Setup"],
  },
];

// Community dashboard items
const COMMUNITY_CARDS = [
  {
    title: "Discord Server",
    description: "Our 24/7 digital campus. Discuss code issues, share helpful memes, and chat with co-builders in voice channels.",
    meta: "140+ Active Today",
    badge: "Active Chat",
  },
  {
    title: "Structured Study Groups",
    description: "Don't build in isolation. Get paired with 4-5 cohort mates to discuss lessons and collaborate on cohort assignments.",
    meta: "Weekly Syncs",
    badge: "Peer Learning",
  },
  {
    title: "Weekend Hackathons",
    description: "Put your skills to the test. Form teams, build fully functional apps over 48 hours, and win amazing tech swags.",
    meta: "Monthly Events",
    badge: "Building Fast",
  },
  {
    title: "Live Coding Sessions",
    description: "Weekly interactive sessions with industry engineers building architectures live and answering code questions.",
    meta: "Every Saturday",
    badge: "Interactive",
  },
  {
    title: "Asynchronous Code Reviews",
    description: "Submit your project code via Pull Requests. Get line-by-line feedback from mentors on clean code, optimization, and folder structures.",
    meta: "100% Projects Reviewed",
    badge: "Code Polish",
  },
  {
    title: "Community Showcases",
    description: "Show off what you build. Receive feedback, gain industry eyes, and write open-source packages alongside classmates.",
    meta: "Public Demos",
    badge: "Open Source",
  },
];

// Student Projects data
const PROJECTS = [
  {
    title: "Realtime Chat Platform",
    description: "A chat engine supporting custom channels, status indicators, typing actions, and media uploads.",
    difficulty: "Advanced",
    stack: ["Next.js", "Socket.io", "Redis", "PostgreSQL"],
    icon: <MessageSquare className="w-5 h-5 text-brand-accent" />,
  },
  {
    title: "SaaS Analytics Dashboard",
    description: "A business dashboard showing subscription metrics, data charts, usage thresholds, and custom stripe payment integrations.",
    difficulty: "Intermediate",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Chart.js"],
    icon: <Laptop className="w-5 h-5 text-indigo-400" />,
  },
  {
    title: "Collab Task Manager",
    description: "A drag-and-drop collaborative Kanban board supporting notifications, comment sections, and real-time updates.",
    difficulty: "Intermediate",
    stack: ["React", "NestJS", "WebSockets", "MongoDB"],
    icon: <GitBranch className="w-5 h-5 text-emerald-400" />,
  },
  {
    title: "AI Chat Assistant",
    description: "An AI system utilizing RAG (Retrieval-Augmented Generation) to search uploaded PDFs and answer prompts intelligently.",
    difficulty: "Advanced",
    stack: ["Next.js", "OpenAI API", "Vector DB", "Node.js"],
    icon: <Sparkles className="w-5 h-5 text-purple-400" />,
  },
  {
    title: "Full Stack E-Commerce",
    description: "An online store featuring item filtering, shopping carts, search, coupon codes, and a comprehensive admin backend.",
    difficulty: "Advanced",
    stack: ["NestJS", "MongoDB", "TypeScript", "React"],
    icon: <Globe className="w-5 h-5 text-cyan-400" />,
  },
  {
    title: "Job Board Platform",
    description: "A system matching applicants and recruiters. Supports resume parsing, job filters, and email notification webhooks.",
    difficulty: "Intermediate",
    stack: ["Node.js", "Express", "PostgreSQL", "AWS S3"],
    icon: <Database className="w-5 h-5 text-blue-400" />,
  },
];

// Testimonials data
const TESTIMONIALS = [
  {
    name: "Karan Patel",
    role: "Full Stack Developer @ Groww",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120",
    quote: "64xEngineers was a game-changer. The focus on actual building and deploying rather than standard theory helped me land my development role. Code reviews were thorough!",
  },
  {
    name: "Sneha Reddy",
    role: "Software Engineer @ Razorpay",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120",
    quote: "Building 5+ project architectures in public and setting up CI/CD with Docker helped me master backend operations. The cohort community is active and supportive.",
  },
  {
    name: "Aman Sen",
    role: "Frontend Engineer @ Vercel",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120",
    quote: "I highly recommend this. Learning Next.js App Router, advanced TypeScript patterns, and system design alongside other builders made complex subjects easy.",
  },
];

// FAQ items
const FAQS = [
  {
    question: "Do I need prior programming experience to join?",
    answer: "Some basic familiarity with HTML, CSS, and basic programming logic (loops, functions) is recommended. However, we start building web cores in Weeks 1-2, guiding you through advanced topics systematically.",
  },
  {
    question: "What is the schedule for the live sessions?",
    answer: "Live sessions are held on weekends (Saturdays and Sundays) to accommodate working professionals and college students. Recordings are uploaded shortly after, and active support is provided on Discord throughout the week.",
  },
  {
    question: "Are the projects built individually or in teams?",
    answer: "You will build core portfolio projects individually to ensure you understand every aspect of the stack. For capstone projects and monthly hackathons, you'll collaborate in teams to experience realistic team development.",
  },
  {
    question: "How do code reviews work?",
    answer: "When you complete a project assignment, you submit a Pull Request on GitHub. A mentor reviews your code, suggesting improvements for performance, safety, lint rules, and architectural design, mimicking professional workflows.",
  },
  {
    question: "What support will I receive after the cohort finishes?",
    answer: "Graduates get lifetime access to the 64xEngineers Alumni network on Discord, where job listings, peer networking opportunities, open-source projects, and new tech resources are shared continuously.",
  },
];

export default function Home() {
  const [activeWeek, setActiveWeek] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Auto-scroll testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Navbar />

      {/* Grid Background Inspiration from poster */}
      <div className="relative min-h-screen bg-[#0A0F2C] overflow-hidden pt-28">
        {/* Subtle grid layout overlays */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"
        />
        
        {/* Colorful gradient blobs */}
        <div className="absolute top-20 right-10 w-[600px] h-[600px] rounded-full bg-brand-primary/10 blur-[150px] pointer-events-none" />
        <div className="absolute top-1/3 left-10 w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-20 right-1/4 w-[600px] h-[600px] rounded-full bg-brand-accent/5 blur-[150px] pointer-events-none" />

        {/* 1. Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Side */}
            <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
              {/* Tagline */}
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-wider text-brand-accent uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Build. Deploy. Scale.</span>
              </div>
              
              {/* Heading */}
              <div className="space-y-4">
                <h1 className="font-sora font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight">
                  Become a <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-yellow-400 to-indigo-400">Full Stack Developer</span> with 64xEngineers
                </h1>
                <p className="text-lg md:text-xl text-brand-muted font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Learn by building production-ready applications with our community-driven cohort. Master architecture, containerization, and cloud deployment.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/cohort"
                  className="flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-accent text-[#0A0F2C] font-sora font-bold text-base hover:scale-105 shadow-[0_0_25px_rgba(255,230,0,0.2)] hover:shadow-[0_0_30px_rgba(255,230,0,0.35)] transition-all duration-300"
                >
                  <span>Enroll in Cohort</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="https://discord.com/invite/Z8Q8e8FCJe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-4 rounded-xl bg-[#151B48]/50 border border-white/10 text-white font-medium hover:bg-[#151B48]/80 hover:border-white/20 transition-all"
                >
                   <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                     <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                   </svg>
                  <span>Join Community</span>
                </a>
              </div>
            </div>

            {/* Right Side - Coding terminal illustration */}
            <div className="lg:col-span-6 w-full">
              <CodingTerminal />
            </div>
          </div>
        </section>

        {/* 2. Community Stats */}
        <section className="border-y border-white/5 bg-[#151B48]/20 backdrop-blur-sm relative z-10 py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <p className="font-sora font-extrabold text-3xl sm:text-5xl text-brand-accent">500+</p>
                <p className="text-sm font-geist text-brand-muted tracking-wider uppercase">Community Members</p>
              </div>
              <div className="space-y-2">
                <p className="font-sora font-extrabold text-3xl sm:text-5xl text-white">20+</p>
                <p className="text-sm font-geist text-brand-muted tracking-wider uppercase">Real Projects Built</p>
              </div>
              <div className="space-y-2">
                <p className="font-sora font-extrabold text-3xl sm:text-5xl text-indigo-400">12 Weeks</p>
                <p className="text-sm font-geist text-brand-muted tracking-wider uppercase">Intensive Training</p>
              </div>
              <div className="space-y-2">
                <p className="font-sora font-extrabold text-3xl sm:text-5xl text-emerald-400">100%</p>
                <p className="text-sm font-geist text-brand-muted tracking-wider uppercase">Project-Based</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Why 64xEngineers */}
        <section className="max-w-7xl mx-auto px-6 py-32 relative z-10">
          <div className="text-center space-y-4 mb-20">
            <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              Why Learn with 64xEngineers?
            </h2>
            <p className="text-brand-muted font-geist text-lg max-w-xl mx-auto">
              Our core values are engineered around helping you grow from code concepts to robust deployments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_US.map((item, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl border border-white/5 bg-[#151B48]/30 hover:bg-[#151B48]/50 p-8 transition-all hover:-translate-y-1 hover:border-white/10"
              >
                {/* Glow behind icon */}
                <div className="absolute top-8 left-8 w-12 h-12 bg-white/5 rounded-full blur-xl group-hover:bg-brand-primary/10 transition-colors" />
                
                <div className="relative z-10 space-y-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-sora font-semibold text-lg text-white group-hover:text-brand-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. What You'll Learn - Infinite Marquee */}
        <section className="py-24 border-y border-white/5 bg-[#151B48]/10 overflow-hidden relative z-10">
          <div className="max-w-7xl mx-auto px-6 mb-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="font-sora font-extrabold text-2xl sm:text-4xl text-white">
                  Modern Stack for Real-World Development
                </h2>
                <p className="text-brand-muted text-sm mt-2">
                  Heavily curated industry-proven tech stack to make you career ready.
                </p>
              </div>
              <div className="flex items-center space-x-2 text-xs font-semibold text-brand-accent tracking-widest uppercase">
                <Code className="w-4 h-4" />
                <span>100% Practical Tools</span>
              </div>
            </div>
          </div>

          {/* Scrolling Container */}
          <div className="relative flex overflow-x-hidden py-4 border-y border-white/[0.03] bg-black/20">
            <div className="animate-infinite-scroll flex space-x-8 whitespace-nowrap min-w-full">
              {TECH_STACK.concat(TECH_STACK).map((tech, idx) => (
                <div
                  key={idx}
                  className={`inline-flex items-center px-6 py-3 rounded-full border text-sm font-medium tracking-wide shadow-md ${tech.color}`}
                >
                  <span className="w-2 h-2 rounded-full bg-current mr-3 animate-pulse" />
                  {tech.name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Cohort Roadmap */}
        <section className="max-w-5xl mx-auto px-6 py-32 relative z-10">
          <div className="text-center space-y-4 mb-20">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-brand-muted">
              <span>Timeline Curriculum</span>
            </div>
            <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white">
              The 12-Week Builder Roadmap
            </h2>
            <p className="text-brand-muted text-base max-w-lg mx-auto">
              From programming foundations to writing enterprise-scale backend APIs, containerization, and AWS architecture.
            </p>
          </div>

          {/* Interactive timeline layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Week List Selector */}
            <div className="md:col-span-4 space-y-2 max-h-[500px] overflow-y-auto pr-2">
              {ROADMAP.map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveWeek(idx)}
                  className={`w-full text-left px-5 py-4 rounded-xl border transition-all flex items-center justify-between ${
                    activeWeek === idx
                      ? "bg-brand-primary border-brand-primary text-white shadow-lg"
                      : "bg-[#151B48]/30 border-white/5 text-brand-muted hover:border-white/10 hover:text-white"
                  }`}
                >
                  <div>
                    <p className={`text-[10px] uppercase font-geist tracking-widest ${activeWeek === idx ? "text-brand-accent" : "text-brand-muted"}`}>
                      {step.week}
                    </p>
                    <h3 className="font-sora font-semibold text-sm mt-1">{step.title}</h3>
                  </div>
                  <ChevronDown className={`w-4 h-4 transform transition-transform ${activeWeek === idx ? "-rotate-90" : ""}`} />
                </button>
              ))}
            </div>

            {/* Week Detail Display Card */}
            <div className="md:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWeek}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl border border-white/10 bg-[#151B48]/40 p-8 md:p-10 space-y-8 backdrop-blur-md shadow-2xl relative overflow-hidden"
                >
                  {/* Decorative Glow */}
                  <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />

                  <div className="space-y-4">
                    <span className="px-3.5 py-1.5 rounded-full bg-brand-accent/15 border border-brand-accent/25 text-xs font-bold font-sora text-brand-accent">
                      Curriculum Timeline • {ROADMAP[activeWeek].week}
                    </span>
                    <h3 className="font-sora font-extrabold text-2xl sm:text-3xl text-white">
                      {ROADMAP[activeWeek].title}
                    </h3>
                    <p className="text-brand-muted leading-relaxed text-base font-light">
                      {ROADMAP[activeWeek].description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-sora font-semibold text-sm text-white uppercase tracking-wider">
                      Key Outcomes & Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2.5">
                      {ROADMAP[activeWeek].skills.map((skill, idx) => (
                        <div
                          key={idx}
                          className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-white"
                        >
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Callout */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start space-x-3 text-sm text-brand-muted">
                    <BookOpen className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                    <p>
                      Each module includes structured weekend live projects, assignments, and detailed Pull Request code reviews.
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 6. Community Section (Main Focus) */}
        <section className="max-w-7xl mx-auto px-6 py-32 relative z-10 border-t border-white/5">
          <div className="text-center space-y-4 mb-20">
            <span className="px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-300 uppercase tracking-widest">
              More Than a Course. A Community.
            </span>
            <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              Built on Collaborative Learning
            </h2>
            <p className="text-brand-muted text-base max-w-xl mx-auto">
              Our community is the core engine of growth. Learn, discuss, get feedback, and build software side-by-side with peers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COMMUNITY_CARDS.map((card, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl border border-white/5 bg-[#151B48]/30 hover:bg-[#151B48]/50 p-8 transition-all duration-300 hover:border-white/15"
              >
                {/* Visual Glass Glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent rounded-2xl pointer-events-none" />
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent bg-brand-accent/10 px-2.5 py-1 rounded-md">
                      {card.badge}
                    </span>
                    <span className="text-xs text-brand-muted font-geist font-medium">{card.meta}</span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-sora font-bold text-lg text-white group-hover:text-brand-accent transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  {/* Simulated interface mockups inside community cards */}
                  {card.title === "Asynchronous Code Reviews" && (
                    <div className="p-3 rounded-lg bg-black/40 border border-white/5 font-mono text-[10px] space-y-1.5 text-brand-muted">
                      <div className="flex items-center justify-between border-b border-white/5 pb-1">
                        <span className="text-indigo-400">PR #24: Auth Middleware</span>
                        <span className="text-green-400">Review Approved</span>
                      </div>
                      <p className="text-white/80">Mentor (kunal_dev): &quot;Nice work handling jwt edge cases. Clean code.&quot;</p>
                    </div>
                  )}

                  {card.title === "Discord Server" && (
                    <div className="p-3 rounded-lg bg-black/40 border border-white/5 font-mono text-[10px] space-y-1 text-brand-muted">
                      <div className="flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-white">General Chat:</span>
                      </div>
                      <p className="text-brand-muted">&quot;How did you resolve the docker networking error in step 3?&quot;</p>
                      <p className="text-brand-accent">&quot;Check the bridge settings, just pushed fix to GitHub!&quot;</p>
                    </div>
                  )}

                  {card.title === "Structured Study Groups" && (
                    <div className="flex items-center -space-x-2 overflow-hidden">
                      {[1, 2, 3, 4].map((num) => (
                        <div
                          key={num}
                          className="inline-block h-6 w-6 rounded-full ring-2 ring-[#0A0F2C] bg-[#151B48] flex items-center justify-center text-[9px] font-bold text-white border border-white/10"
                        >
                          U{num}
                        </div>
                      ))}
                      <span className="text-[10px] text-brand-muted ml-3">+4 active study rooms</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Projects Section */}
        <section className="max-w-7xl mx-auto px-6 py-32 relative z-10 border-t border-white/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-20">
            <div>
              <span className="text-xs font-semibold text-brand-accent tracking-widest uppercase">
                Learning by Building
              </span>
              <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white tracking-tight mt-2">
                Student Projects Portfolio
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center space-x-2 text-sm font-medium text-brand-muted hover:text-white transition-colors group"
            >
              <span>Explore All Projects</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((proj, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl border border-white/5 bg-[#151B48]/30 hover:bg-[#151B48]/50 overflow-hidden transition-all duration-300 hover:border-white/15"
              >
                {/* Border glowing gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/0 via-brand-primary/0 to-brand-accent/0 group-hover:from-brand-primary/5 group-hover:to-brand-accent/5 transition-all duration-500 pointer-events-none" />

                <div className="p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                      {proj.icon}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                      proj.difficulty === "Advanced"
                        ? "text-red-400 bg-red-500/10 border border-red-500/20"
                        : "text-amber-400 bg-amber-500/10 border border-amber-500/20"
                    }`}>
                      {proj.difficulty}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-sora font-bold text-lg text-white group-hover:text-brand-accent transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed min-h-[60px]">
                      {proj.description}
                    </p>
                  </div>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-medium font-mono px-2 py-0.5 rounded bg-white/5 border border-white/5 text-white/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Testimonials Section */}
        <section className="py-32 border-t border-white/5 bg-black/20 relative z-10">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center space-y-4 mb-20">
              <span className="text-xs font-semibold text-indigo-400 tracking-widest uppercase">
                Success Stories
              </span>
              <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
                Loved by Builders
              </h2>
            </div>

            {/* Carousel display */}
            <div className="relative rounded-3xl border border-white/10 bg-[#151B48]/30 p-8 md:p-12 backdrop-blur-md shadow-2xl">
              <div className="absolute top-8 left-8 text-6xl text-white/5 font-serif select-none pointer-events-none">
                &ldquo;
              </div>

              <div className="relative z-10 space-y-8">
                {/* Quote */}
                <p className="text-lg md:text-xl text-brand-muted font-light leading-relaxed italic">
                  &quot;{TESTIMONIALS[activeTestimonial].quote}&quot;
                </p>

                {/* Profile info */}
                <div className="flex items-center justify-between border-t border-white/5 pt-6">
                  <div className="flex items-center space-x-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={TESTIMONIALS[activeTestimonial].avatar}
                      alt={TESTIMONIALS[activeTestimonial].name}
                      className="w-12 h-12 rounded-full object-cover border border-white/20"
                    />
                    <div>
                      <h4 className="font-sora font-bold text-white text-base">
                        {TESTIMONIALS[activeTestimonial].name}
                      </h4>
                      <p className="text-xs text-brand-muted mt-0.5">
                        {TESTIMONIALS[activeTestimonial].role}
                      </p>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1">
                    {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-brand-accent text-brand-accent" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Slider Dots */}
            <div className="flex items-center justify-center space-x-2 mt-8">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    activeTestimonial === idx ? "bg-brand-accent w-6" : "bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 9. FAQ Section */}
        <section className="max-w-4xl mx-auto px-6 py-32 relative z-10 border-t border-white/5">
          <div className="text-center space-y-4 mb-20">
            <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-brand-muted text-base max-w-md mx-auto">
              Got code questions? We have answers to help you navigate our learning models.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-white/5 bg-[#151B48]/30 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left transition-colors hover:bg-white/[0.02]"
                  >
                    <span className="font-sora font-semibold text-base text-white">
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-brand-muted transform transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 border-t border-white/5 text-sm text-brand-muted leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* 10. Final CTA */}
        <section className="max-w-6xl mx-auto px-6 py-20 relative z-10 mb-20">
          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#151B48]/80 to-[#0A0F2C]/80 px-8 py-16 md:p-20 text-center overflow-hidden shadow-2xl">
            {/* Soft grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-primary/10 blur-[120px] pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-8">
              <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white leading-tight">
                Ready to build production-ready applications?
              </h2>
              <p className="text-brand-muted text-base sm:text-lg font-light leading-relaxed">
                Join our 12-week intensive cohort. Learn from code basics to advanced docker containerization and EC2 cloud deployment.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/cohort"
                  className="flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-accent text-[#0A0F2C] font-sora font-bold text-base hover:scale-105 shadow-[0_0_20px_rgba(255,230,0,0.2)] transition-all"
                >
                  <span>Enroll in Cohort</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="https://discord.com/invite/Z8Q8e8FCJe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all"
                >
                  <span>Join our Discord</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
