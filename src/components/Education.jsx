import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Briefcase,
  FolderGit2,
  GraduationCap,
  MapPin,
  Users,
} from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { EDITABLE_RECORDS, EDUCATION } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const RECORD_ICONS = {
  'academic-projects': FolderGit2,
  internship: Briefcase,
  organization: Users,
  certificates: Award,
  training: BookOpen,
};

export function Education() {
  const prefersReducedMotion = useReducedMotion();
  const tabRefs = useRef([]);

  const visibleRecords = EDITABLE_RECORDS.filter(
    (record) => record.entries.length > 0 || record.showContactCta
  );
  const [activeTabId, setActiveTabId] = useState(visibleRecords[0].id);
  const activeRecord =
    visibleRecords.find((r) => r.id === activeTabId) || visibleRecords[0];
  const ActiveIcon = RECORD_ICONS[activeRecord.id] || FolderGit2;

  const handleTabKeyDown = (e, currentIdx) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % visibleRecords.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (currentIdx - 1 + visibleRecords.length) % visibleRecords.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = visibleRecords.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTabId(visibleRecords[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-14 sm:py-18 bg-[var(--surface-ground)] border-b border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          as="h2"
          id="education-heading"
          index="03"
          eyebrow="Pendidikan & Pengalaman"
          title="Pendidikan & Pengalaman"
          description="Riwayat pendidikan saat ini di Institut Teknologi dan Bisnis Ahmad Dahlan Lamongan serta proyek akademik dan ketersediaan magang."
        />

        {/* Asymmetric 5 / 7 Split from lg upward */}
        <Reveal className="border-t border-[var(--border-subtle)] pt-8 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 5 cols: Academic Background & Coursework */}
          <div className="md:col-span-5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-primary)]">
                <GraduationCap className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
                <span>{EDUCATION.currentSemester}</span>
              </span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
              <span className="text-xs text-[var(--ink-secondary)]">
                {EDUCATION.status}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)] tracking-tight leading-snug">
              {EDUCATION.institution}
            </h3>
            <p className="mt-1.5 text-sm sm:text-[0.95rem] font-medium text-[var(--accent-text)]">
              {EDUCATION.degree}
            </p>
            <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{EDUCATION.location}</span>
            </div>
            <p className="mt-3.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
              {EDUCATION.summary}
            </p>

            <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
              <p className="text-xs font-medium text-[var(--ink-muted)] mb-2.5">
                Fokus Mata Kuliah Utama
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2 gap-x-4 gap-y-2">
                {EDUCATION.coursework.map((course) => (
                  <li
                    key={course}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[var(--ink-primary)]"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0 mt-1.5"
                      aria-hidden="true"
                    />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right 7 cols: Editable Experience / Credentials Tab Panel */}
          <div className="md:col-span-7 min-w-0">
            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] editorial-card rounded-xl overflow-hidden">
              <div
                role="tablist"
                aria-label="Kategori pengalaman dan kredensial"
                className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap border-b border-[var(--border-subtle)] bg-[var(--surface-band)]"
              >
                {visibleRecords.map((record, idx) => {
                  const Icon = RECORD_ICONS[record.id] || FolderGit2;
                  const isSelected = record.id === activeTabId;
                  return (
                    <button
                      key={record.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`tab-${record.id}`}
                      aria-selected={isSelected}
                      aria-controls={`panel-${record.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setActiveTabId(record.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`relative flex items-center gap-2 px-4 min-h-[44px] py-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 active:bg-[var(--surface-hover)] ${
                        isSelected
                          ? 'text-[var(--ink-primary)] bg-[var(--surface-card)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-hover)]'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-[var(--accent-text)]' : 'text-[var(--ink-muted)]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{record.label}</span>
                      {isSelected && (
                        <motion.span
                          layoutId="education-tab-underline"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent-primary)]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Active Panel Content */}
              <div
                role="tabpanel"
                id={`panel-${activeRecord.id}`}
                aria-labelledby={`tab-${activeRecord.id}`}
                className="p-5 sm:p-7"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRecord.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2">
                        <ActiveIcon className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
                        <span className="text-xs font-medium text-[var(--ink-primary)]">
                          {activeRecord.label}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[var(--ink-muted)]">
                        {activeRecord.statusLabel}
                      </span>
                    </div>

                    {activeRecord.entries.length > 0 ? (
                      <div className="space-y-4">
                        {activeRecord.entries.map((entry, idx) => (
                          <div
                            key={idx}
                            className="pt-4 border-t border-[var(--border-subtle)] first:pt-0 first:border-t-0"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-2">
                              <h3 className="font-display text-base sm:text-lg font-semibold text-[var(--ink-primary)]">
                                {entry.title}
                              </h3>
                              <span className="font-mono text-xs text-[var(--ink-muted)] shrink-0">
                                {entry.period}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs sm:text-sm font-medium text-[var(--ink-tag)]">
                              {entry.organization}
                            </p>
                            <p className="mt-2.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                              {entry.description}
                            </p>
                            {entry.tags && entry.tags.length > 0 && (
                              <div className="mt-3.5 flex flex-wrap gap-1.5">
                                {entry.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="px-2.5 py-0.5 rounded-md text-xs font-mono text-[var(--ink-tag)] bg-[var(--surface-band)] border border-[var(--border-subtle)]"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="min-w-0">
                          <h3 className="font-display text-base sm:text-lg font-semibold text-[var(--ink-primary)]">
                            {activeRecord.emptyHeadline}
                          </h3>
                          <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                            {activeRecord.emptyNote}
                          </p>
                        </div>
                        {activeRecord.showContactCta && (
                          <div>
                            <RouteLink
                              to="/kontak"
                              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150"
                            >
                              Hubungi untuk Magang
                            </RouteLink>
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
