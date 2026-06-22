"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { PROJECTS } from "@/content/data";

export function Projects() {
  return (
    <section id="projects" className="section-shell border-b border-border">
      <SectionHeading
        index="02"
        title="Featured projects"
        description="Three systems I designed, built, and shipped — spanning AI tooling, real-time infrastructure, and client delivery."
      />

      <div className="space-y-6">
        {PROJECTS.map((project, i) => (
          <motion.article
            key={project.slug}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="panel grid gap-8 p-7 sm:p-9 lg:grid-cols-[1fr_1.15fr]"
          >
            <div>
              <p className="font-mono text-xs text-ink-faint">{`0${i + 1} / 0${PROJECTS.length}`}</p>
              <h3 className="mt-3 text-2xl font-semibold text-ink">{project.name}</h3>
              <p className="mt-1 font-mono text-[13px] text-accent">{project.tagline}</p>

              <p className="mt-5 text-[14.5px] leading-relaxed text-ink-muted">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  Live demo <ArrowUpRight size={15} />
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                >
                  <Github size={15} /> Source
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-border-subtle bg-canvas p-6">
              <div className="mb-6 flex items-baseline justify-between border-b border-border-subtle pb-5">
                <span className="font-mono text-xs text-ink-faint">{project.metric.label}</span>
                <span className="text-xl font-semibold text-signal-live">{project.metric.value}</span>
              </div>

              <p className="mb-3 font-mono text-xs text-ink-faint">architecture overview</p>
              <ul className="space-y-3">
                {project.architecture.map((line) => (
                  <li key={line} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-muted">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {line}
                  </li>
                ))}
              </ul>

              <p className="mb-3 mt-6 font-mono text-xs text-ink-faint">highlights</p>
              <ul className="space-y-2.5">
                {project.highlights.slice(0, 3).map((h) => (
                  <li key={h} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-muted">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-faint" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
