import { SITE_CONFIG } from '../config/site';
import { FALLBACK_CATALOG } from '../data/fallbackCatalog';
import generatedCatalog from '../data/generatedCatalog.json';
import { buildSignedEdgeHeaders } from './edgeProof';
import type { PublicCatalogData } from '../types/landing';

export function getInitialCatalog(): PublicCatalogData {
  const snap = generatedCatalog as Partial<PublicCatalogData> | null;
  if (snap && Array.isArray(snap.plans) && snap.plans.length > 0 && Array.isArray(snap.packages)) {
    return {
      version: snap.version || FALLBACK_CATALOG.version,
      setup_download_url: snap.setup_download_url || FALLBACK_CATALOG.setup_download_url,
      portable_download_url: snap.portable_download_url ?? null,
      plans: snap.plans,
      packages: snap.packages,
      updated_at: snap.updated_at || FALLBACK_CATALOG.updated_at,
    };
  }
  return FALLBACK_CATALOG;
}

export async function fetchPublicCatalog(signal?: AbortSignal): Promise<{
  catalog: PublicCatalogData;
  isLiveSynced: boolean;
}> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 4500);

  if (signal) {
    signal.addEventListener('abort', () => controller.abort(), { once: true });
  }

  try {
    const headers = await buildSignedEdgeHeaders({ Accept: 'application/json' });
    const res = await fetch(`${SITE_CONFIG.edgeBase}/api/edge/sync`, {
      method: 'GET',
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      headers,
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = (await res.json()) as Partial<PublicCatalogData>;
    if (!Array.isArray(data.plans) || !Array.isArray(data.packages)) {
      throw new Error('Catalog payload invalid');
    }

    return {
      catalog: {
        version: data.version || FALLBACK_CATALOG.version,
        setup_download_url: data.setup_download_url || FALLBACK_CATALOG.setup_download_url,
        portable_download_url: data.portable_download_url ?? null,
        plans: data.plans,
        packages: data.packages,
        updated_at: data.updated_at || new Date().toISOString(),
      },
      isLiveSynced: true,
    };
  } catch {
    return {
      catalog: getInitialCatalog(),
      isLiveSynced: false,
    };
  } finally {
    window.clearTimeout(timeout);
  }
}

export function formatRupiah(amount: number): string {
  if (amount <= 0) return 'Rp 0';
  return `Rp ${amount.toLocaleString('id-ID')}`;
}
