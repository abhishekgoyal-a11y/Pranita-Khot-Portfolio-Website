import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { personal } from "@/data/personal";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://pranita-khot.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Pranita Khot | Automation Test Engineer | Playwright · API · AI-Assisted QA",
    template: "%s | Pranita Khot",
  },
  description:
    "Portfolio of Pranita Khot, Automation Test Engineer at Accenture (Barclays). 2+ years building Playwright + TypeScript frameworks, Postman API suites, GitHub Actions CI/CD, and AI-assisted test generation with Claude, ChatGPT, and GitHub Copilot.",
  keywords: [
    "Pranita Khot",
    "Automation Test Engineer",
    "QA Engineer",
    "Playwright",
    "Selenium",
    "Page Object Model",
    "Postman",
    "API Testing",
    "TypeScript",
    "JavaScript",
    "Java",
    "Python",
    "GitHub Actions",
    "Jenkins",
    "JMeter",
    "AI-Assisted QA",
    "Claude",
    "ChatGPT",
    "GitHub Copilot",
    "Banking Domain",
    "Accenture",
    "Barclays",
    "Pune",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title:
      "Pranita Khot | Automation Test Engineer | Playwright · API · AI-Assisted QA",
    description:
      "Portfolio of Pranita Khot, Automation Test Engineer specializing in Playwright, API automation, and AI-assisted quality engineering.",
    siteName: `${personal.name} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Pranita Khot | Automation Test Engineer",
    description:
      "Portfolio of Pranita Khot — Playwright, API automation, and AI-assisted QA.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: "Automation Test Engineer",
  email: `mailto:${personal.email}`,
  telephone: personal.phone,
  url: siteUrl,
  sameAs: [personal.links.linkedin, personal.links.github],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Accenture",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Pimpri Chinchwad College of Engineering (PCCOE)",
  },
  knowsAbout: [
    "Test Automation",
    "Playwright",
    "Selenium",
    "Page Object Model",
    "API Testing",
    "Postman",
    "REST APIs",
    "GitHub Actions",
    "Jenkins",
    "CI/CD",
    "AI-assisted Quality Engineering",
    "Claude Code",
    "ChatGPT",
    "GitHub Copilot",
    "Banking Domain",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Script
          id="ld-person"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
