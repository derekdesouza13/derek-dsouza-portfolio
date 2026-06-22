import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid-bg flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="text-2xl font-semibold text-ink">This route doesn&apos;t exist.</h1>
      <p className="max-w-sm text-sm text-ink-muted">
        The page you&apos;re looking for was moved, renamed, or never deployed.
      </p>
      <Link
        href="/"
        className="mt-4 rounded-lg bg-ink px-5 py-2.5 text-sm font-medium text-canvas hover:bg-ink/90"
      >
        Back to home
      </Link>
    </main>
  );
}
