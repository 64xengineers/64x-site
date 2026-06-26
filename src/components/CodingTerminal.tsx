"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, FileCode, Server, Cpu, Database, Cloud } from "lucide-react";

interface Tab {
  name: string;
  lang: string;
  icon: React.ReactNode;
  content: string;
}

const TABS: Tab[] = [
  {
    name: "route.ts",
    lang: "typescript",
    icon: <FileCode className="w-4 h-4 text-blue-400" />,
    content: `import { NextResponse } from 'next/server';

export async function GET() {
  const cohort = {
    name: '64xEngineers Full Stack',
    duration: '12 Weeks',
    curriculum: 'Project-Based',
    community: '500+ Builders'
  };

  return NextResponse.json({
    status: 'Ready. Build. Deploy. Scale.',
    cohort
  });
}`
  },
  {
    name: "app.controller.ts",
    lang: "typescript",
    icon: <Server className="w-4 h-4 text-red-400" />,
    content: `import { Controller, Get } from '@nestjs/common';

@Controller('cohort')
export class AppController {
  @Get('info')
  getCohortInfo() {
    return {
      learningByBuilding: true,
      mentorship: 'Weekly Code Reviews',
      techStack: ['Next.js', 'NestJS', 'Docker', 'AWS'],
      whatsapp: 'Active Study Groups'
    };
  }
}`
  },
  {
    name: "Dockerfile",
    lang: "dockerfile",
    icon: <Cpu className="w-4 h-4 text-cyan-400" />,
    content: `FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]`
  }
];

export default function CodingTerminal() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Background Soft Glows */}
      <div className="absolute -top-12 -left-12 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />

      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-6 -right-6 z-20 flex items-center justify-center w-12 h-12 rounded-xl bg-[#151B48]/90 border border-white/10 shadow-[0_0_20px_rgba(255,230,0,0.1)]"
      >
        <span className="text-xs font-bold text-brand-accent">Next</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 -left-8 z-20 flex items-center justify-center w-10 h-10 rounded-xl bg-[#151B48]/90 border border-white/10 shadow-lg"
      >
        <Server className="w-5 h-5 text-red-500" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-16 -right-6 z-20 flex items-center justify-center w-12 h-12 rounded-xl bg-[#151B48]/90 border border-white/10 shadow-lg"
      >
        <Cpu className="w-6 h-6 text-cyan-400" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-6 left-1/4 z-20 flex items-center justify-center w-10 h-10 rounded-xl bg-[#151B48]/90 border border-white/10 shadow-lg"
      >
        <Database className="w-5 h-5 text-indigo-400" />
      </motion.div>

      {/* Main Terminal Window */}
      <div className="relative rounded-2xl border border-white/10 bg-[#0A0F2C]/90 shadow-2xl backdrop-blur-xl overflow-hidden">
        {/* IDE Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#151B48]/40 border-b border-white/5">
          {/* Traffic Lights */}
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          {/* Tab Selector */}
          <div className="flex items-center space-x-2">
            {TABS.map((tab, idx) => (
              <button
                key={tab.name}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === idx
                    ? "bg-white/5 text-white border border-white/10 shadow-inner"
                    : "text-brand-muted hover:text-white"
                }`}
              >
                {tab.icon}
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
          {/* Right actions */}
          <div className="w-12" />
        </div>

        {/* Code Content */}
        <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto min-h-[220px] max-h-[300px] text-brand-muted">
          <pre>
            {TABS[activeTab].content.split("\n").map((line, idx) => {
              // Simple mockup syntax coloring logic
              let coloredLine = (
                <span className="text-brand-muted">{line}</span>
              );

              if (line.startsWith("import") || line.startsWith("export") || line.startsWith("const") || line.startsWith("return")) {
                coloredLine = (
                  <span>
                    <span className="text-indigo-400">{line.split(" ")[0]}</span>{" "}
                    {line.substring(line.indexOf(" ") + 1)}
                  </span>
                );
              } else if (line.startsWith("FROM") || line.startsWith("WORKDIR") || line.startsWith("COPY") || line.startsWith("RUN") || line.startsWith("EXPOSE") || line.startsWith("CMD")) {
                coloredLine = (
                  <span>
                    <span className="text-cyan-400">{line.split(" ")[0]}</span>{" "}
                    {line.substring(line.indexOf(" ") + 1)}
                  </span>
                );
              } else if (line.trim().startsWith("@")) {
                coloredLine = <span className="text-brand-accent">{line}</span>;
              }

              return (
                <div key={idx} className="flex">
                  <span className="w-8 text-white/20 select-none text-right pr-4 text-xs">
                    {idx + 1}
                  </span>
                  <code className="text-white/90">{coloredLine}</code>
                </div>
              );
            })}
          </pre>
        </div>

        {/* Simulated Terminal Output */}
        <div className="border-t border-white/5 bg-black/40 p-4 font-mono text-xs">
          <div className="flex items-center space-x-2 text-brand-muted mb-2">
            <Terminal className="w-3.5 h-3.5" />
            <span>Terminal</span>
          </div>
          <div className="space-y-1 text-green-400">
            <p className="text-brand-muted">$ npm run dev</p>
            <p className="text-indigo-400">▲ Next.js 15.0.0-canary (using App Router)</p>
            <p className="text-brand-muted">- Local: http://localhost:3000</p>
            <p className="text-brand-muted">- Environments loaded from .env.local</p>
            <p className="text-white">✓ Compiled /api/cohort in 840ms (112 modules)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
