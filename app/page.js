"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  ArrowRight,
  Briefcase,
  Check,
  Copy,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { SectionHeading } from "@/components/section-heading"
import { ProjectCard } from "@/components/project-card"
import { profile } from "@/data/profile"
import { experience } from "@/data/experience"
import { projects } from "@/data/projects"
import { skills } from "@/data/skills"
import { education } from "@/data/education"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45 },
}

export default function HomePage() {
  const [copiedEmail, setCopiedEmail] = useState(false)

  // Highlight the 6 strongest live projects with screenshots on the homepage
  const showcaseProjects = projects.filter((p) => p.image).slice(0, 6)
  const liveCount = projects.filter((p) => p.liveUrl).length

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {}
  }

  return (
    <>
      <Navigation />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-24 pb-14 md:pt-28 md:pb-16 overflow-hidden border-b border-border/60">
          <div className="absolute inset-0 bg-subtle-grid opacity-45 pointer-events-none" aria-hidden="true" />
          <div
            className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,color-mix(in_oklch,var(--primary)_18%,transparent),transparent)] pointer-events-none"
            aria-hidden="true"
          />

          <div className="container mx-auto px-4 max-w-6xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/85 backdrop-blur-sm px-3.5 py-1.5 text-xs font-medium text-muted-foreground mb-6 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Currently building at <span className="text-foreground font-semibold">{profile.currentCompany}</span> · Gurugram
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.08] mb-5">
                {profile.name}
              </h1>

              <p className="text-xl md:text-2xl font-medium text-primary mb-4">
                {profile.role} · {profile.experience} experience
              </p>

              <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mb-8">
                {profile.bio}
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <Button asChild size="lg" className="rounded-xl">
                  <a href="#projects">
                    View Projects
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-xl bg-background/80">
                  <Link href="/resume">
                    <FileText className="mr-2 h-4 w-4" />
                    Resume / PDF
                  </Link>
                </Button>
                <Button asChild size="lg" variant="ghost" className="rounded-xl">
                  <Link href="/contact">Contact Me</Link>
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  {profile.email}
                </a>
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </motion.div>

            {/* Quick Summary Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {[
                { label: "Experience", value: "4+ Years" },
                { label: "Projects Built", value: "50+" },
                { label: "Live Websites", value: `${liveCount}` },
                { label: "Core Stack", value: "React · Next · Node" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm px-5 py-4"
                >
                  <p className="text-2xl font-bold tracking-tight text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="py-20 md:py-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <motion.div {...fadeInUp} className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                  Selected Work
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Featured Projects</h2>
                <p className="text-muted-foreground mt-2 max-w-xl">
                  A selection of production websites, B2B platforms, and web applications I&apos;ve built.
                </p>
              </div>
              <Button asChild variant="outline" className="rounded-xl self-start md:self-auto shrink-0">
                <Link href="/projects">
                  View All {projects.length} Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {showcaseProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <ProjectCard project={project} compact />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="experience" className="py-20 md:py-24 bg-muted/40 border-y border-border/60">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div {...fadeInUp}>
              <SectionHeading
                eyebrow="Career"
                subtitle="My professional journey building web and mobile products"
                align="left"
              >
                Work Experience
              </SectionHeading>
            </motion.div>

            <div className="relative pl-6 md:pl-8 border-l border-border space-y-8">
              {experience.map((job, index) => {
                const isCurrent = job.duration.toLowerCase().includes("present")
                return (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="relative"
                  >
                    <span
                      className={`absolute -left-[31px] md:-left-[39px] top-6 h-3.5 w-3.5 rounded-full border-2 border-background ${
                        isCurrent ? "bg-emerald-500 ring-4 ring-emerald-500/20" : "bg-primary"
                      }`}
                    />

                    <div className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg font-semibold text-foreground">{job.role}</h3>
                            {isCurrent && (
                              <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20">
                                Current
                              </Badge>
                            )}
                          </div>
                          <p className="text-base font-medium text-primary flex items-center gap-1.5 mt-0.5">
                            <Briefcase className="h-3.5 w-3.5" />
                            {job.company}
                          </p>
                        </div>
                        <div className="text-xs sm:text-right text-muted-foreground shrink-0 space-y-1">
                          <p className="font-mono font-medium text-foreground/80">{job.duration}</p>
                          <p className="flex sm:justify-end items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {job.location}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-4">{job.description}</p>

                      <ul className="space-y-1.5 mb-4">
                        {job.achievements.slice(0, 3).map((item, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex gap-2">
                            <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5">
                        {job.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="font-normal text-[11px]">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <motion.div {...fadeInUp} className="mt-8 pl-6 md:pl-8">
              <Button asChild variant="outline" className="rounded-xl">
                <Link href="/experience">
                  Full Experience Details
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Skills & Education */}
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div {...fadeInUp} className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                  Toolkit
                </p>
                <h2 className="text-2xl font-bold tracking-tight mb-6">Skills & Technologies</h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                      Frontend
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skills.primary.map((skill) => (
                        <Badge key={skill.name} className="px-3 py-1.5 text-sm font-medium rounded-lg">
                          {skill.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                      Backend &amp; Databases
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skills.backend.map((skill) => (
                        <Badge key={skill.name} variant="outline" className="px-3 py-1.5 text-sm font-medium rounded-lg border-primary/30 text-foreground">
                          {skill.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                      Libraries, Tools &amp; Practices
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skills.secondary.map((skill) => (
                        <Badge key={skill.name} variant="secondary" className="px-3 py-1.5 text-sm font-normal rounded-lg">
                          {skill.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div {...fadeInUp} className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                  Academics
                </p>
                <h2 className="text-2xl font-bold tracking-tight mb-6">Education</h2>

                <div className="space-y-6">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex gap-4">
                      <div className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{edu.degree}</h3>
                        <p className="text-sm font-medium text-muted-foreground mt-0.5">
                          {edu.institution} · <span className="font-mono text-xs">{edu.duration}</span>
                        </p>
                        <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                          {edu.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="pb-20 md:pb-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <motion.div
              {...fadeInUp}
              className="rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-card to-card p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
            >
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                  Get in Touch
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
                  Let&apos;s build something great together.
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Open to connecting about web applications, full-stack engineering, freelance websites, or collaborations.
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-5 text-sm text-muted-foreground">
                  <a href={`tel:${profile.phone}`} className="inline-flex items-center gap-1.5 hover:text-foreground">
                    <Phone className="h-4 w-4" />
                    {profile.phone}
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {profile.location}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <Button asChild size="lg" className="rounded-xl">
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="mr-2 h-4 w-4" />
                    Email Me
                  </a>
                </Button>
                <Button variant="outline" size="lg" onClick={copyEmail} className="rounded-xl bg-background/80">
                  {copiedEmail ? (
                    <>
                      <Check className="mr-2 h-4 w-4 text-emerald-500" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-4 w-4" />
                      Copy Email
                    </>
                  )}
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-xl bg-background/80">
                  <Link href="/resume">
                    <FileText className="mr-2 h-4 w-4" />
                    Resume
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
