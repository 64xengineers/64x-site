"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Community", href: "/community" },
  { label: "Cohorts", href: "/cohort" },
  { label: "Projects", href: "/projects" },
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0A0F2C]/80 backdrop-blur-md border-b border-white/5 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-brand-primary/10 border border-brand-primary/20 group-hover:border-brand-accent/50 transition-colors">
              <span className="font-sora font-extrabold text-white text-lg group-hover:scale-105 transition-transform">
                64<span className="text-brand-accent text-sm">x</span>
              </span>
              <div className="absolute inset-0 rounded-lg bg-brand-primary/20 blur opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="font-sora font-extrabold text-sm tracking-wider text-white">
                64xENGINEERS
              </span>
              <span className="text-[10px] text-brand-muted font-geist uppercase tracking-widest leading-none">
                Build. Deploy. Scale.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                    isActive ? "text-white" : "text-brand-muted hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavTab"
                      className="absolute inset-0 rounded-full bg-white/5 border border-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://discord.com/invite/Z8Q8e8FCJe"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 text-sm font-medium text-brand-muted hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5"
            >
              <span>Discord</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/cohort"
              className="relative group overflow-hidden px-5 py-2.5 rounded-lg bg-brand-accent text-[#0A0F2C] font-sora font-semibold text-sm hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,230,0,0.15)] hover:shadow-[0_0_25px_rgba(255,230,0,0.3)] duration-300"
            >
              <span className="relative z-10">Enroll Now</span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-brand-muted hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden bg-[#0A0F2C]/98 backdrop-blur-lg pt-24 px-6 flex flex-col justify-between pb-10"
          >
            <div className="flex flex-col space-y-6">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block text-xl font-sora font-semibold ${
                      pathname === link.href ? "text-brand-accent" : "text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col space-y-4">
              <a
                href="https://discord.com/invite/Z8Q8e8FCJe"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center space-x-2 w-full py-3.5 border border-white/10 rounded-xl font-medium text-white hover:bg-white/5 transition-colors"
              >
                <span>Join Discord</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                href="/cohort"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center w-full py-3.5 rounded-xl bg-brand-accent text-[#0A0F2C] font-sora font-bold text-center shadow-[0_0_20px_rgba(255,230,0,0.15)]"
              >
                Enroll Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
