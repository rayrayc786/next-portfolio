"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Check, Copy, FileText, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { SectionHeading } from "@/components/section-heading"
import { profile } from "@/data/profile"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)

  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text)
      if (type === "email") {
        setCopiedEmail(true)
        setTimeout(() => setCopiedEmail(false), 2000)
      } else {
        setCopiedPhone(true)
        setTimeout(() => setCopiedPhone(false), 2000)
      }
    } catch {}
  }

  return (
    <>
      <Navigation />
      <main className="flex-1 pt-28 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <SectionHeading
              eyebrow="Contact"
              subtitle="Always happy to chat about projects, web apps, or new opportunities."
            >
              Get in Touch
            </SectionHeading>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="rounded-2xl border border-border bg-card p-6 flex items-center justify-between gap-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-medium text-foreground hover:text-primary transition-colors truncate block"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyToClipboard(profile.email, "email")}
                aria-label="Copy email"
              >
                {copiedEmail ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="rounded-2xl border border-border bg-card p-6 flex items-center justify-between gap-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">Phone</p>
                  <a
                    href={`tel:${profile.phone}`}
                    className="font-medium text-foreground hover:text-primary transition-colors truncate block"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyToClipboard(profile.phone, "phone")}
                aria-label="Copy phone"
              >
                {copiedPhone ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="md:col-span-2 rounded-2xl border border-border bg-card p-6 flex items-center gap-4"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">Location</p>
                <p className="font-medium text-foreground">
                  {profile.location} · Currently at {profile.currentCompany}
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="rounded-2xl border border-border bg-muted/40 p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="flex flex-wrap justify-center sm:justify-start gap-3">
              <Button asChild variant="outline" className="rounded-xl bg-background">
                <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-xl bg-background">
                <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-4 w-4" />
                  LinkedIn
                </a>
              </Button>
            </div>
            <Button asChild className="rounded-xl">
              <Link href="/resume">
                <FileText className="mr-2 h-4 w-4" />
                View / Print Resume
              </Link>
            </Button>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}
