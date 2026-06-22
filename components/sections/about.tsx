"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { ABOUT_PILLARS } from "@/content/data";

export function About() {
  return (
    <section id="about" className="section-shell border-b border-border">
      <SectionHeading index="01" title="About" />

      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <p className="text-[17px] leading-relaxed text-ink-muted">
         Born and raised in Bahrain, currently pursuing my B.Tech Computer Science at MIT-WPU.
         Over the past few years I&apos;ve built production software across healthcare, renewable energy and AI applications.
My work spans frontend development,
backend systems, cloud infrastructure,
DevOps automation and database design.

I enjoy solving engineering problems
that impact real users.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          {ABOUT_PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="panel p-5"
            >
              <h3 className="mb-2 text-sm font-semibold text-ink">{pillar.title}</h3>
              <p className="text-[13.5px] leading-relaxed text-ink-muted">{pillar.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
