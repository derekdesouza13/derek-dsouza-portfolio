"use client";

import { motion } from "framer-motion";
import { Box, Workflow, Cloud, Activity } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { INFRA_ITEMS } from "@/content/data";

const ICONS = { container: Box, workflow: Workflow, cloud: Cloud, activity: Activity };

export function Infra() {
  return (
    <section id="infra" className="section-shell border-b border-border">
      <SectionHeading
        index="05"
        title="Cloud & DevOps"
        description="The infrastructure habits that carry over from one project to the next — how I ship, not just what I ship."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {INFRA_ITEMS.map((item, i) => {
          const Icon = ICONS[item.icon as keyof typeof ICONS];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="panel flex gap-4 p-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-canvas text-accent">
                <Icon size={18} />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">{item.body}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
