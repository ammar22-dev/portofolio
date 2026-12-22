export function SectionHeader({
  as = 'h2',
  id,
  index,
  eyebrow,
  title,
  description,
}) {
  const Heading = as === 'h1' ? 'h1' : 'h2';
  const headingSize =
    as === 'h1'
      ? 'text-[clamp(1.85rem,3.8vw,2.75rem)] font-bold'
      : 'text-[clamp(1.4rem,2.5vw,1.95rem)] font-semibold';

  return (
    <div className="mb-7 sm:mb-9">
      {(eyebrow || index) && (
        <div className="flex items-center gap-2.5 mb-2.5">
          {index && (
            <span className="font-mono text-xs text-[var(--ink-muted)]">{index}</span>
          )}
          <span className="h-px w-6 bg-[var(--accent-primary)]" aria-hidden="true" />
          {eyebrow && (
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              {eyebrow}
            </span>
          )}
        </div>
      )}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 sm:gap-4">
        <Heading
          id={id}
          className={`font-display ${headingSize} text-[var(--ink-primary)] tracking-tight leading-tight`}
        >
          {title}
        </Heading>
        {description && (
          <p className="text-[var(--ink-secondary)] text-sm sm:text-[0.95rem] max-w-lg leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
