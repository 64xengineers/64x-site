"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users, MessageSquare, Flame, CheckCircle, ArrowRight, Calendar, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const COMMUNITY_ACTIVITIES = [
  {
    title: "Weekend Hackathons",
    description: "Every month, builders form teams to build prototype applications in 48 hours. Winners showcase projects to industry leaders and receive cool swags.",
    metric: "12+ Teams participating monthly",
    color: "from-amber-400 to-orange-500",
  },
  {
    title: "Weekly Code Reviews",
    description: "Submit your code via GitHub Pull Requests. Learn professional codebase structures, clean styling practices, and error-handling from our tech leads.",
    metric: "150+ Pull Requests merged",
    color: "from-blue-400 to-indigo-500",
  },
  {
    title: "Interactive Study Rooms",
    description: "Form lasting peer relationships. Collaborate on course assignments and solve coding exercises synchronously in our structured voice study rooms.",
    metric: "4-5 builders per study room",
    color: "from-emerald-400 to-teal-500",
  },
  {
    title: "Career Sync Sessions",
    description: "Weekly guest lectures from engineering managers and tech leads on resume drafting, systems design, and mock interviews.",
    metric: "Hosted by senior FAANG developers",
    color: "from-purple-400 to-pink-500",
  },
];

const LEADERBOARD = [
  { rank: 1, name: "Aman Gupta", projects: 8, reviews: 42, score: 980, avatar: "A" },
  { rank: 2, name: "Sneha Rao", projects: 7, reviews: 36, score: 875, avatar: "S" },
  { rank: 3, name: "Rahul Deshmukh", projects: 6, reviews: 31, score: 790, avatar: "R" },
  { rank: 4, name: "Vikram Sethi", projects: 6, reviews: 24, score: 710, avatar: "V" },
  { rank: 5, name: "Pooja Mehta", projects: 5, reviews: 28, score: 685, avatar: "P" },
];

export default function CommunityPage() {
  return (
    <>
      <Navbar />

      <div className="relative min-h-screen bg-[#0A0F2C] overflow-hidden pt-28 pb-20">
        {/* Grid Overlay */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"
        />

        {/* Glow Effects */}
        <div className="absolute top-20 right-10 w-[500px] h-[500px] rounded-full bg-brand-primary/10 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-[500px] h-[500px] rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 py-12 relative z-10 space-y-24">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#151B48]/55 border border-white/10 text-xs font-semibold text-brand-accent uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Connect. Build. Share.</span>
            </div>
            <h1 className="font-sora font-extrabold text-4xl sm:text-6xl text-white tracking-tight">
              More than a course. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-yellow-400 to-indigo-400">
                A community of builders.
              </span>
            </h1>
            <p className="text-brand-muted text-lg font-light leading-relaxed">
              We believe coding is a collaborative craft. 64xEngineers is designed to help you meet co-founders, coding partners, and lifelong engineering friends.
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="https://discord.com/invite/Z8Q8e8FCJe"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-brand-accent text-[#0A0F2C] font-sora font-bold text-sm hover:scale-105 transition-all shadow-lg"
              >
                Join Discord
              </a>
              <a
                href="https://chat.whatsapp.com/GXxBZKr9cIlGPEaeiszZLp"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all"
              >
                Join WhatsApp Group
              </a>
            </div>
          </div>

          {/* Activities Grid */}
          <div className="space-y-12">
            <h2 className="font-sora font-extrabold text-2xl sm:text-4xl text-center text-white">
              What Happens in the Community?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {COMMUNITY_ACTIVITIES.map((activity, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/5 bg-[#151B48]/30 p-8 space-y-6 hover:border-white/10 transition-all group"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <h3 className="font-sora font-bold text-xl text-white group-hover:text-brand-accent transition-colors">
                      {activity.title}
                    </h3>
                    <span className="text-xs font-semibold text-brand-muted bg-white/5 px-3 py-1 rounded-full">
                      {activity.metric}
                    </span>
                  </div>
                  <p className="text-brand-muted text-sm leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard and Discord Integration */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Leaderboard */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h2 className="font-sora font-extrabold text-2xl sm:text-3xl text-white">
                  Active Builders Leaderboard
                </h2>
                <p className="text-brand-muted text-sm mt-1">
                  Earn points by completing code syncs, submitting reviews, and merging Pull Requests.
                </p>
              </div>

              <div className="rounded-2xl border border-white/5 bg-[#151B48]/20 overflow-hidden divide-y divide-white/5">
                {LEADERBOARD.map((user) => (
                  <div
                    key={user.rank}
                    className="flex items-center justify-between p-4 px-6 hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <span className={`font-mono text-sm font-bold w-6 ${
                        user.rank === 1 ? "text-brand-accent" : user.rank === 2 ? "text-indigo-400" : "text-brand-muted"
                      }`}>
                        #{user.rank}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-brand-primary/20 border border-brand-primary/30 flex items-center justify-center font-bold text-white text-xs">
                        {user.avatar}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white">{user.name}</h4>
                        <p className="text-[10px] text-brand-muted mt-0.5">
                          {user.projects} Projects • {user.reviews} Reviews Done
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1.5 text-brand-accent">
                      <Flame className="w-4 h-4 fill-current" />
                      <span className="font-mono text-sm font-bold">{user.score} pts</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated Live Discord Thread */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h2 className="font-sora font-extrabold text-2xl sm:text-3xl text-white">
                  Live in #general-chat
                </h2>
                <p className="text-brand-muted text-sm mt-1">
                  Get instant feedback from peers and mentors at any hour.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 space-y-6 font-sans">
                {/* Chat message 1 */}
                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center font-bold text-white text-xs flex-shrink-0">
                    JD
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-white">Jatin Dev</span>
                      <span className="text-[10px] text-brand-muted">10:42 AM</span>
                    </div>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      Just finished refactoring the PostgreSQL indexing for the SaaS analytics assignment. Query latency went from 80ms down to 4ms!
                    </p>
                  </div>
                </div>

                {/* Chat message 2 (Mentor response) */}
                <div className="flex items-start space-x-3.5 bg-brand-primary/5 border border-brand-primary/10 rounded-xl p-3.5">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white text-xs flex-shrink-0">
                    M
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-brand-accent">Kunal (Tech Lead)</span>
                      <span className="text-[10px] bg-brand-accent/15 text-brand-accent px-1.5 py-0.5 rounded text-[8px] font-bold uppercase">
                        Mentor
                      </span>
                      <span className="text-[10px] text-brand-muted">10:45 AM</span>
                    </div>
                    <p className="text-sm text-white/90 leading-relaxed">
                      Excellent work @Jatin Dev! That is a solid speedup. Let&apos;s write a technical post explaining your query plan analysis so other builders can learn too.
                    </p>
                  </div>
                </div>

                {/* Chat message 3 */}
                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-white text-xs flex-shrink-0">
                    PS
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-white">Pooja Sharma</span>
                      <span className="text-[10px] text-brand-muted">10:48 AM</span>
                    </div>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      @Jatin Dev that sounds awesome! I was struggling with database configurations earlier, mind hopping on the Discord Voice room for a quick screenshare?
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}
