import { useState } from 'react';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { TechExplorer } from './TechExplorer';

export function TechStack() {
  const [selectedProject, setSelectedProject] = useState(null);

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
          title="Teknologi & Bukti Penerapan"
          description="Pilih salah satu bahasa, framework, basis data, atau perangkat di bawah untuk menelusuri proyek nyata dan tahap kerja yang menggunakannya."
        />

        <Reveal>
          <TechExplorer
            defaultTool="PHP"
            onOpenProject={(project) => setSelectedProject(project)}
          />
        </Reveal>
      </div>

      <ProjectModal
        key={selectedProject?.id || 'stack-modal-closed'}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
