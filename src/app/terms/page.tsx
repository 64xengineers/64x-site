import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <div className="relative min-h-screen bg-[#0A0F2C] overflow-hidden pt-28 pb-20">
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"
        />

        <div className="max-w-4xl mx-auto px-6 py-12 relative z-10 space-y-8">
          <h1 className="font-sora font-extrabold text-4xl text-white">
            Terms of Service
          </h1>
          <p className="text-xs text-brand-muted">
            Last Updated: June 26, 2026
          </p>

          <div className="space-y-6 text-brand-muted text-sm leading-relaxed font-light">
            <p>
              By accessing the 64xEngineers platform, you agree to comply with and be bound by the following Terms of Service. If you disagree with any segment, please discontinue use.
            </p>

            <h2 className="font-sora font-bold text-lg text-white pt-4">
              1. Acceptance & Cohort Admission
            </h2>
            <p>
              Admission to our live cohorts requires credentials validation, agreement to code guidelines, and course fee completion. 64xEngineers reserves the right to terminate access if students violate academic integrity (e.g. plagiarism of cohort assignments).
            </p>

            <h2 className="font-sora font-bold text-lg text-white pt-4">
              2. Intellectual Property
            </h2>
            <p>
              All code guides, slides, architecture designs, and recordings provided by instructors are proprietary to 64xEngineers. Projects built by you during the course remain your own intellectual property, and you are encouraged to license them as open source.
            </p>

            <h2 className="font-sora font-bold text-lg text-white pt-4">
              3. Community Conduct Code
            </h2>
            <p>
              Our Slack, WhatsApp, and Discord servers are intended to facilitate collaborative learning. Harassment, spamming, advertising outside services, or sharing toxic comments will yield immediate suspension from all community portals without refund.
            </p>

            <h2 className="font-sora font-bold text-lg text-white pt-4">
              4. Disclaimer of Warranty
            </h2>
            <p>
              All course material is provided &quot;as is&quot;. While we strive to present accurate system design guidelines, container setups, and cloud operations, we make no guarantees about specific database performance metrics or career placements.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
