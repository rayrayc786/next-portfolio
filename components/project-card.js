"use client"

import Image from "next/image"
import { ArrowUpRight, Github, Globe, Lock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function ProjectCard({ project, compact = false }) {
  const heightClass = compact ? "aspect-[16/10]" : "aspect-[16/10]"

  return (
    <article className="group h-full flex flex-col rounded-2xl border border-border bg-card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/30">
      {/* Preview */}
      {project.image ? (
        <div className={`relative ${heightClass} w-full overflow-hidden border-b border-border/60 bg-muted`}>
          <Image
            src={project.image}
            alt={`${project.title} website screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
          {project.category && (
            <span className="absolute bottom-2.5 left-2.5 rounded-full bg-background/90 backdrop-blur-md border border-border/70 px-2.5 py-0.5 text-[11px] font-medium text-foreground shadow-sm">
              {project.category}
            </span>
          )}
        </div>
      ) : (
        <div
          className={`relative ${heightClass} w-full overflow-hidden border-b border-border/60 bg-gradient-to-br ${
            project.accent || "from-primary/15 via-muted/40 to-background"
          } flex flex-col justify-between p-5`}
        >
          <div className="flex items-center justify-between gap-2">
            {project.category && (
              <Badge variant="outline" className="bg-background/80 backdrop-blur-sm text-[11px] font-medium">
                {project.category}
              </Badge>
            )}
            <Lock className="h-3.5 w-3.5 text-muted-foreground/70" />
          </div>
          <div>
            <p className="text-xl md:text-2xl font-bold tracking-tight text-foreground/90">
              {project.title}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Internal / Private Project</p>
          </div>
        </div>
      )}

      {/* Body */}
      <div className={`flex flex-col flex-1 ${compact ? "p-4" : "p-5"}`}>
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <h3 className={`font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors ${compact ? "text-base" : "text-lg"}`}>
              {project.title}
            </h3>
            {project.domain && (
              <p className="flex items-center gap-1 text-xs font-mono text-muted-foreground mt-0.5">
                <Globe className="h-3 w-3" />
                {project.domain}
              </p>
            )}
          </div>
        </div>

        <p className={`text-muted-foreground leading-relaxed mb-4 flex-1 ${compact ? "text-sm line-clamp-3" : "text-sm"}`}>
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, compact ? 3 : 5).map((tech) => (
            <Badge key={tech} variant="secondary" className="font-normal text-[11px] px-2 py-0.5">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-3 border-t border-border/60">
          {project.liveUrl ? (
            <Button variant="outline" size="sm" asChild className="flex-1 bg-transparent group/btn">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Visit Website
                <ArrowUpRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            </Button>
          ) : (
            <span className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Lock className="h-3 w-3" />
              Private / Internal Project
            </span>
          )}
          {project.githubUrl && (
            <Button variant="ghost" size="icon" asChild className="h-8 w-8 shrink-0">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`}>
                <Github className="h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}
