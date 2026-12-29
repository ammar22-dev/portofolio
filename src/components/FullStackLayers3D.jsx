import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Database, LayoutTemplate, Server } from 'lucide-react';

const STACK_LAYERS = [
  {
    id: 'frontend',
    code: '01',
    title: 'Frontend & UI',
    subtitle: 'Antarmuka Responsif & Interaktif',
    icon: LayoutTemplate,
    tools: ['React.js', 'Tailwind CSS', 'JavaScript', 'HTML / CSS'],
    detail:
      'Menyusun tata letak adaptif mobile hingga desktop, filter & pencarian instan, validasi input, dan pengalaman pakai yang nyaman.',
  },
  {
    id: 'backend',
    code: '02',
    title: 'Backend & RBAC',
    subtitle: 'Logika Server & Hak Akses Multi-Peran',
    icon: Server,
    tools: ['Laravel', 'PHP', 'Node.js'],
    detail:
      'Memisahkan portal Admin, Guru, dan Siswa dengan autentikasi berbasis peran, aturan kuota transaksi, serta panel Admin CMS.',
  },
  {
    id: 'database',
    code: '03',
    title: 'Database Relasional',
    subtitle: 'Skema Data Master & Transaksi',
    icon: Database,
    tools: ['MySQL'],
    detail:
      'Merancang tabel relasional untuk data sekolah, jadwal, presensi, nilai, inventaris sarpras, dan log aktivitas audit.',
  },
];

/**
 * Interactive 3D Isometric Full-Stack Architecture Visualization.
 * Clicking or hovering any layer elevates it cleanly along the Z axis in 3D space.
 * Falls back to crisp flat cards under prefers-reduced-motion.
 */
export function FullStackLayers3D() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const activeLayer = STACK_LAYERS[activeIdx] || STACK_LAYERS[0];

  return (
    <div className="mt-12 pt-9 border-t border-[var(--border-subtle)]">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
        <p className="font-mono text-xs text-[var(--ink-muted)]">
          Arsitektur 3D Full Stack
        </p>
        <p className="font-mono text-[11px] text-[var(--accent-text)]">
          Klik lapisan untuk inspeksi
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left 6 cols: Interactive 3D Isometric Stacked Plates */}
        <div className="md:col-span-6 flex items-center justify-center py-6 sm:py-8">
          {prefersReducedMotion ? (
            <div className="w-full space-y-2.5">
              {STACK_LAYERS.map((layer, idx) => {
                const Icon = layer.icon;
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full min-h-[52px] px-4 py-3 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors ${
                      isSelected
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-[var(--accent-primary)] font-semibold'
                        : 'bg-[var(--surface-card)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="text-sm">{layer.title}</span>
                    </span>
                    <span className="font-mono text-xs opacity-80">{layer.code}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              style={{ perspective: '1050px' }}
              className="relative w-full max-w-[300px] h-[240px] sm:h-[260px] flex items-center justify-center select-none"
            >
              <div
                style={{
                  transform: 'rotateX(54deg) rotateZ(-30deg)',
                  transformStyle: 'preserve-3d',
                }}
                className="relative w-[205px] sm:w-[225px] h-[140px] sm:h-[152px]"
              >
                {STACK_LAYERS.map((layer, idx) => {
                  const Icon = layer.icon;
                  const isSelected = idx === activeIdx;
                  // Top layer (idx 0) sits highest in Z; bottom layer (idx 2) sits lowest
                  const baseZ = (2 - idx) * 44;
                  const zOffset = isSelected ? baseZ + 22 : baseZ;

                  return (
                    <motion.button
                      key={layer.id}
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={`Pilih lapisan ${layer.code} ${layer.title}`}
                      onClick={() => setActiveIdx(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      animate={{
                        z: zOffset,
                        scale: isSelected ? 1.04 : 1,
                      }}
                      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                      style={{
                        transformStyle: 'preserve-3d',
                        zIndex: STACK_LAYERS.length - idx,
                      }}
                      className={`absolute inset-0 w-full h-full rounded-2xl p-4 border text-left flex flex-col justify-between transition-colors duration-200 ${
                        isSelected
                          ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-[var(--accent-primary)] shadow-[0_22px_36px_-14px_rgba(0,0,0,0.55)]'
                          : 'bg-[var(--surface-card)] text-[var(--ink-primary)] border-[var(--border-strong)] hover:border-[var(--accent-primary)] shadow-[0_14px_26px_-14px_rgba(0,0,0,0.42)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold opacity-90">
                          {layer.code}
                        </span>
                        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-display text-sm sm:text-base font-bold leading-tight">
                          {layer.title}
                        </p>
                        <p
                          className={`mt-1 font-mono text-[10px] truncate ${
                            isSelected ? 'opacity-85' : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {layer.tools.slice(0, 3).join(' · ')}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right 6 cols: Active Layer Details & Controls */}
        <div className="md:col-span-6 space-y-4 min-w-0">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pilih lapisan arsitektur">
            {STACK_LAYERS.map((layer, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={`btn-${layer.id}`}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`min-h-[44px] px-3 py-1.5 rounded-lg font-mono text-xs border transition-colors duration-150 active:scale-[0.98] ${
                    isSelected
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-[var(--accent-primary)] font-semibold'
                      : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {layer.code} · {layer.title.split(' ')[0]}
                </button>
              );
            })}
          </div>

          <div className="p-5 rounded-2xl bg-[var(--surface-card)] editorial-card space-y-3">
            <div>
              <p className="font-mono text-xs text-[var(--accent-text)] font-semibold">
                Lapisan {activeLayer.code} · {activeLayer.subtitle}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-[var(--ink-primary)]">
                {activeLayer.title}
              </h3>
            </div>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              {activeLayer.detail}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeLayer.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-1 rounded-md font-mono text-xs bg-[var(--surface-band)] text-[var(--ink-tag)] border border-[var(--border-subtle)]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
