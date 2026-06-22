"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DEPLOY_LOG, SITE } from "@/content/data";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden border-b border-border">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <div className="section-shell relative grid gap-14 pt-32 sm:pt-40 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-live opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-live" />
            </span>
            <span className="font-mono text-xs text-ink-muted">{SITE.location}</span>
          </div>

          <h1 className="text-display-lg font-semibold text-ink">
           Software Engineer building <span className="text-accent">production-ready</span> systems used by real businesses.
            <br />
            From <span className="text-accent">AI-powered </span> solar design platforms to <span className="text-accent">healthcare websites</span> and real-time monitoring systems.
          </h1>

          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink-muted">
            I&apos;m {SITE.name}, a {SITE.role.toLowerCase()} who ships production systems end to
            end — from a typed React interface down to the Postgress schema and the Docker
            container it runs in.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" variant="accent">
              <a href="#projects">
                View projects <ArrowRight size={16} />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#contact">Get in touch</a>
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-5 text-ink-faint">
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="transition-colors hover:text-ink"
            >
              <Github size={19} />
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="transition-colors hover:text-ink"
            >
              <Linkedin size={19} />
            </a>
            <a href={`mailto:${SITE.email}`} aria-label="Email" className="transition-colors hover:text-ink">
              <Mail size={19} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="panel overflow-hidden"
        >
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-signal-error/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal-warn/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal-live/70" />
            <span className="ml-3 font-mono text-[11px] text-ink-faint">deploy.log</span>
          </div>
          <div className="space-y-2.5 px-5 py-5 font-mono text-[12.5px] leading-relaxed">
            {DEPLOY_LOG.map((line, i) => (
              <motion.p
                key={line.t}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.18 }}
                className="flex gap-3"
              >
                <span className="text-ink-faint">{line.t}</span>
                <span className={i === DEPLOY_LOG.length - 1 ? "text-signal-live" : "text-ink-muted"}>
                  {line.msg}
                </span>
              </motion.p>
            ))}
            <span className="inline-block h-3.5 w-1.5 animate-blink bg-accent align-middle" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
