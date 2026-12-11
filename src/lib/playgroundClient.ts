import { SITE_CONFIG } from '../config/site';
import { buildSignedEdgeHeaders } from './edgeProof';
import type { KaraokeSegment, PlaygroundMode } from '../types/landing';

export const PLAYGROUND_DAILY_LIMIT = 20;
export const PLAYGROUND_COOLDOWN_MS = 2500;
export const PLAYGROUND_MAX_CHARS = 160;
const STORAGE_KEY = 'taksit_playground_quota_v1';

interface LocalQuotaState {
  dayKey: string;
  used: number;
  lastCallAt: number;
}

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function readClientQuota(): { remaining: number; limit: number; cooldownRemainingMs: number } {
  const dayKey = getTodayKey();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { remaining: PLAYGROUND_DAILY_LIMIT, limit: PLAYGROUND_DAILY_LIMIT, cooldownRemainingMs: 0 };
    }
    const parsed = JSON.parse(raw) as Partial<LocalQuotaState>;
    if (parsed.dayKey !== dayKey) {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ dayKey, used: 0, lastCallAt: 0 } satisfies LocalQuotaState)
      );
      return { remaining: PLAYGROUND_DAILY_LIMIT, limit: PLAYGROUND_DAILY_LIMIT, cooldownRemainingMs: 0 };
    }
    const used = Math.max(0, Number(parsed.used || 0));
    const lastCallAt = Number(parsed.lastCallAt || 0);
    const cooldownRemainingMs = Math.max(0, PLAYGROUND_COOLDOWN_MS - (Date.now() - lastCallAt));
    return {
      remaining: Math.max(0, PLAYGROUND_DAILY_LIMIT - used),
      limit: PLAYGROUND_DAILY_LIMIT,
      cooldownRemainingMs,
    };
  } catch {
    return { remaining: PLAYGROUND_DAILY_LIMIT, limit: PLAYGROUND_DAILY_LIMIT, cooldownRemainingMs: 0 };
  }
}

function recordClientQuotaUse(serverRemaining?: number) {
  const dayKey = getTodayKey();
  try {
    const prev = readClientQuota();
    const nextUsed =
      typeof serverRemaining === 'number'
        ? Math.max(0, PLAYGROUND_DAILY_LIMIT - serverRemaining)
        : Math.min(PLAYGROUND_DAILY_LIMIT, PLAYGROUND_DAILY_LIMIT - prev.remaining + 1);
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        dayKey,
        used: nextUsed,
        lastCallAt: Date.now(),
      } satisfies LocalQuotaState)
    );
  } catch {
    // Ignore storage restriction
  }
}

export interface PlaygroundResult {
  ok: boolean;
  rateLimited?: boolean;
  retryAfterSeconds?: number;
  errorMessage?: string;
  mode: PlaygroundMode;
  cleanText?: string;
  censoredCount?: number;
  translatedText?: string;
  segments?: KaraokeSegment[];
  latencyMs?: number;
  sourceLabel?: string;
  remainingToday: number;
}

const LOCAL_BAD_WORDS = [
  'anjing',
  'anjir',
  'babi',
  'bangsat',
  'bajingan',
  'brengsek',
  'tolol',
  'goblok',
  'kontol',
  'memek',
  'jancok',
  'jancuk',
  'ngentot',
  'kampret',
  'asu',
  'bacot',
  'fuck',
  'shit',
  'bitch',
  'asshole',
];

function sanitizeCleanInput(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, PLAYGROUND_MAX_CHARS);
}

function runOfflineFallback(
  mode: PlaygroundMode,
  cleanInput: string,
  sourceLang: string,
  targetLang: string,
  remainingAfter: number
): PlaygroundResult {
  let censoredCount = 0;
  let outputText = cleanInput;
  for (const bad of LOCAL_BAD_WORDS) {
    const re = new RegExp(`\\b${bad}\\b`, 'gi');
    outputText = outputText.replace(re, () => {
      censoredCount += 1;
      return '[SENSOR]';
    });
  }

  if (mode === 'censor') {
    return {
      ok: true,
      mode,
      cleanText: outputText,
      censoredCount,
      latencyMs: 14,
      sourceLabel: 'Mode Demo Browser',
      remainingToday: remainingAfter,
    };
  }

  if (mode === 'karaoke') {
    const words = outputText.split(/\s+/).filter(Boolean).slice(0, 28);
    let cursor = 0;
    const segments: KaraokeSegment[] = words.map((word) => {
      const duration = Math.min(560, Math.max(220, word.length * 48 + 120));
      const item: KaraokeSegment = {
        word,
        start_ms: cursor,
        end_ms: cursor + duration,
        censored: word.includes('[SENSOR]'),
      };
      cursor += duration + 40;
      return item;
    });
    return {
      ok: true,
      mode,
      segments,
      censoredCount,
      latencyMs: 16,
      sourceLabel: 'Demo Karaoke',
      remainingToday: remainingAfter,
    };
  }

  const samples: Record<string, string> = {
    'push mid now': 'Maju tengah sekarang!',
    'watch out behind you': 'Awas di belakangmu!',
    'low health, find cover': 'Darah sekarat, cari perlindungan!',
    '今だ、背後に注意しろ！': 'Sekarang! Awas ada musuh di belakang!',
    '気をつけて': 'Hati-hati!',
  };
  const translated =
    samples[cleanInput.toLowerCase()] ||
    samples[cleanInput] ||
    `[Arti ${sourceLang.toUpperCase()} -> ${targetLang.toUpperCase()}] ${cleanInput}`;

  return {
    ok: true,
    mode: 'translate',
    translatedText: translated,
    latencyMs: 38,
    sourceLabel: 'Demo Terjemahan',
    remainingToday: remainingAfter,
  };
}

