import { useEffect, useRef, useState } from 'react';
import {
  MicrophoneStage,
  Play,
  ShieldCheck,
  Translate,
  WarningCircle,
} from '@phosphor-icons/react';
import {
  PLAYGROUND_COOLDOWN_MS,
  PLAYGROUND_MAX_CHARS,
  readClientQuota,
  runPlaygroundRequest,
  type PlaygroundResult,
} from '../lib/playgroundClient';
import type { PlaygroundMode } from '../types/landing';

interface PlaygroundSectionProps {
  setupDownloadUrl: string;
}

const PRESETS: Record<PlaygroundMode, Array<{ label: string; text: string; src?: string; tgt?: string }>> = {
  translate: [
    { label: 'Game Inggris', text: 'Push mid now', src: 'en', tgt: 'id' },
    { label: 'Dialog Jepang', text: '今だ、背後に注意しろ！', src: 'ja', tgt: 'id' },
    { label: 'Warning Darah', text: 'Low health, find cover', src: 'en', tgt: 'id' },
  ],
  karaoke: [
    { label: 'Opening Live', text: 'Halo semuanya selamat datang di live santai hari ini!' },
    { label: 'Callout Mabar', text: 'Kita kumpul di tengah terus gas objektif sekarang' },
  ],
  censor: [
    { label: 'Keceplosan', text: 'Ayo maju sekarang anjing jangan tolol di lane!' },
    { label: 'Kalimat Aman', text: 'Mantap tim, kita langsung amankan objektif utama.' },
  ],
};

