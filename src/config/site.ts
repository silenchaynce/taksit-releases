// Encoded upstream origin avoids exposing literal portal URLs in visible copy or static HTML grep.
const DEFAULT_ORIGIN_B64 = 'aHR0cHM6Ly9wb3J0YWwua2F1cGFuLnRlY2g=';

function decodeDefaultOrigin(): string {
  try {
    return typeof atob === 'function' ? atob(DEFAULT_ORIGIN_B64) : 'https://portal.kaupan.tech';
  } catch {
    return 'https://portal.kaupan.tech';
  }
}

export const SITE_CONFIG = {
  brandName: 'TakSit',
  tagline: 'Live Transkripsi & Translate Game Real-Time',
  edgeBase: (import.meta.env.VITE_EDGE_GATE_BASE || decodeDefaultOrigin()).replace(/\/$/, ''),
  publicSiteUrl: import.meta.env.VITE_PUBLIC_SITE_URL || 'https://silenchaynce.github.io/taksit-releases',
  fallbackVersion: '0.19.0',
  fallbackSetupUrl: `${decodeDefaultOrigin()}/releases/Taksit-0.19.0-win-Setup.exe`,
  contactEmail: 'support@kaupan.tech',
  osRequirement: 'Windows 10 / 11 (64-bit)',
} as const;
