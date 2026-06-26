"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Sparkles, AlertCircle, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CohortPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");

    // Simulate saving waitlist to a backend database/Supabase
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setMessage("You've been added to the waitlist! We'll keep you posted.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <Navbar />

      <div className="relative min-h-screen bg-[#0A0F2C] overflow-hidden pt-28 pb-20">
        {/* Background Grid */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"
        />

        {/* Glow Effects */}
        <div className="absolute top-20 right-10 w-[500px] h-[500px] rounded-full bg-brand-primary/10 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-[500px] h-[500px] rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 py-12 relative z-10">
          {/* Back button */}
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-sm text-brand-muted hover:text-white transition-colors mb-12 group"
          >
            <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left side: Poster Image */}
            <div className="lg:col-span-6 w-full flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#151B48]/30 max-w-[420px] aspect-[9/16]"
              >
                <Image
                  src="/assets/cohort-poster-vertical.png"
                  alt="Full Stack Development Cohort Poster"
                  fill
                  sizes="(max-w-768px) 100vw, 420px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              </motion.div>
            </div>

            {/* Right side: Waitlist Form */}
            <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-xs font-semibold text-brand-accent uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Starting Soon</span>
                </div>
                <h1 className="font-sora font-extrabold text-3xl sm:text-5xl text-white leading-tight">
                  🚀 Full Stack Development Cohort
                </h1>
                <h2 className="text-xl md:text-2xl text-indigo-300 font-geist font-medium">
                  Registrations are opening soon.
                </h2>
                <p className="text-brand-muted text-base leading-relaxed font-light max-w-lg mx-auto lg:mx-0">
                  Master the modern software stack: Next.js, NestJS, Docker, and AWS from the ground up by building production-grade code. Join the waitlist to receive early access and pricing discounts.
                </p>
              </div>

              {/* Waitlist Box */}
              <div className="rounded-2xl border border-white/5 bg-[#151B48]/40 p-6 md:p-8 backdrop-blur-md shadow-xl max-w-lg mx-auto lg:mx-0">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-sora font-semibold text-sm text-white text-left uppercase tracking-wider">
                    Join the Email Waitlist
                  </h3>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      required
                      placeholder="Enter your professional email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={status === "loading"}
                      className="flex-1 px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-brand-muted text-sm focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/20 transition-all disabled:opacity-50"
                    />
                    <button
                      type="submit"
                      disabled={status === "loading" || !email}
                      className="px-6 py-3.5 rounded-xl bg-brand-accent text-[#0A0F2C] font-sora font-bold text-sm hover:scale-102 active:scale-98 transition-all flex items-center justify-center space-x-2 shadow-lg disabled:opacity-50 disabled:hover:scale-100"
                    >
                      {status === "loading" ? (
                        <div className="w-5 h-5 border-2 border-[#0A0F2C] border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Submit</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Feedback Messages */}
                <AnimatePresence mode="wait">
                  {status === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-start space-x-2 text-xs text-emerald-400 text-left"
                    >
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{message}</span>
                    </motion.div>
                  )}
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start space-x-2 text-xs text-red-400 text-left"
                    >
                      <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{message}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Extra links */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4">
                <a
                  href="https://discord.com/invite/Z8Q8e8FCJe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-sm font-medium text-brand-muted hover:text-white transition-colors"
                >
                  <span>Join Discord Community</span>
                  <span>•</span>
                </a>
                <a
                  href="https://chat.whatsapp.com/GXxBZKr9cIlGPEaeiszZLp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-sm font-medium text-brand-muted hover:text-white transition-colors"
                >
                  <span>WhatsApp Study Group</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
