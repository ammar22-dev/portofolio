/**
 * Single source of truth for the 5 curated, WCAG-AA-verified editorial accent palettes.
 * Every palette maintains the exact same hue family across Dark Mode, Light Mode,
 * inverted surfaces, Vanta 3D Waves, Hero 3D Sculpture, and Contact 3D Globe.
 */
export const ACCENT_PALETTES = [
  {
    id: 'emerald',
    name: 'Emerald',
    label: 'Aksen Emerald (Hijau Zamrud)',
    swatchDark: '#2ED39A',
    swatchLight: '#047857',
    wave: {
      dark: { color: 0x0b2c25, shininess: 44 },
      light: { color: 0x0e6b50, shininess: 36 },
    },
    orb: {
      dark: {
        wireframe: 0x2ed39a,
        core: 0x123a32,
        ringPrimary: 0x67d4ce,
        ringSecondary: 0x3b4559,
        nodes: 0x67d4ce,
        coreOpacity: 0.28,
        wireOpacity: 0.52,
      },
      light: {
        wireframe: 0x047857,
        core: 0xb7ead9,
        ringPrimary: 0x059669,
        ringSecondary: 0xb8b0a0,
        nodes: 0x047857,
        coreOpacity: 0.24,
        wireOpacity: 0.44,
      },
    },
    globePin: {
      dark: 0x047857,
      light: 0x34d399,
    },
  },
  {
    id: 'cobalt',
    name: 'Cobalt',
    label: 'Aksen Cobalt (Biru Studio)',
    swatchDark: '#60A5FA',
    swatchLight: '#1D4ED8',
    wave: {
      dark: { color: 0x0c2142, shininess: 48 },
      light: { color: 0x2654ba, shininess: 36 },
    },
    orb: {
      dark: {
        wireframe: 0x60a5fa,
        core: 0x142a4f,
        ringPrimary: 0x93c5fd,
        ringSecondary: 0x384660,
        nodes: 0x93c5fd,
        coreOpacity: 0.28,
        wireOpacity: 0.54,
      },
      light: {
        wireframe: 0x1d4ed8,
        core: 0xc5d8fb,
        ringPrimary: 0x2563eb,
        ringSecondary: 0xb8b0a0,
        nodes: 0x1d4ed8,
        coreOpacity: 0.24,
        wireOpacity: 0.44,
      },
    },
    globePin: {
      dark: 0x1d4ed8,
      light: 0x60a5fa,
    },
  },
  {
    id: 'amber',
    name: 'Amber',
    label: 'Aksen Amber (Emas Hangat)',
    swatchDark: '#F5B041',
    swatchLight: '#B45309',
    wave: {
      dark: { color: 0x2d1f0d, shininess: 46 },
      light: { color: 0x9a4d12, shininess: 36 },
    },
    orb: {
      dark: {
        wireframe: 0xf5b041,
        core: 0x3f2a10,
        ringPrimary: 0xf8c471,
        ringSecondary: 0x4b4338,
        nodes: 0xf8c471,
        coreOpacity: 0.28,
        wireOpacity: 0.54,
      },
      light: {
        wireframe: 0xb45309,
        core: 0xf5ddb8,
        ringPrimary: 0xd97706,
        ringSecondary: 0xb8b0a0,
        nodes: 0x9a4406,
        coreOpacity: 0.24,
        wireOpacity: 0.44,
      },
    },
    globePin: {
      dark: 0x9a4406,
      light: 0xfbbf24,
    },
  },
  {
    id: 'rose',
    name: 'Rose',
    label: 'Aksen Rose (Merah Editorial)',
    swatchDark: '#FB7185',
    swatchLight: '#BE123C',
    wave: {
      dark: { color: 0x32121d, shininess: 46 },
      light: { color: 0x9f1e3e, shininess: 36 },
    },
    orb: {
      dark: {
        wireframe: 0xfb7185,
        core: 0x441928,
        ringPrimary: 0xfda4af,
        ringSecondary: 0x4e3c45,
        nodes: 0xfda4af,
        coreOpacity: 0.28,
        wireOpacity: 0.54,
      },
      light: {
        wireframe: 0xbe123c,
        core: 0xf9cdd8,
        ringPrimary: 0xe11d48,
        ringSecondary: 0xb8b0a0,
        nodes: 0xbe123c,
        coreOpacity: 0.24,
        wireOpacity: 0.44,
      },
    },
    globePin: {
      dark: 0xbe123c,
      light: 0xfb7185,
    },
  },
  {
    id: 'indigo',
    name: 'Indigo',
    label: 'Aksen Indigo (Nila Elegan)',
    swatchDark: '#A5B4FC',
    swatchLight: '#4338CA',
    wave: {
      dark: { color: 0x1a1c3f, shininess: 46 },
      light: { color: 0x4338ca, shininess: 36 },
    },
    orb: {
      dark: {
        wireframe: 0xa5b4fc,
        core: 0x242657,
        ringPrimary: 0xc7d2fe,
        ringSecondary: 0x3f435d,
        nodes: 0xc7d2fe,
        coreOpacity: 0.28,
        wireOpacity: 0.54,
      },
      light: {
        wireframe: 0x4338ca,
        core: 0xd4d6fb,
        ringPrimary: 0x4f46e5,
        ringSecondary: 0xb8b0a0,
        nodes: 0x4338ca,
        coreOpacity: 0.24,
        wireOpacity: 0.44,
      },
    },
    globePin: {
      dark: 0x4338ca,
      light: 0xa5b4fc,
    },
  },
];

export const VALID_ACCENTS = ACCENT_PALETTES.map((p) => p.id);

export function normalizeAccent(value) {
  if (value === 'cyan') return 'cobalt';
  return VALID_ACCENTS.includes(value) ? value : 'emerald';
}

export function getAccentPalette(accent) {
  const safeId = normalizeAccent(accent);
  return ACCENT_PALETTES.find((p) => p.id === safeId) || ACCENT_PALETTES[0];
}
