import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-lg border border-border bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-faint focus-visible:border-accent",
        className
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full resize-none rounded-lg border border-border bg-canvas px-3.5 py-3 text-sm text-ink placeholder:text-ink-faint focus-visible:border-accent",
        className
      )}
      {...props}
    />
  );
}
