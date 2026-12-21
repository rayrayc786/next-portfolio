import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata = {
  title: "Rahul Arora | Full Stack Developer",
  description:
    "Full Stack Developer with 4+ years of experience building SaaS, B2B, ecommerce, and client web applications using React, Next.js, and TypeScript.",
  keywords: "Rahul Arora, Full Stack Developer, React Developer, Next.js, TypeScript, Web Development",
  authors: [{ name: "Rahul Arora" }],
  creator: "Rahul Arora",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rahularora.online",
    title: "Rahul Arora | Full Stack Developer",
    description:
      "Portfolio and resume of Rahul Arora — building high-performance SaaS, B2B, and client web applications.",
    siteName: "Rahul Arora Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Arora | Full Stack Developer",
    description:
      "Portfolio and resume of Rahul Arora — building high-performance SaaS, B2B, and client web applications.",
  },
}

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9fafb" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
