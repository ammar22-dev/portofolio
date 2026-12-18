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

  // Hanya tampilkan tab yang sudah memiliki data atau status aktif terbuka (magang);
  // kategori Organisasi, Sertifikat, dan Pelatihan otomatis muncul saat entries diisi.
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
      className="py-16 sm:py-20 bg-[#0C0E10]"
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

        {/* Side-by-Side Layout from md (tablet) upward */}
        <Reveal className="border-t border-[#262B33] pt-8 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Academic Background & Coursework */}
          <div className="md:col-span-6 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F3F4F2]">
                <GraduationCap className="w-4 h-4 text-[#A9B0BA] shrink-0" aria-hidden="true" />
                <span>{EDUCATION.currentSemester}</span>
              </span>
              <span className="text-[#373E4A]" aria-hidden="true">·</span>
              <span className="text-xs text-[#A9B0BA]">
                {EDUCATION.status}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F3F4F2] tracking-tight leading-snug">
              {EDUCATION.institution}
            </h3>
            <p className="mt-1.5 text-sm sm:text-[0.95rem] font-medium text-[#D97745]">
              {EDUCATION.degree}
            </p>
            <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#8A929F]">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{EDUCATION.location}</span>
            </div>
            <p className="mt-3 text-sm text-[#A9B0BA] leading-relaxed">
              {EDUCATION.summary}
            </p>

            <div className="mt-5 pt-4 border-t border-[#262B33]">
              <p className="text-xs font-medium text-[#8A929F] mb-2.5">
                Fokus Mata Kuliah Utama
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                {EDUCATION.coursework.map((course) => (
                  <li
                    key={course}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#F3F4F2]"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#D97745] shrink-0 mt-1.5"
                      aria-hidden="true"
                    />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Editable Experience / Credentials Tab Panel */}
          <div className="md:col-span-6 min-w-0">
            <div className="bg-[#13161A] border border-[#262B33] rounded-xl overflow-hidden">
              <div
                role="tablist"
                aria-label="Kategori pengalaman dan kredensial"
                className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap border-b border-[#262B33] bg-[#0C0E10]"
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
                      className={`relative flex items-center gap-2 px-4 min-h-[44px] py-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 active:bg-[#191D23] ${
                        isSelected
                          ? 'text-[#F3F4F2] bg-[#13161A]'
                          : 'text-[#A9B0BA] hover:text-[#F3F4F2] hover:bg-[#13161A]/60'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-[#D97745]' : 'text-[#8A929F]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{record.label}</span>
                      {isSelected && (
                        <motion.span
                          layoutId="education-tab-underline"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-[#D97745]"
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
                className="p-5 sm:p-6"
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
                        <ActiveIcon className="w-4 h-4 text-[#A9B0BA] shrink-0" aria-hidden="true" />
                        <span className="text-xs font-medium text-[#F3F4F2]">
                          {activeRecord.label}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#8A929F]">
                        {activeRecord.statusLabel}
                      </span>
                    </div>

                    {activeRecord.entries.length > 0 ? (
                      <div className="space-y-4">
                        {activeRecord.entries.map((entry, idx) => (
                          <div
                            key={idx}
                            className="pt-4 border-t border-[#262B33] first:pt-0 first:border-t-0"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-2">
                              <h3 className="font-display text-base font-semibold text-[#F3F4F2]">
                                {entry.title}
                              </h3>
                              <span className="font-mono text-xs text-[#8A929F] shrink-0">
                                {entry.period}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#CFD4DC]">
                              {entry.organization}
                            </p>
                            <p className="mt-2 text-sm text-[#A9B0BA] leading-relaxed">
                              {entry.description}
                            </p>
                            {entry.tags && entry.tags.length > 0 && (
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {entry.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="px-2 py-0.5 rounded-md text-xs font-mono text-[#CFD4DC] bg-[#0C0E10] border border-[#262B33]"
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
                          <h3 className="font-display text-base font-semibold text-[#F3F4F2]">
                            {activeRecord.emptyHeadline}
                          </h3>
                          <p className="mt-1.5 text-sm text-[#A9B0BA] leading-relaxed">
                            {activeRecord.emptyNote}
                          </p>
                        </div>
                        {activeRecord.showContactCta && (
                          <div>
                            <RouteLink
                              to="/kontak"
                              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#D97745] text-[#0C0E10] hover:bg-[#E58856] active:scale-[0.98] transition-all duration-150"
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
