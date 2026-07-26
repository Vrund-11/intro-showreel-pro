export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <span className="text-violet text-xs font-bold tracking-[0.18em] uppercase">{eyebrow}</span>
      <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground mt-4 text-base leading-relaxed">{description}</p>
      )}
    </div>
  );
}
