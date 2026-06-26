"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, MapPin, Users, Sparkles, Check, Bell } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface EventItem {
  id: string;
  title: string;
  type: "Hackathon" | "Live Session" | "Office Hours" | "Guest Lecture";
  date: string;
  time: string;
  location: string;
  speakers: string[];
  description: string;
}

const UPCOMING_EVENTS: EventItem[] = [
  {
    id: "1",
    title: "Docker & Containerization Live Build",
    type: "Live Session",
    date: "Saturday, July 4, 2026",
    time: "7:00 PM - 9:00 PM IST",
    location: "Discord Live Rooms",
    speakers: ["Kunal (Tech Lead @ 64xEngineers)"],
    description: "Write Dockerfiles from scratch, optimize multi-stage builds, and spin up databases using docker-compose. Live Q&A throughout.",
  },
  {
    id: "2",
    title: "AWS EC2 & Nginx Deployment Workshop",
    type: "Guest Lecture",
    date: "Sunday, July 12, 2026",
    time: "8:00 PM - 10:00 PM IST",
    location: "Google Meet / Discord Link",
    speakers: ["Abhishek Sen (Senior DevOps @ Razorpay)"],
    description: "Learn how to provision cloud EC2 servers, secure networks, set up reverse proxies with Nginx, and install SSL certifications.",
  },
  {
    id: "3",
    title: "Summer Code Sprint Hackathon",
    type: "Hackathon",
    date: "July 24-26, 2026",
    time: "Friday 6:00 PM - Sunday 6:00 PM IST",
    location: "GitHub Classrooms / Discord",
    speakers: ["All Cohort Mentors"],
    description: "Collaborative 48-hour hackathon. Build a realtime utility system, submit Pull Requests, and showcase to judges for review.",
  },
  {
    id: "4",
    title: "NestJS Dependency Injection Office Hours",
    type: "Office Hours",
    date: "Every Wednesday",
    time: "9:00 PM - 10:30 PM IST",
    location: "Discord Voice Rooms",
    speakers: ["Siddharth Rao (Backend Mentor)"],
    description: "Stuck on controllers, modular configurations, or database mappings? Hop in for screenshares and direct debugging syncs.",
  },
];

export default function EventsPage() {
  const [reminders, setReminders] = useState<string[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const toggleReminder = (id: string, title: string) => {
    if (reminders.includes(id)) {
      setReminders(reminders.filter((item) => item !== id));
      setToastMsg(`Reminder removed for: ${title}`);
    } else {
      setReminders([...reminders, id]);
      setToastMsg(`Reminder set! We will notify you before: ${title}`);
    }
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <>
      <Navbar />

      <div className="relative min-h-screen bg-[#0A0F2C] overflow-hidden pt-28 pb-20">
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"
        />

        {/* Glows */}
        <div className="absolute top-20 right-10 w-[500px] h-[500px] rounded-full bg-brand-primary/10 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-[500px] h-[500px] rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 py-12 relative z-10 space-y-16">
          {/* Header */}
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#151B48]/55 border border-white/10 text-xs font-semibold text-brand-accent uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5" />
              <span>Community Events Calendar</span>
            </div>
            <h1 className="font-sora font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
              Join Our Live Sessions
            </h1>
            <p className="text-brand-muted text-base">
              Participate in live building events, ask core questions, and sync up with industry mentors in real time.
            </p>
          </div>

          {/* Events List */}
          <div className="space-y-6">
            {UPCOMING_EVENTS.map((event) => {
              const isReminded = reminders.includes(event.id);
              return (
                <div
                  key={event.id}
                  className="rounded-2xl border border-white/5 bg-[#151B48]/30 p-6 md:p-8 space-y-6 hover:border-white/10 transition-all duration-300 relative overflow-hidden group"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    {/* Event Header Info */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md ${
                          event.type === "Hackathon"
                            ? "text-red-400 bg-red-500/10 border border-red-500/20"
                            : event.type === "Live Session"
                            ? "text-brand-accent bg-brand-accent/10 border border-brand-accent/20"
                            : event.type === "Guest Lecture"
                            ? "text-indigo-400 bg-indigo-500/10 border border-indigo-500/20"
                            : "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20"
                        }`}>
                          {event.type}
                        </span>
                        <div className="flex items-center space-x-1 text-xs text-brand-muted">
                          <Clock className="w-3.5 h-3.5 text-brand-muted" />
                          <span>{event.time}</span>
                        </div>
                      </div>

                      <h2 className="font-sora font-bold text-xl md:text-2xl text-white group-hover:text-brand-accent transition-colors">
                        {event.title}
                      </h2>
                    </div>

                    {/* Remind button */}
                    <button
                      onClick={() => toggleReminder(event.id, event.title)}
                      className={`flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all w-full md:w-auto ${
                        isReminded
                          ? "bg-emerald-500 border-emerald-500 text-white"
                          : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                      }`}
                    >
                      {isReminded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Reminder On</span>
                        </>
                      ) : (
                        <>
                          <Bell className="w-4 h-4" />
                          <span>Remind Me</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Description */}
                  <p className="text-brand-muted text-sm leading-relaxed max-w-2xl">
                    {event.description}
                  </p>

                  {/* Footer details */}
                  <div className="flex flex-wrap gap-x-6 gap-y-3 pt-4 border-t border-white/5 text-xs text-brand-muted">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-indigo-400" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-indigo-400" />
                      <span>Hosts: {event.speakers.join(", ")}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-55%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 50, x: "-50%" }}
            className="fixed bottom-8 left-1/2 z-50 transform px-6 py-4 rounded-xl bg-[#151B48] border border-brand-accent/30 text-white text-xs font-semibold shadow-2xl flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4 text-brand-accent animate-pulse" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