export function PlaygroundSection({ setupDownloadUrl }: PlaygroundSectionProps) {
  const [mode, setMode] = useState<PlaygroundMode>('translate');
  const [inputText, setInputText] = useState<string>(PRESETS.translate[0].text);
  const [sourceLang, setSourceLang] = useState<string>('en');
  const [targetLang, setTargetLang] = useState<string>('id');
  const [honeypot, setHoneypot] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<PlaygroundResult | null>(null);
  const [remainingToday, setRemainingToday] = useState<number>(20);
  const [cooldownSec, setCooldownSec] = useState<number>(0);
  const [activeKaraokeIndex, setActiveKaraokeIndex] = useState<number>(-1);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const q = readClientQuota();
    setRemainingToday(q.remaining);
    if (q.cooldownRemainingMs > 0) {
      setCooldownSec(Math.ceil(q.cooldownRemainingMs / 1000));
    }
  }, []);

  useEffect(() => {
    if (cooldownSec <= 0) return;
    const id = window.setInterval(() => {
      const q = readClientQuota();
      const secs = Math.ceil(q.cooldownRemainingMs / 1000);
      setCooldownSec(secs > 0 ? secs : 0);
    }, 500);
    return () => window.clearInterval(id);
  }, [cooldownSec]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleModeChange = (nextMode: PlaygroundMode) => {
    setMode(nextMode);
    const first = PRESETS[nextMode][0];
    setInputText(first.text);
    if (first.src) setSourceLang(first.src);
    if (first.tgt) setTargetLang(first.tgt);
    setResult(null);
    setActiveKaraokeIndex(-1);
  };

  const animateKaraoke = (segmentCount: number) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setActiveKaraokeIndex(0);
    let idx = 0;
    const step = () => {
      idx += 1;
      if (idx < segmentCount) {
        setActiveKaraokeIndex(idx);
        timerRef.current = window.setTimeout(step, 340);
      } else {
        setActiveKaraokeIndex(segmentCount);
      }
    };
    if (segmentCount > 0) {
      timerRef.current = window.setTimeout(step, 320);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || cooldownSec > 0) return;

    setLoading(true);
    setActiveKaraokeIndex(-1);
    const response = await runPlaygroundRequest({
      mode,
      text: inputText,
      sourceLang,
      targetLang,
      honeypot,
    });
    setLoading(false);
    setResult(response);
    setRemainingToday(response.remainingToday);
    setCooldownSec(Math.ceil(PLAYGROUND_COOLDOWN_MS / 1000));

    if (response.ok && response.mode === 'karaoke' && response.segments) {
      animateKaraoke(response.segments.length);
    }
  };

  return (
    <section id="playground" className="scroll-mt-24 border-t border-[#263142] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left short intro + quota */}
          <div className="lg:col-span-5">
            <p className="font-mono-num text-xs font-semibold uppercase tracking-[0.18em] text-[#2DD49F]">
              PLAYGROUND GRATIS
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-[-0.03em] text-[#EEF2F6] sm:text-4xl">
              Cobain Translate &amp; Karaoke Di Sini
            </h2>
            <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-[#9CA9BA]">
              Nggak usah daftar akun. Pilih mode di samping terus langsung tes hasilnya.
            </p>

            <div className="mt-7 border-t border-[#263142] pt-5">
              <div className="flex items-center justify-between font-mono-num text-xs">
                <span className="text-[#9CA9BA]">JATAH TES BROWSER HARI INI</span>
                <span className={remainingToday > 3 ? 'text-[#2DD49F]' : 'text-[#F26464]'}>
                  {remainingToday} / 20
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1C2532]">
                <div
                  className="h-full rounded-full bg-[#2DD49F] transition-all duration-300"
                  style={{ width: `${(remainingToday / 20) * 100}%` }}
                />
              </div>
              <p className="mt-3 text-xs text-[#6D7B8F]">
                Mau pakai full tanpa limit web?{' '}
                <a
                  href={setupDownloadUrl}
                  referrerPolicy="no-referrer"
                  className="text-[#EEF2F6] underline hover:text-[#2DD49F]"
                >
                  Download versi Windows
                </a>
                .
              </p>
            </div>
          </div>

          {/* Right interactive workbench */}
          <div className="rounded-xl border border-[#263142] bg-[#151C26] p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap gap-2 border-b border-[#263142] pb-4" role="tablist" aria-label="Pilih mode tes">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'translate'}
                onClick={() => handleModeChange('translate')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  mode === 'translate'
                    ? 'bg-[#2DD49F] text-[#062017]'
                    : 'border border-[#263142] bg-[#0E131A] text-[#9CA9BA] hover:text-[#EEF2F6]'
                }`}
              >
                <Translate size={16} weight="bold" aria-hidden="true" />
                <span>Translate Game</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={mode === 'karaoke'}
                onClick={() => handleModeChange('karaoke')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  mode === 'karaoke'
                    ? 'bg-[#2DD49F] text-[#062017]'
                    : 'border border-[#263142] bg-[#0E131A] text-[#9CA9BA] hover:text-[#EEF2F6]'
                }`}
              >
                <MicrophoneStage size={16} weight="bold" aria-hidden="true" />
                <span>Live Karaoke</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={mode === 'censor'}
                onClick={() => handleModeChange('censor')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  mode === 'censor'
                    ? 'bg-[#2DD49F] text-[#062017]'
                    : 'border border-[#263142] bg-[#0E131A] text-[#9CA9BA] hover:text-[#EEF2F6]'
                }`}
              >
                <ShieldCheck size={16} weight="bold" aria-hidden="true" />
                <span>Bonus Sensor</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="pg-hp">Jangan diisi</label>
                <input
                  id="pg-hp"
                  name="_hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-num text-[11px] uppercase tracking-wider text-[#6D7B8F]">
                  Contoh:
                </span>
                {PRESETS[mode].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setInputText(preset.text);
                      if (preset.src) setSourceLang(preset.src);
                      if (preset.tgt) setTargetLang(preset.tgt);
                      setResult(null);
                    }}
                    className="rounded-md border border-[#263142] bg-[#0E131A] px-2.5 py-1 text-xs text-[#9CA9BA] transition-colors hover:border-[#2DD49F]/60 hover:text-[#EEF2F6]"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {mode === 'translate' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="pg-src" className="block text-xs font-medium text-[#9CA9BA]">
                      Dari Bahasa
                    </label>
                    <select
                      id="pg-src"
                      value={sourceLang}
                      onChange={(e) => setSourceLang(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#263142] bg-[#0E131A] px-3 py-2 text-sm text-[#EEF2F6]"
                    >
                      <option value="en">Inggris</option>
                      <option value="ja">Jepang</option>
                      <option value="ko">Korea</option>
                      <option value="id">Indonesia</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="pg-tgt" className="block text-xs font-medium text-[#9CA9BA]">
                      Ke Bahasa
                    </label>
                    <select
                      id="pg-tgt"
                      value={targetLang}
                      onChange={(e) => setTargetLang(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#263142] bg-[#0E131A] px-3 py-2 text-sm text-[#EEF2F6]"
                    >
                      <option value="id">Indonesia</option>
                      <option value="en">Inggris</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="pg-input" className="text-xs font-medium text-[#9CA9BA]">
                    Kalimat Tes
                  </label>
                  <span className="font-mono-num text-[11px] text-[#6D7B8F]">
                    {inputText.length} / {PLAYGROUND_MAX_CHARS}
                  </span>
                </div>
                <textarea
                  id="pg-input"
                  rows={2}
                  maxLength={PLAYGROUND_MAX_CHARS}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ketik kalimat di sini..."
                  className="mt-1.5 w-full resize-none rounded-lg border border-[#263142] bg-[#0E131A] px-3.5 py-2.5 text-sm text-[#EEF2F6] placeholder:text-[#6D7B8F]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={loading || cooldownSec > 0 || remainingToday <= 0}
                  className="inline-flex items-center gap-2 rounded-full bg-[#2DD49F] px-5 py-2.5 text-sm font-bold text-[#062017] transition-colors hover:bg-[#45E3B1] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Play size={15} weight="bold" aria-hidden="true" />
                  <span>
                    {loading
                      ? 'Sebentar...'
                      : cooldownSec > 0
                        ? `Jeda ${cooldownSec}d`
                        : 'Cek Hasil'}
                  </span>
                </button>

                <span className="font-mono-num text-xs text-[#6D7B8F]">Maks {PLAYGROUND_MAX_CHARS} huruf</span>
              </div>
            </form>

            {/* Output */}
            <div
              aria-live="polite"
              className="mt-4 min-h-[92px] rounded-lg border border-[#263142] bg-[#0E131A] p-4"
            >
              {!result && (
                <p className="font-mono-num text-xs text-[#6D7B8F]">
                  Klik &ldquo;Cek Hasil&rdquo; buat lihat hasil translate atau karaoke.
                </p>
              )}

              {result && !result.ok && (
                <div className="flex items-start gap-2.5 text-sm text-[#F26464]">
                  <WarningCircle size={18} weight="bold" className="mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold">{result.errorMessage}</p>
                    {result.rateLimited && (
                      <a
                        href={setupDownloadUrl}
                        referrerPolicy="no-referrer"
                        className="mt-2 inline-block text-xs font-semibold text-[#2DD49F] underline"
                      >
                        Download aplikasi Windows &rarr;
                      </a>
                    )}
                  </div>
                </div>
              )}

              {result && result.ok && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-num text-[11px] text-[#9CA9BA]">
                    <span>{result.sourceLabel}</span>
                    <span>{result.latencyMs ?? 18} md</span>
                  </div>

                  {result.mode === 'censor' && result.cleanText && (
                    <p className="mt-2.5 text-base font-semibold leading-relaxed text-[#EEF2F6]">
                      {result.cleanText.split('[SENSOR]').map((part, idx, arr) => (
                        <span key={idx}>
                          {part}
                          {idx < arr.length - 1 && (
                            <span className="font-mono-num mx-1 inline-block rounded border border-[#F26464] bg-[#2C161B] px-1.5 py-0.5 text-xs font-bold text-[#F26464]">
                              [SENSOR]
                            </span>
                          )}
                        </span>
                      ))}
                    </p>
                  )}

                  {result.mode === 'translate' && result.translatedText && (
                    <div className="mt-2.5 rounded-md border border-[#2DD49F]/50 bg-[#122E27] p-3">
                      <p className="text-base font-bold text-[#2DD49F]">{result.translatedText}</p>
                    </div>
                  )}

                  {result.mode === 'karaoke' && result.segments && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {result.segments.map((seg, i) => {
                        const isLit = i <= activeKaraokeIndex;
                        if (seg.censored) {
                          return (
                            <span
                              key={i}
                              className={`font-mono-num rounded px-2 py-1 text-sm font-bold transition-colors ${
                                isLit
                                  ? 'border border-[#F26464] bg-[#F26464] text-[#0E131A]'
                                  : 'border border-[#F26464]/40 bg-[#2C161B] text-[#F26464]'
                              }`}
                            >
                              {seg.word}
                            </span>
                          );
                        }
                        return (
                          <span
                            key={i}
                            className={`rounded px-2 py-1 text-base font-bold transition-colors ${
                              isLit
                                ? 'bg-[#2DD49F] text-[#062017]'
                                : 'bg-[#151C26] text-[#9CA9BA]'
                            }`}
                          >
                            {seg.word}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
