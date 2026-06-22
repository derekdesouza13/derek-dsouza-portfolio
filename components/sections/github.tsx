"use client";

import { motion } from "framer-motion";
import { Star, GitFork, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GITHUB_REPOS, SITE } from "@/content/data";

export function GitHubSection() {
  return (
    <section id="github" className="section-shell border-b border-border">
      <SectionHeading
        index="06"
        title="GitHub"
        description="A sample of repositories I maintain. Full activity and history at github.com/derekdesouza13."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {GITHUB_REPOS.map((repo, i) => (
          <motion.a
            key={repo.name}
            href={`${SITE.github}/${repo.name}`}
            target="_blank"
            rel="noreferrer noopener"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="panel group p-5 transition-colors hover:border-accent/50"
          >
            <div className="flex items-start justify-between">
              <p className="font-mono text-[13.5px] text-ink">{repo.name}</p>
              <ArrowUpRight
                size={15}
                className="text-ink-faint transition-colors group-hover:text-accent"
              />
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">{repo.description}</p>
            <div className="mt-4 flex items-center gap-4 font-mono text-[11px] text-ink-faint">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-accent" />
                {repo.language}
              </span>
              <span className="flex items-center gap-1">
                <Star size={12} /> {repo.stars}
              </span>
              <span className="flex items-center gap-1">
                <GitFork size={12} /> fork
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
