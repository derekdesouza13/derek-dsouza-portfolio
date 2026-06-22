import { SITE } from "@/content/data";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-3 px-6 py-8 sm:flex-row">
        <p className="font-mono text-xs text-ink-faint">
          © {new Date().getFullYear()} {SITE.name}. Built with Next.js & Tailwind CSS.
        </p>
        <p className="font-mono text-xs text-ink-faint">Deployed on Vercel</p>
      </div>
    </footer>
  );
}
