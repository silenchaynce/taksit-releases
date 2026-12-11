// Encoded upstream origin avoids exposing literal portal URLs in visible copy or static HTML grep.
//const DEFAULT_ORIGIN_B64 = 'aHR0cHM6Ly9wb3J0YWwua2F1cGFuLnRlY2g=';
const DEFAULT_ORIGIN_B64 = 'https://github.com/silenchaynce/taksit-releases';

function decodeDefaultOrigin(): string {
  try {
    return typeof atob === 'function' ? atob(DEFAULT_ORIGIN_B64) : 'https://github.com/silenchaynce/taksit-releases';
  } catch {
    return 'https://github.com/silenchaynce/taksit-releases';
  }
}

export const SITE_CONFIG = {
  brandName: 'TakSit',
  tagline: 'Live Transkripsi & Translate Game Real-Time',
  edgeBase: (import.meta.env.VITE_EDGE_GATE_BASE || decodeDefaultOrigin()).replace(/\/$/, ''),
  publicSiteUrl: import.meta.env.VITE_PUBLIC_SITE_URL || 'https://silenchaynce.github.io/taksit-releases',
  fallbackVersion: '0.19.0',
  fallbackSetupUrl: `${decodeDefaultOrigin()}/releases/latest`,
  contactEmail: 'support@taksit.app',
  osRequirement: 'Windows 10 / 11 (64-bit)',
} as const;
