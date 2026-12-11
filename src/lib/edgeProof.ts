const EDGE_GUARD_SALT = 'taksit-edge-guard-2026';

function randomNonce(): string {
  const bytes = new Uint8Array(8);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function sha256HexPrefix(input: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(input);
    const digest = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0'))
      .join('')
      .slice(0, 24);
  }
  return '';
}

export async function buildSignedEdgeHeaders(extra: Record<string, string> = {}): Promise<Record<string, string>> {
  const nonce = randomNonce();
  const sig = await sha256HexPrefix(`${nonce}:${EDGE_GUARD_SALT}`);
  return {
    'X-Taksit-Demo': '1',
    'X-Taksit-Nonce': nonce,
    'X-Taksit-Sig': sig,
    ...extra,
  };
}
