import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Pause, Play } from '@phosphor-icons/react';
import { SITE_CONFIG } from '../config/site';

interface HeroStageProps {
  version: string;
  setupDownloadUrl: string;
}

const CHAPTERS = [
  { id: 'karaoke', label: '01 / Live Transkripsi', seekSec: 0.2 },
  { id: 'translate', label: '02 / Translate Layar Game', seekSec: 4.2 },
  { id: 'remote', label: '03 / Remote & Bonus Sensor', seekSec: 8.2 },
] as const;

export function HeroStage({ version, setupDownloadUrl }: HeroStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [videoMissing, setVideoMissing] = useState<boolean>(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el) return;
    const t = el.currentTime;
    if (t < 4) setActiveChapter(0);
    else if (t < 8) setActiveChapter(1);
    else setActiveChapter(2);
  };

  const handleSeekChapter = (index: number, seekSec: number) => {
    setActiveChapter(index);
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = seekSec;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="top" className="relative pt-28 pb-14 sm:pt-32 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#263142] pb-9">
          <p className="font-mono-num text-xs font-semibold uppercase tracking-[0.18em] text-[#2DD49F]">
            TRANSKRIPSI &amp; TRANSLATE REAL-TIME WINDOWS
          </p>

          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.25rem,5vw,4.35rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#EEF2F6]">
            Suara Jadi Subtitle Live. Game Asing Auto Translate.
          </h1>

          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-[46ch] text-base leading-relaxed text-[#9CA9BA] sm:text-lg">
              Bikin subtitle real-time di OBS atau terjemahin dialog game langsung di layar — plus
              sensor otomatis kalau keceplosan.
            </p>

            <div className="flex shrink-0 flex-wrap items-center gap-3 sm:flex-nowrap">
              <a
                href={setupDownloadUrl}
                referrerPolicy="no-referrer"
                className="group inline-flex items-center gap-3 rounded-full bg-[#2DD49F] py-2.5 pl-6 pr-2.5 text-base font-bold text-[#062017] transition-colors hover:bg-[#45E3B1]"
              >
                <span>Download Windows</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#062017] text-[#2DD49F] transition-transform group-hover:scale-105">
                  <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
                </span>
              </a>

              <a
                href="#playground"
                className="inline-flex items-center gap-2 rounded-full border border-[#263142] bg-[#151C26] px-5 py-3 text-sm font-semibold text-[#EEF2F6] transition-colors hover:border-[#2DD49F]/60 hover:bg-[#1C2532]"
              >
                <span>Tes Sekarang</span>
                <ArrowDown size={15} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-num text-xs text-[#9CA9BA]">
            <span>{SITE_CONFIG.osRequirement}</span>
            <span aria-hidden="true">•</span>
            <span>v{version}</span>
            <span aria-hidden="true">•</span>
            <span>Gratis coba 7 hari di aplikasi</span>
          </div>
        </div>

        {/* Motion Showcase Stage */}
        <div className="mt-9">
          <div className="overflow-hidden rounded-xl border border-[#263142] bg-[#151C26]">
            <div className="relative aspect-video w-full bg-[#0E131A]">
              {!videoMissing ? (
                <video
                  ref={videoRef}
                  src="./media/taksit-showcase.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  onTimeUpdate={handleTimeUpdate}
                  onError={() => setVideoMissing(true)}
                  className="h-full w-full object-cover"
                  aria-label="Demo fitur TakSit: transkripsi live, translate layar game, dan remote HP"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <span className="font-mono-num rounded border border-[#263142] bg-[#151C26] px-3 py-1 text-xs text-[#2DD49F]">
                    PREVIEW TAKSIT DESKTOP
                  </span>
                  <p className="mt-4 max-w-md text-sm text-[#9CA9BA]">
                    Live transkripsi karaoke, translate dialog game, dan bonus sensor otomatis.
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 border-t border-[#263142] bg-[#151C26] p-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih adegan demo">
                {CHAPTERS.map((chapter, idx) => {
                  const isActive = activeChapter === idx;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSeekChapter(idx, chapter.seekSec)}
                      className={`font-mono-num rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#2DD49F] text-[#062017]'
                          : 'border border-[#263142] bg-[#0E131A] text-[#9CA9BA] hover:text-[#EEF2F6]'
                      }`}
                    >
                      {chapter.label}
                    </button>
                  );
                })}
              </div>

              {!videoMissing && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Jeda video' : 'Putar video'}
                  className="font-mono-num inline-flex items-center gap-1.5 self-start rounded-md border border-[#263142] bg-[#0E131A] px-3 py-1.5 text-xs font-semibold text-[#EEF2F6] transition-colors hover:border-[#2DD49F]/60 sm:self-auto"
                >
                  {isPlaying ? (
                    <>
                      <Pause size={14} weight="bold" aria-hidden="true" />
                      <span>Jeda</span>
                    </>
                  ) : (
                    <>
                      <Play size={14} weight="bold" aria-hidden="true" />
                      <span>Putar</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