export async function runPlaygroundRequest(params: {
  mode: PlaygroundMode;
  text: string;
  sourceLang: string;
  targetLang: string;
  honeypot?: string;
}): Promise<PlaygroundResult> {
  const quota = readClientQuota();
  if (quota.remaining <= 0) {
    return {
      ok: false,
      rateLimited: true,
      mode: params.mode,
      errorMessage:
        'Jatah 20 kali cobain hari ini sudah habis. Download aplikasinya biar bisa pakai sepuasnya.',
      remainingToday: 0,
    };
  }

  if (quota.cooldownRemainingMs > 0) {
    return {
      ok: false,
      rateLimited: true,
      retryAfterSeconds: Math.ceil(quota.cooldownRemainingMs / 1000),
      mode: params.mode,
      errorMessage: `Tunggu ${Math.ceil(quota.cooldownRemainingMs / 1000)} detik sebelum tes lagi ya.`,
      remainingToday: quota.remaining,
    };
  }

  const cleanInput = sanitizeCleanInput(params.text);
  if (!cleanInput) {
    return {
      ok: false,
      mode: params.mode,
      errorMessage: 'Ketik kalimat yang mau dites dulu.',
      remainingToday: quota.remaining,
    };
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 5000);

  try {
    const signedHeaders = await buildSignedEdgeHeaders({
      'Content-Type': 'application/json',
    });

    const res = await fetch(`${SITE_CONFIG.edgeBase}/api/edge/try`, {
      method: 'POST',
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      headers: signedHeaders,
      body: JSON.stringify({
        mode: params.mode,
        text: cleanInput,
        sourceLang: params.sourceLang,
        targetLang: params.targetLang,
        _hp: params.honeypot || '',
      }),
      signal: controller.signal,
    });

    const data = (await res.json().catch(() => ({}))) as Record<string, any>;

    if (res.status === 429) {
      const rem = typeof data.remaining_today === 'number' ? data.remaining_today : quota.remaining;
      recordClientQuotaUse(rem);
      return {
        ok: false,
        rateLimited: true,
        retryAfterSeconds: Number(data.retry_after_seconds || 10),
        mode: params.mode,
        errorMessage:
          typeof data.error === 'string'
            ? data.error
            : 'Keseringan klik nih. Tunggu sebentar ya.',
        remainingToday: rem,
      };
    }

    if (!res.ok) {
      return {
        ok: false,
        mode: params.mode,
        errorMessage: typeof data.error === 'string' ? data.error : 'Lagi gagal memproses tes.',
        remainingToday: quota.remaining,
      };
    }

    const remainingToday =
      typeof data.remaining_today === 'number' ? data.remaining_today : Math.max(0, quota.remaining - 1);
    recordClientQuotaUse(remainingToday);

    return {
      ok: true,
      mode: params.mode,
      cleanText: typeof data.clean_text === 'string' ? data.clean_text : undefined,
      censoredCount: typeof data.censored_count === 'number' ? data.censored_count : 0,
      translatedText: typeof data.translated_text === 'string' ? data.translated_text : undefined,
      segments: Array.isArray(data.segments) ? (data.segments as KaraokeSegment[]) : undefined,
      latencyMs: typeof data.latency_ms === 'number' ? data.latency_ms : 25,
      sourceLabel: data.source === 'cloud-pintar' ? 'Mode Cloud Pintar' : 'Perisai Langsung',
      remainingToday,
    };
  } catch {
    const nextRemaining = Math.max(0, quota.remaining - 1);
    recordClientQuotaUse(nextRemaining);
    return runOfflineFallback(
      params.mode,
      cleanInput,
      params.sourceLang,
      params.targetLang,
      nextRemaining
    );
  } finally {
    window.clearTimeout(timeout);
  }
}
