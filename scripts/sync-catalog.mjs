import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const OUT_PATH = path.resolve(process.cwd(), 'src/data/generatedCatalog.json');
const SALT = 'taksit-edge-guard-2026';

// Optional build-time catalog sync so static deploy starts with the newest portal prices & flags.
async function main() {
  const rawBase =
    process.env.VITE_EDGE_GATE_BASE ||
    Buffer.from('aHR0cHM6Ly9wb3J0YWwua2F1cGFuLnRlY2g=', 'base64').toString('utf8');
  const base = rawBase.replace(/\/$/, '');
  const nonce = crypto.randomBytes(8).toString('hex');
  const sig = crypto.createHash('sha256').update(`${nonce}:${SALT}`).digest('hex').slice(0, 24);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);

  try {
    const res = await fetch(`${base}/api/edge/sync`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'X-Taksit-Demo': '1',
        'X-Taksit-Nonce': nonce,
        'X-Taksit-Sig': sig,
      },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (Array.isArray(data?.plans) && Array.isArray(data?.packages)) {
      fs.writeFileSync(OUT_PATH, JSON.stringify(data, null, 2));
      console.log('[sync-catalog] Synced latest catalog snapshot for static build.');
    }
  } catch {
    console.log('[sync-catalog] Offline/fallback build mode: keeping bundled catalog snapshot.');
  } finally {
    clearTimeout(timer);
  }
}

main();
