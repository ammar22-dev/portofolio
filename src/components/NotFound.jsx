import { ArrowLeft, FolderKanban, Search } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { PROJECTS } from '../data/portfolioData';
import { MaskLine } from './MotionPrimitives';

export function NotFound({ path = '', onOpenCommand }) {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="pt-28 pb-20 sm:pt-36 sm:pb-28 bg-[var(--surface-ground)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="font-mono text-xs text-[var(--accent-text)] font-semibold">
              404
            </span>
            <span className="h-px w-6 bg-[var(--accent-primary)]" aria-hidden="true" />
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              Halaman Tidak Ditemukan
            </span>
          </div>

          <h1
            id="not-found-heading"
            className="font-display text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold text-[var(--ink-primary)] tracking-[-0.04em] leading-[1.02]"
          >
            <MaskLine onMount>
              Tautan{' '}
              <span
                style={{ fontFamily: 'var(--font-serif)' }}
                className="italic font-normal text-[var(--accent-text)] tracking-normal"
              >
                tidak ditemukan
              </span>{' '}
              di arsip ini.
            </MaskLine>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-xl">
            Halaman atau studi kasus yang Anda tuju belum tersedia atau alamatnya sudah berubah. Gunakan tombol di bawah untuk kembali ke halaman aktif.
          </p>

          {path && (
            <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--ink-secondary)] break-all">
              <span className="text-[var(--ink-muted)] shrink-0">PATH:</span>
              <span className="text-[var(--ink-primary)]">{path}</span>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <RouteLink
              to="/"
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </RouteLink>

            <RouteLink
              to="/proyek"
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] editorial-card active:scale-[0.98] transition-all duration-150"
            >
              <FolderKanban className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
              <span>Lihat {PROJECTS.length} Studi Kasus</span>
            </RouteLink>

            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[var(--surface-band)] text-[var(--ink-secondary)] border border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] active:scale-[0.98] transition-all duration-150"
              >
                <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pencarian Cepat</span>
                <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-[var(--surface-card)] border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--ink-muted)]">
                  Ctrl K
                </kbd>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
