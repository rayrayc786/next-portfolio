"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Briefcase, FileText, MapPin } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { SectionHeading } from "@/components/section-heading"
import { experience } from "@/data/experience"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function ExperiencePage() {
  return (
    <>
      <Navigation />
      <main className="flex-1 pt-28 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <SectionHeading eyebrow="Career Timeline" subtitle="Roles, impact, and technologies across my career">
              Work Experience
            </SectionHeading>
          </motion.div>

          <div className="relative pl-6 md:pl-8 border-l border-border space-y-8">
            {experience.map((job, index) => {
              const isCurrent = job.duration.toLowerCase().includes("present")
              return (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="relative"
                >
                  <span
                    className={`absolute -left-[31px] md:-left-[39px] top-7 h-3.5 w-3.5 rounded-full border-2 border-background ${
                      isCurrent ? "bg-emerald-500 ring-4 ring-emerald-500/20" : "bg-primary"
                    }`}
                  />

                  <div className="rounded-2xl border border-border bg-card p-6 md:p-7 hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-xl font-semibold text-foreground">{job.role}</h3>
                          {isCurrent && (
                            <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30">
                              Current
                            </Badge>
                          )}
                        </div>
                        <p className="text-base font-medium text-primary flex items-center gap-1.5 mt-1">
                          <Briefcase className="h-4 w-4" />
                          {job.company}
                        </p>
                      </div>
                      <div className="text-xs sm:text-right text-muted-foreground space-y-1 shrink-0">
                        <p className="font-mono font-medium text-foreground/85">{job.duration}</p>
                        <p className="flex sm:justify-end items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {job.location}
                        </p>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-4">{job.description}</p>

                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                      Key Highlights
                    </h4>
                    <ul className="space-y-2 mb-5">
                      {job.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {job.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="font-normal">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg" className="rounded-xl">
              <Link href="/resume">
                <FileText className="mr-2 h-4 w-4" />
                Open Printable Resume
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
