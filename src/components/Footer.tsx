import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const COMMUNITY_LINKS = [
  { label: "Discord Community", href: "https://discord.com/invite/Z8Q8e8FCJe" },
  { label: "WhatsApp Group", href: "https://chat.whatsapp.com/GXxBZKr9cIlGPEaeiszZLp" },
  { label: "GitHub Organization", href: "https://github.com/64xengineers" },
  { label: "LinkedIn Page", href: "https://www.linkedin.com/company/64x-engineers/" },
];

const RESOURCE_LINKS = [
  { label: "Cohorts", href: "/cohort" },
  { label: "Student Projects", href: "/projects" },
  { label: "Events Calendar", href: "/events" },
  { label: "About Us", href: "/about" },
];

const LEGAL_LINKS = [
  { label: "Contact Us", href: "mailto:support@64xengineers.tech" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#0A0F2C] border-t border-white/5 pt-20 pb-10 overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          {/* Logo & Brand statement */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand-primary/10 border border-brand-primary/20">
                <span className="font-sora font-extrabold text-white text-base">
                  64<span className="text-brand-accent text-[10px]">x</span>
                </span>
              </div>
              <span className="font-sora font-extrabold text-sm tracking-wider text-white">
                64xENGINEERS
              </span>
            </Link>
            <p className="text-sm text-brand-muted leading-relaxed max-w-xs">
              A premium, community-first learning platform for developers who want to learn by building real-world production systems.
            </p>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-sora font-semibold text-sm text-white mb-6 uppercase tracking-wider">
              Resources
            </h4>
            <ul className="space-y-3">
              {RESOURCE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-muted hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-sora font-semibold text-sm text-white mb-6 uppercase tracking-wider">
              Community
            </h4>
            <ul className="space-y-3">
              {COMMUNITY_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-sm text-brand-muted hover:text-white transition-colors group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h4 className="font-sora font-semibold text-sm text-white mb-6 uppercase tracking-wider">
              Legal & Support
            </h4>
            <ul className="space-y-3">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("mailto:") ? (
                    <a
                      href={link.href}
                      className="text-sm text-brand-muted hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-brand-muted hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
          <p className="text-xs text-brand-muted">
            &copy; {new Date().getFullYear()} 64xEngineers. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span className="text-xs text-brand-muted">
              Built with Passion by Builders for Builders.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
