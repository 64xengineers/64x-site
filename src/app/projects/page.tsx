"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Star, Layers, X, Cpu, Search, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Project {
  id: string;
  title: string;
  category: "next" | "nestjs" | "database" | "ops";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  fullDetails: string;
  stack: string[];
  features: string[];
  architecture: string[];
  stars: number;
}

const ALL_PROJECTS: Project[] = [
  {
    id: "1",
    title: "Realtime Chat Platform",
    category: "next",
    difficulty: "Advanced",
    description: "A chat engine supporting custom channels, status indicators, typing actions, and media uploads.",
    fullDetails: "A complete slack/discord-like web app using WebSockets for bidirectional communication. Features message archiving, redis adapter for scalable socket distribution, and postgreSQL for relational message stores.",
    stack: ["Next.js", "Socket.io", "Redis", "PostgreSQL", "Tailwind CSS"],
    features: ["Bi-directional channels", "Typing indicator notifications", "Unread messages counts", "Redis caching adapters"],
    architecture: ["Next.js App Client", "Express/Socket.io Server", "Redis Cache Adapter", "PostgreSQL Storage"],
    stars: 84,
  },
  {
    id: "2",
    title: "SaaS Analytics Dashboard",
    category: "next",
    difficulty: "Intermediate",
    description: "A business dashboard showing subscription metrics, data charts, usage thresholds, and custom stripe payment integrations.",
    fullDetails: "A template SaaS layout parsing metrics (MRR, churn, ARR) and projecting them on responsive charts. Fully integrated with Stripe billing webhooks, letting users sign up, upgrade plans, and secure content gates.",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Chart.js", "Stripe API"],
    features: ["Stripe Webhooks listener", "Interactive metrics charts", "Role-based page blocks", "Database migrations"],
    architecture: ["Next.js Frontend / Server Actions", "Prisma ORM Client", "PostgreSQL DB", "Stripe API Portal"],
    stars: 62,
  },
  {
    id: "3",
    title: "Collab Task Manager",
    category: "nestjs",
    difficulty: "Intermediate",
    description: "A drag-and-drop collaborative Kanban board supporting notifications, comment sections, and real-time updates.",
    fullDetails: "A modular, scalable task board server built with NestJS injecting custom database repositories, validating structures with DTOs, and pushing board updates to open sockets.",
    stack: ["React", "NestJS", "WebSockets", "MongoDB", "Mongoose"],
    features: ["Drag and drop lists", "Simultaneous user edits", "Modular dependency injection", "DTO requests validations"],
    architecture: ["React Client Dashboard", "NestJS Module Controller", "Mongoose DB Schema", "WebSocket Gateways"],
    stars: 48,
  },
  {
    id: "4",
    title: "AI Chat Assistant (RAG)",
    category: "nestjs",
    difficulty: "Advanced",
    description: "An AI system utilizing RAG (Retrieval-Augmented Generation) to search uploaded PDFs and answer prompts intelligently.",
    fullDetails: "A document intelligence portal using vector databases to query PDF segments. Matches user inputs with context chunks and feeds them to OpenAI models to yield highly accurate local answers.",
    stack: ["Next.js", "OpenAI API", "Vector DB", "NestJS", "Node.js"],
    features: ["PDF text extractors", "Vector index embeddings", "RAG query prompts", "API streaming responses"],
    architecture: ["Next.js UI Front", "NestJS Vector Controller", "Pinecone Vector Indexes", "OpenAI Completions API"],
    stars: 105,
  },
  {
    id: "5",
    title: "Full Stack E-Commerce",
    category: "nestjs",
    difficulty: "Advanced",
    description: "An online store featuring item filtering, shopping carts, search, coupon codes, and a comprehensive admin backend.",
    fullDetails: "An enterprise-grade shopping cart backend validating coupons, updating transaction states, indexing database queries, and managing complex product catalogs.",
    stack: ["NestJS", "MongoDB", "TypeScript", "React", "JWT Auth"],
    features: ["Product search filters", "Coupon validation logic", "Hashed session credentials", "Admin dashboard views"],
    architecture: ["React Store Client", "NestJS Auth / Cart API", "Mongoose Catalog DB", "JWT validation middleware"],
    stars: 92,
  },
  {
    id: "6",
    title: "Cloud Infrastructure Setup",
    category: "ops",
    difficulty: "Advanced",
    description: "A CI/CD deployment blueprint setting up load balancers, EC2 targets, Nginx proxies, and custom Docker container runs.",
    fullDetails: "A devops pipeline orchestrating production deployments. Automatically runs ESLint checks, tests suites, creates optimized multi-stage docker runs, and registers ssl certificates on Nginx proxies.",
    stack: ["Docker", "GitHub Actions", "Nginx", "AWS EC2", "SSL Let's Encrypt"],
    features: ["Multi-stage Dockerfiles", "GitHub Action triggers", "Nginx reverse routing", "Automatic SSL configurations"],
    architecture: ["GitHub Repository Pull", "Actions build runner", "Docker Hub registry", "AWS EC2 instance / Nginx proxy"],
    stars: 118,
  },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState<"all" | "next" | "nestjs" | "database" | "ops">("all");
  const [selectedProj, setSelectedProj] = useState<Project | null>(null);

  const filteredProjects = ALL_PROJECTS.filter((p) => {
    if (filter === "all") return true;
    return p.category === filter;
  });

  return (
    <>
      <Navbar />

      <div className="relative min-h-screen bg-[#0A0F2C] overflow-hidden pt-28 pb-20">
        {/* Grid Backdrop */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"
        />

        {/* Glows */}
        <div className="absolute top-20 right-10 w-[500px] h-[500px] rounded-full bg-brand-primary/10 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-[500px] h-[500px] rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 py-12 relative z-10 space-y-16">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#151B48]/55 border border-white/10 text-xs font-semibold text-brand-accent uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Building Real Software</span>
            </div>
            <h1 className="font-sora font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
              Cohort Projects Showcase
            </h1>
            <p className="text-brand-muted text-base">
              These are actual projects built, containerized, and deployed by our students during the 12-week Full Stack Cohort.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: "all", label: "All Projects" },
              { id: "next", label: "Next.js / Frontend" },
              { id: "nestjs", label: "NestJS / Backend" },
              { id: "ops", label: "DevOps & Cloud" },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id as any)}
                className={`px-5 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                  filter === btn.id
                    ? "bg-brand-primary border-brand-primary text-white"
                    : "bg-[#151B48]/30 border-white/5 text-brand-muted hover:border-white/10 hover:text-white"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj) => (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedProj(proj)}
                  className="group relative rounded-2xl border border-white/5 bg-[#151B48]/30 hover:bg-[#151B48]/50 p-6 space-y-6 transition-all duration-300 hover:border-white/15 cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        proj.difficulty === "Advanced"
                          ? "text-red-400 bg-red-500/10 border border-red-500/20"
                          : "text-amber-400 bg-amber-500/10 border border-amber-500/20"
                      }`}>
                        {proj.difficulty}
                      </span>
                      <div className="flex items-center space-x-1 text-xs text-brand-muted">
                        <Star className="w-3.5 h-3.5 fill-current text-brand-accent" />
                        <span className="font-mono">{proj.stars}</span>
                      </div>
                    </div>
                    <h3 className="font-sora font-bold text-xl text-white group-hover:text-brand-accent transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/5">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[9px] font-medium font-mono px-2 py-0.5 rounded bg-white/5 border border-white/5 text-white/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center text-xs font-semibold text-indigo-400 group-hover:text-white transition-colors">
                      <span>View Architecture Details</span>
                      <Globe className="w-3.5 h-3.5 ml-1" />
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedProj && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl rounded-2xl border border-white/10 bg-[#151B48]/95 p-6 md:p-8 space-y-6 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProj(null)}
                className="absolute top-4 right-4 p-2 rounded-lg text-brand-muted hover:text-white hover:bg-white/5 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent bg-brand-accent/15 px-2.5 py-1 rounded-md">
                  {selectedProj.difficulty} Level Project
                </span>
                <h2 className="font-sora font-extrabold text-2xl md:text-3xl text-white">
                  {selectedProj.title}
                </h2>
                <p className="text-brand-muted text-sm leading-relaxed">
                  {selectedProj.fullDetails}
                </p>
              </div>

              {/* Stack and features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-sora font-bold text-xs text-white uppercase tracking-wider">
                    Features Built
                  </h3>
                  <ul className="space-y-2">
                    {selectedProj.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-xs text-brand-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="font-sora font-bold text-xs text-white uppercase tracking-wider">
                    Architecture Layers
                  </h3>
                  <ul className="space-y-2">
                    {selectedProj.architecture.map((layer, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-xs text-brand-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        <span>{layer}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies */}
              <div className="space-y-2 border-t border-white/5 pt-4">
                <h3 className="font-sora font-bold text-xs text-white uppercase tracking-wider">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-medium font-mono px-2 py-0.5 rounded bg-white/5 border border-white/5 text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex items-center space-x-4 pt-4 border-t border-white/5">
                <a
                  href="https://github.com/64xengineers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all text-xs"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  <span>View Source Repository</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
