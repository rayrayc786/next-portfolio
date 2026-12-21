"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { SectionHeading } from "@/components/section-heading"
import { ProjectCard } from "@/components/project-card"
import { projects } from "@/data/projects"
import { cn } from "@/lib/utils"

const filters = [
  { id: "all", label: "All Projects" },
  { id: "featured", label: "Featured" },
  { id: "live", label: "Live Websites" },
  { id: "platforms", label: "B2B & Apps" },
]

function matchesFilter(project, filterId) {
  if (filterId === "all") return true
  if (filterId === "featured") return project.featured
  if (filterId === "live") return Boolean(project.liveUrl)
  if (filterId === "platforms") {
    const cat = (project.category || "").toLowerCase()
    return cat.includes("b2b") || cat.includes("saas") || cat.includes("app") || cat.includes("commerce") || cat.includes("platform")
  }
  return true
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filtered = projects.filter((p) => matchesFilter(p, activeFilter))

  return (
    <>
      <Navigation />
      <main className="flex-1 pt-28 pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <SectionHeading
              eyebrow="Portfolio"
              subtitle="Live websites, web applications, and B2B platforms I've built"
            >
              Projects
            </SectionHeading>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {filters.map((filter) => {
              const count = projects.filter((p) => matchesFilter(p, filter.id)).length
              const active = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all border",
                    active
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40",
                  )}
                >
                  <span>{filter.label}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[11px] font-mono leading-none",
                      active ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
