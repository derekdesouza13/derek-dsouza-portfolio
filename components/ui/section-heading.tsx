export function SectionHeading({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="eyebrow mb-3">{`// ${index} — ${title.toLowerCase()}`}</p>
      <h2 className="text-display-md font-semibold text-ink">{title}</h2>
      {description && <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">{description}</p>}
    </div>
  );
}
