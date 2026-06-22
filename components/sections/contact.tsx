"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { SITE } from "@/content/data";

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section-shell">
      <SectionHeading
        index="07"
        title="Contact"
        description="Open to remote full-stack internships. The fastest way to reach me is email."
      />

      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          <a
            href={`mailto:${SITE.email}`}
            className="panel flex items-center gap-3 p-5 transition-colors hover:border-accent/50"
          >
            <Mail size={18} className="text-accent" />
            <div>
              <p className="text-sm font-medium text-ink">Email</p>
              <p className="font-mono text-[12.5px] text-ink-muted">{SITE.email}</p>
            </div>
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer noopener"
            className="panel flex items-center gap-3 p-5 transition-colors hover:border-accent/50"
          >
            <Github size={18} className="text-accent" />
            <div>
              <p className="text-sm font-medium text-ink">GitHub</p>
              <p className="font-mono text-[12.5px] text-ink-muted">github.com/derekdesouza13</p>
            </div>
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="panel flex items-center gap-3 p-5 transition-colors hover:border-accent/50"
          >
            <Linkedin size={18} className="text-accent" />
            <div>
              <p className="text-sm font-medium text-ink">LinkedIn</p>
              <p className="font-mono text-[12.5px] text-ink-muted">derekdesouza1310/</p>
            </div>
          </a>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4 }}
          onSubmit={handleSubmit}
          className="panel space-y-4 p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-[13px] text-ink-muted">
                Name
              </label>
              <Input id="name" name="name" required placeholder="Jane Recruiter" />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-[13px] text-ink-muted">
                Email
              </label>
              <Input id="email" name="email" type="email" required placeholder="jane@company.com" />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-[13px] text-ink-muted">
              Message
            </label>
            <Textarea id="message" name="message" required rows={5} placeholder="Tell me about the role..." />
          </div>

          <Button type="submit" variant="accent" disabled={status === "loading"}>
            {status === "loading" ? "Sending..." : "Send message"}
            {status !== "loading" && <Send size={15} />}
          </Button>

          {status === "success" && (
            <p className="text-[13px] text-signal-live">Message sent — I&apos;ll reply within a day.</p>
          )}
          {status === "error" && (
            <p className="text-[13px] text-signal-error">
              Something went wrong. Email me directly at {SITE.email}.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
