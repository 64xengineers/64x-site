import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />

      <div className="relative min-h-screen bg-[#0A0F2C] overflow-hidden pt-28 pb-20">
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"
        />

        <div className="max-w-4xl mx-auto px-6 py-12 relative z-10 space-y-8">
          <h1 className="font-sora font-extrabold text-4xl text-white">
            Privacy Policy
          </h1>
          <p className="text-xs text-brand-muted">
            Last Updated: June 26, 2026
          </p>

          <div className="space-y-6 text-brand-muted text-sm leading-relaxed font-light">
            <p>
              At 64xEngineers, we prioritize the privacy and security of our student developers. This document describes the types of information we collect, how we store and process it, and your rights concerning your personal data.
            </p>

            <h2 className="font-sora font-bold text-lg text-white pt-4">
              1. Information We Collect
            </h2>
            <p>
              We collect information that you directly provide to us, including when you sign up for our waitlist, register for our cohorts, create an authentication account, or communicate with us on Discord/WhatsApp. This includes your name, email address, password hash, and social handles.
            </p>

            <h2 className="font-sora font-bold text-lg text-white pt-4">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>To provide and maintain our educational platform and cohort materials.</li>
              <li>To send you updates regarding cohort start dates, schedules, and live coding links.</li>
              <li>To perform automated code quality checks and PR code review updates.</li>
              <li>To process payments securely via our standard payment providers.</li>
            </ul>

            <h2 className="font-sora font-bold text-lg text-white pt-4">
              3. Data Security & Storage
            </h2>
            <p>
              Your data is stored securely using cloud database providers. All authentication inputs, credentials, and payment routes utilize standard encrypted channels. We do not sell or lease student database records to any advertising platforms.
            </p>

            <h2 className="font-sora font-bold text-lg text-white pt-4">
              4. Contact Us
            </h2>
            <p>
              If you have any questions or require modifications to your saved information, reach out to our privacy compliance desk at{" "}
              <a href="mailto:support@64xengineers.tech" className="text-brand-accent hover:underline">
                support@64xengineers.tech
              </a>.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
