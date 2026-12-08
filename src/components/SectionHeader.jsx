import { Reveal } from './Reveal';

export function SectionHeader({ eyebrow, title, description }) {
  return (
    <Reveal className="mb-6 sm:mb-8">
      {eyebrow && (
        <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#67B7B2] uppercase mb-1.5 sm:mb-2">
          {eyebrow}
        </p>
      )}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-2.5 sm:gap-4">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F3F4F2] tracking-tight leading-tight">
          {title}
        </h2>
        {description && (
          <p className="text-[#A1A7B0] text-sm max-w-lg leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}
