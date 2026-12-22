"use client"

import Link from "next/link"
import { ArrowLeft, ExternalLink, Github, Linkedin, Mail, MapPin, Phone, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { profile } from "@/data/profile"
import { experience } from "@/data/experience"
import { projects } from "@/data/projects"
import { skills } from "@/data/skills"
import { education } from "@/data/education"

export default function ResumePage() {
  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-muted/40 print:bg-white">
      {/* Top Action Bar (hidden when printing) */}
      <div className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-lg print:hidden">
        <div className="container mx-auto px-4 max-w-4xl h-16 flex items-center justify-between gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Link>
          </Button>
          <Button size="sm" onClick={handlePrint} className="rounded-lg">
            <Printer className="mr-2 h-4 w-4" />
            Print / Save as PDF
          </Button>
        </div>
      </div>

      {/* Printable Resume Sheet */}
      <main className="container mx-auto px-4 py-8 md:py-12 max-w-4xl print:p-0 print:max-w-none">
        <article className="bg-card text-card-foreground border border-border rounded-2xl shadow-sm p-6 sm:p-10 md:p-12 print:border-0 print:rounded-none print:shadow-none print:p-0 print:bg-white print:text-black">
          {/* Header */}
          <header className="border-b border-border pb-6 mb-6 print:border-neutral-300">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{profile.name}</h1>
            <p className="text-lg font-medium text-primary print:text-neutral-700 mt-1">
              {profile.role} · {profile.experience} Experience
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-4 text-xs sm:text-[13px] text-muted-foreground print:text-neutral-700">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-foreground">
                <Mail className="h-3.5 w-3.5" />
                {profile.email}
              </a>
              <a href={`tel:${profile.phone}`} className="inline-flex items-center gap-1.5 hover:text-foreground">
                <Phone className="h-3.5 w-3.5" />
                {profile.phone}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {profile.location}
              </span>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground"
              >
                <Linkedin className="h-3.5 w-3.5" />
                linkedin.com/in/rahularora786
              </a>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" />
                github.com/rayrayc786
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mb-7">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-primary print:text-neutral-900 mb-2">
              Summary
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground print:text-neutral-800">{profile.bio}</p>
          </section>

          {/* Experience */}
          <section className="mb-7">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-primary print:text-neutral-900 mb-3 border-b border-border/70 pb-1.5 print:border-neutral-300">
              Work Experience
            </h2>
            <div className="space-y-5">
              {experience.map((job) => (
                <div key={job.id} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div>
                      <h3 className="font-semibold text-base text-foreground print:text-black">
                        {job.role} — <span className="font-medium">{job.company}</span>
                      </h3>
                    </div>
                    <p className="text-xs font-mono text-muted-foreground print:text-neutral-600 shrink-0">
                      {job.duration} · {job.location}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground print:text-neutral-700 mt-1 mb-2">{job.description}</p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground print:text-neutral-800">
                    {job.achievements.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                  <p className="text-xs text-muted-foreground print:text-neutral-600 mt-1.5">
                    <span className="font-semibold text-foreground/80 print:text-neutral-800">Tech:</span>{" "}
                    {job.technologies.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mb-7">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-primary print:text-neutral-900 mb-3 border-b border-border/70 pb-1.5 print:border-neutral-300">
              Selected Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              {projects.map((project) => (
                <div key={project.id} className="break-inside-avoid">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-sm text-foreground print:text-black">{project.title}</h3>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-primary print:text-neutral-700 hover:underline shrink-0"
                      >
                        {project.domain || "Live"}
                        <ExternalLink className="h-2.5 w-2.5 print:hidden" />
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground print:text-neutral-700 leading-relaxed mt-0.5">
                    {project.description}
                  </p>
                  <p className="text-[11px] text-muted-foreground/80 print:text-neutral-600 mt-0.5">
                    {project.technologies.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="mb-7 break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-primary print:text-neutral-900 mb-2 border-b border-border/70 pb-1.5 print:border-neutral-300">
              Skills
            </h2>
            <div className="space-y-1.5 text-sm text-muted-foreground print:text-neutral-800">
              <p>
                <span className="font-semibold text-foreground print:text-black">Frontend:</span>{" "}
                {skills.primary.map((s) => s.name).join(", ")}
              </p>
              <p>
                <span className="font-semibold text-foreground print:text-black">Backend &amp; Databases:</span>{" "}
                {skills.backend.map((s) => s.name).join(", ")}
              </p>
              <p>
                <span className="font-semibold text-foreground print:text-black">Libraries &amp; Tools:</span>{" "}
                {skills.secondary.map((s) => s.name).join(", ")}
              </p>
            </div>
          </section>

          {/* Education */}
          <section className="break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-primary print:text-neutral-900 mb-3 border-b border-border/70 pb-1.5 print:border-neutral-300">
              Education
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="font-semibold text-sm text-foreground print:text-black">{edu.degree}</h3>
                    <p className="text-xs text-muted-foreground print:text-neutral-700">{edu.institution}</p>
                  </div>
                  <p className="text-xs font-mono text-muted-foreground print:text-neutral-600 shrink-0">
                    {edu.duration}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>
    </div>
  )
}
