import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  FolderGit2,
  GraduationCap,
  MapPin,
  Users,
} from 'lucide-react';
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

  // Hanya tampilkan tab yang sudah memiliki data atau status aktif terbuka (magang);
  // kategori Organisasi, Sertifikat, dan Pelatihan akan otomatis muncul saat entries diisi di portfolioData.js.
  const visibleRecords = EDITABLE_RECORDS.filter(
    (record) => record.entries.length > 0 || record.showContactCta
  );
  const [activeTabId, setActiveTabId] = useState(visibleRecords[0].id);
  const activeRecord =
    visibleRecords.find((r) => r.id === activeTabId) || visibleRecords[0];
  const ActiveIcon = RECORD_ICONS[activeRecord.id] || FolderGit2;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-16 sm:py-20 lg:py-28 bg-[#0C0E10] border-b border-[#262B33]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          eyebrow="PENDIDIKAN & PENGALAMAN"
          title="Pendidikan & Pengalaman"
          description="Riwayat pendidikan saat ini di Institut Teknologi dan Bisnis Ahmad Dahlan Lamongan serta proyek akademik dan ketersediaan magang."
        />

        <h3 id="education-heading" className="sr-only">
          Pendidikan Tinggi dan Catatan Pengalaman
        </h3>

        {/* Open Editorial Academic Block */}
        <Reveal className="pb-10 mb-10 sm:pb-12 sm:mb-12 border-y border-[#262B33] pt-8 sm:pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#67B7B2]">
                  <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{EDUCATION.currentSemester}</span>
                </span>
                <span className="text-[#373E4A]" aria-hidden="true">·</span>
                <span className="font-mono text-xs text-[#A1A7B0]">
                  {EDUCATION.status}
                </span>
              </div>

              <h4 className="font-display text-xl sm:text-3xl font-semibold text-[#F3F4F2] tracking-tight leading-snug">
                {EDUCATION.institution}
              </h4>
              <p className="mt-2 text-sm sm:text-base font-medium text-[#67B7B2]">
                {EDUCATION.degree}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A7B0]">
                <MapPin className="w-3.5 h-3.5 text-[#6E7580] shrink-0" aria-hidden="true" />
                <span>{EDUCATION.location}</span>
              </div>
              <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#A1A7B0] leading-relaxed">
                {EDUCATION.summary}
              </p>
            </div>

            <div className="pt-6 border-t border-[#262B33] lg:pt-0 lg:border-t-0 lg:col-span-5 lg:border-l lg:border-[#262B33] lg:pl-10 min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E7580] mb-4">
                Fokus Mata Kuliah Utama
              </p>
              <ul className="space-y-2.5">
                {EDUCATION.coursework.map((course) => (
                  <li
                    key={course}
                    className="flex items-start gap-2.5 text-sm text-[#F3F4F2]"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#D97745] shrink-0 mt-2"
                      aria-hidden="true"
                    />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Editable Experience / Credentials Tab Panel with Smooth Transitions */}
        <Reveal delay={0.06}>
          <div className="bg-[#13161A] border border-[#262B33] rounded-xl overflow-hidden shadow-lg shadow-black/20">
            <div
              role="tablist"
              aria-label="Kategori pengalaman dan kredensial"
              className="flex flex-nowrap overflow-x-auto no-scrollbar md:flex-wrap border-b border-[#262B33] bg-[#0C0E10]/70"
            >
              {visibleRecords.map((record) => {
                const Icon = RECORD_ICONS[record.id] || FolderGit2;
                const isSelected = record.id === activeTabId;
                return (
                  <button
                    key={record.id}
                    type="button"
                    role="tab"
                    id={`tab-${record.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${record.id}`}
                    onClick={() => setActiveTabId(record.id)}
                    className={`relative flex items-center gap-2 px-4 sm:px-5 min-h-[48px] py-3.5 sm:py-4 text-xs font-mono uppercase tracking-wider transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'text-[#F3F4F2] bg-[#13161A]'
                        : 'text-[#A1A7B0] hover:text-[#F3F4F2] hover:bg-[#13161A]/50'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                        isSelected ? 'text-[#67B7B2]' : 'text-[#6E7580]'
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

            {/* Active Panel Content with Smooth Crossfade */}
            <div
              role="tabpanel"
              id={`panel-${activeRecord.id}`}
              aria-labelledby={`tab-${activeRecord.id}`}
              className="p-4 sm:p-6 lg:p-8"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRecord.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 mb-5 sm:mb-6">
                    <div className="flex items-center gap-2.5">
                      <ActiveIcon className="w-4 h-4 text-[#67B7B2] shrink-0" aria-hidden="true" />
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#67B7B2]">
                        {activeRecord.label}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#A1A7B0]">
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
                          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-2">
                            <h4 className="font-display text-base sm:text-lg font-semibold text-[#F3F4F2]">
                              {entry.title}
                            </h4>
                            <span className="font-mono text-xs text-[#67B7B2] shrink-0">
                              {entry.period}
                            </span>
                          </div>
                          <p className="mt-1 text-sm font-medium text-[#CFD4DC]">
                            {entry.organization}
                          </p>
                          <p className="mt-3 text-sm text-[#A1A7B0] leading-relaxed max-w-3xl">
                            {entry.description}
                          </p>
                          {entry.tags && entry.tags.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {entry.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2.5 py-0.5 rounded-md text-[11px] font-mono text-[#CFD4DC] bg-[#0C0E10] border border-[#262B33]"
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
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 sm:gap-6">
                      <div className="max-w-2xl min-w-0">
                        <h4 className="font-display text-base sm:text-lg font-semibold text-[#F3F4F2]">
                          {activeRecord.emptyHeadline}
                        </h4>
                        <p className="mt-2 text-sm text-[#A1A7B0] leading-relaxed">
                          {activeRecord.emptyNote}
                        </p>
                      </div>
                      {activeRecord.showContactCta && (
                        <div className="shrink-0">
                          <a
                            href="#contact"
                            className="group w-full md:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider font-semibold bg-[#D97745] text-[#0C0E10] hover:bg-[#E58856] hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#D97745]/25 active:translate-y-0 transition-all duration-200"
                          >
                            <span>Hubungi Saya</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
