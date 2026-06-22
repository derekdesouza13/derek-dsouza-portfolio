"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { EXPERIENCE } from "@/content/data";

export function Experience() {
  return (
    <section id="experience" className="section-shell border-b border-border">
      <SectionHeading index="03" title="Experience" />

      <div className="relative">
        <div className="absolute left-[7px] top-2 bottom-2 hidden w-px bg-border sm:block" />

        <div className="space-y-10">
          {EXPERIENCE.map((item, i) => (
            <motion.div
              key={item.role + item.org}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="relative grid gap-2 sm:grid-cols-[160px_1fr] sm:gap-8 sm:pl-0"
            >
              <div className="hidden h-3.5 w-3.5 rounded-full border-2 border-accent bg-canvas sm:absolute sm:left-0 sm:top-1.5 sm:block" />
              <div className="sm:pl-8">
                <p className="font-mono text-xs text-ink-faint">{item.period}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-accent">
                  {item.type}
                </p>
              </div>

              <div className="panel p-6">
                <h3 className="text-lg font-semibold text-ink">{item.role}</h3>
                <p className="mt-0.5 font-mono text-[13px] text-ink-muted">{item.org}</p>

                <ul className="mt-4 space-y-2.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-muted">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-faint" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
