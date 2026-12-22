"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Briefcase, FileText, GraduationCap, MapPin } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { SectionHeading } from "@/components/section-heading"
import { profile } from "@/data/profile"
import { skills } from "@/data/skills"
import { education } from "@/data/education"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="flex-1 pt-28 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <SectionHeading eyebrow="Profile" subtitle="Background, skills, and education">
              About Me
            </SectionHeading>
          </motion.div>

          {/* Intro Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-2xl border border-border bg-card p-6 md:p-8 mb-8"
          >
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground flex items-center justify-center text-2xl font-bold shrink-0 shadow-sm">
                RA
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold tracking-tight">{profile.name}</h3>
                <p className="text-primary font-medium mt-0.5">
                  {profile.role} · {profile.experience} experience
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mt-2 mb-4">
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5" />
                    Currently at {profile.currentCompany}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {profile.location}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-5">{profile.bio}</p>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" className="rounded-lg">
                    <Link href="/resume">
                      <FileText className="mr-1.5 h-3.5 w-3.5" />
                      View Resume
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="rounded-lg">
                    <Link href="/projects">Browse Projects</Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-border bg-card p-6 md:p-8 mb-8"
          >
            <h3 className="text-xl font-bold tracking-tight mb-5">Skills & Technologies</h3>
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                  Frontend
                </p>
                <div className="flex flex-wrap gap-2">
                  {skills.primary.map((skill) => (
                    <Badge key={skill.name} className="px-3 py-1.5 text-sm font-medium rounded-lg">
                      {skill.name}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                  Backend &amp; Databases
                </p>
                <div className="flex flex-wrap gap-2">
                  {skills.backend.map((skill) => (
                    <Badge key={skill.name} variant="outline" className="px-3 py-1.5 text-sm font-medium rounded-lg border-primary/30 text-foreground">
                      {skill.name}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                  Libraries, Tools &amp; Practices
                </p>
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

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-border bg-card p-6 md:p-8"
          >
            <h3 className="text-xl font-bold tracking-tight mb-5">Education</h3>
            <div className="space-y-5">
              {education.map((edu) => (
                <div key={edu.id} className="flex gap-4">
                  <div className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {edu.institution} · <span className="font-mono text-xs">{edu.duration}</span>
                    </p>
                    <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{edu.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}
