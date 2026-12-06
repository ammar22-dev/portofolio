import { Reveal } from './Reveal';

export function SectionHeader({ eyebrow, title, description }) {
  return (
    <Reveal className="mb-9 sm:mb-12 lg:mb-14">
      {eyebrow && (
        <p className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.14em] text-[#67B7B2] uppercase mb-2.5 sm:mb-3">
          {eyebrow}
        </p>
      )}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 sm:gap-5">
        <h2 className="font-display text-2xl min-[390px]:text-[1.75rem] sm:text-4xl font-semibold text-[#F3F4F2] tracking-tight leading-tight">
          {title}
        </h2>
        {description && (
          <p className="text-[#A1A7B0] text-sm sm:text-base max-w-xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}
