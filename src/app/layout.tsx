import type { Metadata } from "next";
import { Sora, Plus_Jakarta_Sans, Geist } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://64xengineers.tech"),
  title: "64xEngineers | Learn Full Stack Development by Building",
  description: "Become a professional Full Stack Developer with the 64xEngineers cohort. Master Next.js, NestJS, Node.js, Docker, CI/CD, and AWS through hands-on, community-driven cohort learning.",
  keywords: ["Full Stack Developer", "Next.js", "NestJS", "Cohort", "Web Development Course", "Programming Community", "Node.js", "Learn coding", "64xEngineers"],
  authors: [{ name: "64xEngineers" }],
  openGraph: {
    title: "64xEngineers | Full Stack Development Cohort",
    description: "Join the community-first Full Stack Development Cohort. Build real projects, get code reviews, and deploy to production.",
    images: ["/assets/cohort-poster-horizontal.jpg"],
    url: "https://64xengineers.tech",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "64xEngineers | Full Stack Development Cohort",
    description: "Join the community-first Full Stack Development Cohort. Build real projects, get code reviews, and deploy to production.",
    images: ["/assets/cohort-poster-horizontal.jpg"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${plusJakartaSans.variable} ${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-bg text-white font-jakarta">
        {children}
      </body>
    </html>
  );
}

