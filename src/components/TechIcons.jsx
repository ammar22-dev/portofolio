import { useId } from 'react';
import {
  siCss,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLaravel,
  siMysql,
  siNodedotjs,
  siPhp,
  siReact,
  siTailwindcss,
} from 'simple-icons';

const SIMPLE_ICON_MAP = {
  html: siHtml5,
  css: siCss,
  javascript: siJavascript,
  react: siReact,
  tailwind: siTailwindcss,
  nodejs: siNodedotjs,
  php: siPhp,
  laravel: siLaravel,
  mysql: siMysql,
  git: siGit,
  github: siGithub,
  figma: siFigma,
};

// Authentic brand colors calibrated for clean legibility on both Dark and Light surfaces
const BRAND_COLORS = {
  html: { dark: '#E34F26', light: '#E34F26' },
  css: { dark: '#9B72F2', light: '#663399' },
  javascript: { dark: '#F7DF1E', light: '#C89B00' },
  react: { dark: '#61DAFB', light: '#0284C7' },
  tailwind: { dark: '#38BDF8', light: '#0891B2' },
  nodejs: { dark: '#68B857', light: '#44883E' },
  php: { dark: '#99A0E0', light: '#5F64A0' },
  laravel: { dark: '#FF3B30', light: '#E02418' },
  mysql: { dark: '#5FA8D3', light: '#00618A' },
  git: { dark: '#F05032', light: '#DE3F22' },
  github: { dark: 'currentColor', light: 'currentColor' },
  vscode: { dark: '#38A8FF', light: '#007ACC' },
  antigravity: { dark: '#4285F4', light: '#4285F4' },
  figma: { dark: '#F24E1E', light: '#F24E1E' },
};

const ANTIGRAVITY_PATH =
  'M12 2.4C10.1 2.4 8.65 3.85 7.45 6.45C5.6 10.45 3.95 14.3 2.55 18.25C1.9 20.05 3.25 21.6 5.05 21.35C6.6 21.15 7.7 19.75 8.85 17.9C10.05 15.95 11.0 13.7 12 13.7C13.0 13.7 13.95 15.95 15.15 17.9C16.3 19.75 17.4 21.15 18.95 21.35C20.75 21.6 22.1 20.05 21.45 18.25C20.05 14.3 18.4 10.45 16.55 6.45C15.35 3.85 13.9 2.4 12 2.4Z';

/**
 * Official vector brand icons powered by simple-icons + crisp vectors for VS Code & Google Antigravity IDE.
 * Supports monochrome (currentColor) for UI badges and authentic brand colors (`colored`) for logo strips.
 */
export function TechIcon({ name, className = 'w-4 h-4', colored = false, theme = 'dark' }) {
  const uid = useId().replace(/:/g, '');
  const brandFill = colored
    ? BRAND_COLORS[name]?.[theme === 'light' ? 'light' : 'dark'] || 'currentColor'
    : 'currentColor';

  if (name === 'figma' && colored) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M8.5 2H12V8.5H8.5C6.705 8.5 5.25 7.045 5.25 5.25C5.25 3.455 6.705 2 8.5 2Z" fill="#F24E1E" />
        <path d="M12 2H15.5C17.295 2 18.75 3.455 18.75 5.25C18.75 7.045 17.295 8.5 15.5 8.5H12V2Z" fill="#FF7262" />
        <path d="M12 8.5H15.5C17.295 8.5 18.75 9.955 18.75 11.75C18.75 13.545 17.295 15 15.5 15C13.705 15 12.25 13.545 12.25 11.75V8.5H12Z" fill="#1ABCFE" />
        <path d="M8.5 8.5H12V15H8.5C6.705 15 5.25 13.545 5.25 11.75C5.25 9.955 6.705 8.5 8.5 8.5Z" fill="#A259FF" />
        <path d="M8.5 15H12V18.25C12 20.045 10.545 21.5 8.75 21.5C6.955 21.5 5.5 20.045 5.5 18.25C5.5 16.455 6.705 15 8.5 15Z" fill="#0ACF83" />
      </svg>
    );
  }

  const officialIcon = SIMPLE_ICON_MAP[name];
  if (officialIcon) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill={brandFill}
        className={className}
        aria-hidden="true"
      >
        <path d={officialIcon.path} />
      </svg>
    );
  }

  if (name === 'vscode') {
    return (
      <svg viewBox="0 0 24 24" fill={brandFill} className={className} aria-hidden="true">
        <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />
      </svg>
    );
  }

  if (name === 'antigravity') {
    if (!colored) {
      return (
        <svg viewBox="0 0 24 24" fill={brandFill} className={className} aria-hidden="true">
          <path d={ANTIGRAVITY_PATH} />
        </svg>
      );
    }

    const clipId = `ag-clip-${uid}`;
    const redId = `ag-red-${uid}`;
    const yellowId = `ag-yellow-${uid}`;
    const greenId = `ag-green-${uid}`;
    const blueId = `ag-blue-${uid}`;

    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <path d={ANTIGRAVITY_PATH} />
          </clipPath>
          <radialGradient id={blueId} cx="62%" cy="24%" r="62%">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="100%" stopColor="#4285F4" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={redId} cx="26%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#EA4335" />
            <stop offset="100%" stopColor="#EA4335" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={yellowId} cx="20%" cy="88%" r="52%">
            <stop offset="0%" stopColor="#FBBC05" />
            <stop offset="100%" stopColor="#FBBC05" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={greenId} cx="80%" cy="84%" r="56%">
            <stop offset="0%" stopColor="#34A853" />
            <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect width="24" height="24" fill="#4285F4" />
          <rect width="24" height="24" fill={`url(#${redId})`} />
          <rect width="24" height="24" fill={`url(#${yellowId})`} />
          <rect width="24" height="24" fill={`url(#${greenId})`} />
          <rect width="24" height="24" fill={`url(#${blueId})`} />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2.5" stroke={brandFill} strokeWidth="1.8" />
    </svg>
  );
}
