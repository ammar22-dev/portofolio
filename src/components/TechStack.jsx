import { useRouter } from '../context/useRouter';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { TechExplorer } from './TechExplorer';

export function TechStack() {
  const { openProject } = useRouter();

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="py-14 sm:py-18 bg-[var(--surface-band)] border-b border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          as="h2"
          id="stack-heading"
          index="02"
          eyebrow="Teknologi"
          title="Teknologi yang Saya Pakai"
          description="Klik bahasa, framework, database, atau tools di bawah untuk melihat proyek nyata dan tahap kerja yang memakainya."
        />

        <Reveal>
          <TechExplorer
            defaultTool="PHP"
            onOpenProject={(project) => openProject(project, 0)}
          />
        </Reveal>
      </div>
    </section>
  );
}
