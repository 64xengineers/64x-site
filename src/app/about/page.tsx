"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, BookOpen, Users, GitBranch, ShieldCheck, Heart, Sparkles, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";


const VALUES = [
  {
    title: "Learning by Building",
    description: "Theoretical lectures are easily forgotten. Writing Dockerfiles, debugging relational database tables, and deploying AWS EC2 configurations stick with you forever.",
    icon: <BookOpen className="w-6 h-6 text-brand-accent" />,
  },
  {
    title: "Community First",
    description: "Isolation kills learning. We organize structured study squads, active Slack/Discord chats, and peer reviews so you grow side-by-side.",
    icon: <Users className="w-6 h-6 text-indigo-400" />,
  },
  {
    title: "Open Source Mindset",
    description: "We encourage building code in public. Pushing code repositories, contributing to packages, and documenting details build a stellar engineering portfolio.",
    icon: <GitBranch className="w-6 h-6 text-emerald-400" />,
  },
  {
    title: "Industry Standard Practices",
    description: "We do not write toys. You will practice continuous integration pipelines (CI/CD), implement automated ESLint lints, write unit tests, and secure routers.",
    icon: <ShieldCheck className="w-6 h-6 text-purple-400" />,
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <div className="relative min-h-screen bg-[#0A0F2C] overflow-hidden pt-28 pb-20">
        {/* Grid Background */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"
        />

        {/* Glows */}
        <div className="absolute top-20 right-10 w-[500px] h-[500px] rounded-full bg-brand-primary/10 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-[500px] h-[500px] rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 py-12 relative z-10 space-y-24">
          
          {/* Mission Header */}
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#151B48]/55 border border-white/10 text-xs font-semibold text-brand-accent uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Philosophy</span>
            </div>
            <h1 className="font-sora font-extrabold text-4xl sm:text-6xl text-white tracking-tight">
              Bridging the gap between <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-yellow-400 to-indigo-400">
                coding & production.
              </span>
            </h1>
            <p className="text-brand-muted text-lg font-light leading-relaxed">
              64xEngineers was founded with a single mission: to transform learners into self-sufficient software developers. We replace abstract lectures with interactive code repositories and production cloud deployments.
            </p>
          </div>

          {/* Story Section */}
          <div className="rounded-3xl border border-white/10 bg-[#151B48]/20 p-8 md:p-12 space-y-6 backdrop-blur-md">
            <h2 className="font-sora font-bold text-2xl md:text-3xl text-white">
              Why 64x?
            </h2>
            <div className="space-y-4 text-brand-muted text-sm md:text-base leading-relaxed font-light">
              <p>
                The number <span className="font-semibold text-white">64</span> is iconic in computing. From 64-bit microprocessors handling high data streams, to memory sizes scaling exponentially. It represents performance, scaling, and precision.
              </p>
              <p>
                At 64xEngineers, we aim to accelerate your learning curve by a factor of 64. Instead of writing simple frontend interfaces in isolation, you learn how frontend client layers communicate with containerized backend servers, structure indexing inside relational databases, and automatically deploy code via GitHub Actions to cloud environments.
              </p>
            </div>
          </div>

          {/* Values Grid */}
          <div className="space-y-12">
            <div className="text-center space-y-3">
              <h2 className="font-sora font-extrabold text-3xl text-white">
                Our Core Values
              </h2>
              <p className="text-brand-muted text-sm max-w-sm mx-auto">
                These design rules drive our curriculum and community syncs every single day.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {VALUES.map((val, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/5 bg-[#151B48]/30 p-8 space-y-6 hover:border-white/10 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {val.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-sora font-bold text-lg text-white">
                      {val.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center p-8 rounded-2xl border border-white/5 bg-gradient-to-r from-brand-primary/10 to-transparent flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-left space-y-2">
              <h3 className="font-sora font-semibold text-lg text-white">
                Want to build with us?
              </h3>
              <p className="text-xs text-brand-muted">
                Join our Discord community or waitlist for the upcoming Full Stack Development cohort.
              </p>
            </div>

            <div className="flex items-center space-x-4">
              <Link
                href="/cohort"
                className="px-6 py-3 rounded-xl bg-brand-accent text-[#0A0F2C] font-sora font-bold text-xs hover:scale-105 transition-all shadow-lg"
              >
                Enroll Now
              </Link>
              <a
                href="https://discord.com/invite/Z8Q8e8FCJe"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all text-xs"
              >
                Join Discord
              </a>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}
