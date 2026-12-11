import { ArrowDown, Crown } from '@phosphor-icons/react';

const ACCURACY_CHART_GROUPS = [
  {
    label: 'Paham Bahasa Gaul & Campuran (ID + EN)',
    whisperFree: 54,
    localTuned: 86,
    cloudSub: 98,
  },
  {
    label: 'Anti Teks Ngaco Saat Suara Game Ramai',
    whisperFree: 48,
    localTuned: 88,
    cloudSub: 97,
  },
  {
    label: 'Kecepatan Subtitle & Translate Muncul',
    whisperFree: 45,
    localTuned: 79,
    cloudSub: 99,
  },
] as const;

const PC_LOAD_COMPARISON = [
  {
    name: 'Whisper Free',
    tag: 'Gratis Standar',
    pcLoadPct: 78,
    fpsLeftPct: 68,
    color: '#F4B740',
    verdict: 'Bikin VGA panas & FPS turun',
  },
  {
    name: 'Lokal Fine-Tuned TakSit',
    tag: 'Offline Rapi',
    pcLoadPct: 52,
    fpsLeftPct: 82,
    color: '#60A5FA',
    verdict: 'Lebih ringan, tetap pakai PC',
  },
  {
    name: 'TakSit Cloud Subscription',
    tag: 'Paling Direkomendasi',
    pcLoadPct: 2,
    fpsLeftPct: 100,
    color: '#2DD49F',
    verdict: '0% beban PC — 100% FPS utuh!',
  },
] as const;

export function CloudVsLocalSection() {
  return (
    <section id="benchmark" className="scroll-mt-24 border-t border-[#263142] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-num text-xs font-semibold uppercase tracking-[0.18em] text-[#2DD49F]">
              GRAFIK PERBANDINGAN
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-[-0.03em] text-[#EEF2F6] sm:text-4xl">
              Whisper Free vs Lokal Kami vs Cloud Langganan
            </h2>
            <p className="mt-2.5 max-w-[52ch] text-base leading-relaxed text-[#9CA9BA]">
              Sekilas lihat langsung paham kenapa pengguna serius langsung pilih Cloud Langganan.
            </p>
          </div>

          <a
            href="#harga"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#2DD49F] px-5 py-2.5 text-sm font-bold text-[#062017] transition-colors hover:bg-[#45E3B1]"
          >
            <Crown size={16} weight="bold" aria-hidden="true" />
            <span>Ambil Langganan</span>
            <ArrowDown size={14} weight="bold" aria-hidden="true" />
          </a>
        </div>

        {/* Visual Benchmark Charts Row */}
        <div className="mt-9 grid gap-6 lg:grid-cols-12">
          {/* Chart 1: Accuracy & Speed Grouped Bar Chart (7 cols) */}
          <div className="rounded-xl border border-[#263142] bg-[#151C26] p-6 sm:p-7 lg:col-span-7">
            <div className="flex flex-col gap-3 border-b border-[#263142] pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-[#EEF2F6]">
                  1. Grafik Skor Akurasi &amp; Kecepatan
                </h3>
                <p className="text-xs text-[#9CA9BA]">Makin penuh bar-nya, makin akurat &amp; cepat</p>
              </div>
              <div className="flex flex-wrap gap-3 font-mono-num text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[#F4B740]">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#F4B740]" /> Whisper Free
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#60A5FA]">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#60A5FA]" /> Lokal Fine-Tuned
                </span>
                <span className="inline-flex items-center gap-1.5 font-bold text-[#2DD49F]">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#2DD49F]" /> Cloud Sub
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-5">
              {ACCURACY_CHART_GROUPS.map((group) => (
                <div key={group.label}>
                  <p className="text-xs font-semibold text-[#EEF2F6] sm:text-sm">{group.label}</p>
                  <div className="mt-2.5 space-y-2">
                    {/* Whisper Free */}
                    <div className="grid grid-cols-12 items-center gap-2">
                      <span className="col-span-4 text-[11px] text-[#9CA9BA] sm:col-span-3">
                        Whisper Free
                      </span>
                      <div className="col-span-6 h-3 overflow-hidden rounded-full bg-[#0E131A] sm:col-span-7">
                        <div
                          className="h-full rounded-full bg-[#F4B740]"
                          style={{ width: `${group.whisperFree}%` }}
                        />
                      </div>
                      <span className="font-mono-num col-span-2 text-right text-xs font-bold text-[#F4B740]">
                        {group.whisperFree}%
                      </span>
                    </div>

                    {/* Lokal Fine-Tuned */}
                    <div className="grid grid-cols-12 items-center gap-2">
                      <span className="col-span-4 text-[11px] text-[#9CA9BA] sm:col-span-3">
                        Lokal TakSit
                      </span>
                      <div className="col-span-6 h-3 overflow-hidden rounded-full bg-[#0E131A] sm:col-span-7">
                        <div
                          className="h-full rounded-full bg-[#60A5FA]"
                          style={{ width: `${group.localTuned}%` }}
                        />
                      </div>
                      <span className="font-mono-num col-span-2 text-right text-xs font-bold text-[#60A5FA]">
                        {group.localTuned}%
                      </span>
                    </div>

                    {/* Cloud Subscription */}
                    <div className="grid grid-cols-12 items-center gap-2">
                      <span className="col-span-4 text-[11px] font-bold text-[#2DD49F] sm:col-span-3">
                        Cloud Sub
                      </span>
                      <div className="col-span-6 h-3.5 overflow-hidden rounded-full bg-[#0E131A] ring-1 ring-[#2DD49F]/40 sm:col-span-7">
                        <div
                          className="h-full rounded-full bg-[#2DD49F]"
                          style={{ width: `${group.cloudSub}%` }}
                        />
                      </div>
                      <span className="font-mono-num col-span-2 text-right text-xs font-extrabold text-[#2DD49F]">
                        {group.cloudSub}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chart 2: PC Load vs Game Smoothness Vertical Bar Chart (5 cols) */}
          <div className="flex flex-col justify-between rounded-xl border border-[#263142] bg-[#151C26] p-6 sm:p-7 lg:col-span-5">
            <div className="border-b border-[#263142] pb-4">
              <h3 className="font-display text-lg font-bold text-[#EEF2F6]">
                2. Beban VGA/PC &amp; Kelancaran Game
              </h3>
              <p className="text-xs text-[#9CA9BA]">
                Cloud memproses di server — PC kamu fokus penuh ke game
              </p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {PC_LOAD_COMPARISON.map((col) => (
                <div
                  key={col.name}
                  className="flex flex-col justify-between rounded-lg border border-[#263142] bg-[#0E131A] p-3 text-center"
                >
                  <div>
                    <span className="font-mono-num text-[10px] font-semibold" style={{ color: col.color }}>
                      {col.tag}
                    </span>
                    <p className="mt-1 text-xs font-bold text-[#EEF2F6] leading-snug">{col.name}</p>
                  </div>

                  {/* Vertical Column Bar Chart showing FPS smoothness */}
                  <div className="my-4 flex flex-col items-center">
                    <span className="font-mono-num mb-1.5 text-sm font-extrabold" style={{ color: col.color }}>
                      {col.fpsLeftPct}% FPS
                    </span>
                    <div className="flex h-28 w-10 items-end overflow-hidden rounded-md bg-[#151C26] p-1">
                      <div
                        className="w-full rounded-sm transition-all"
                        style={{
                          height: `${col.fpsLeftPct}%`,
                          backgroundColor: col.color,
                        }}
                      />
                    </div>
                    <span className="font-mono-num mt-2 text-[10px] text-[#9CA9BA]">
                      Beban PC: {col.pcLoadPct === 2 ? '0%' : `${col.pcLoadPct}%`}
                    </span>
                  </div>

                  <p className="text-[11px] leading-tight text-[#9CA9BA]">{col.verdict}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#9CA9BA]">
              <strong className="text-[#EEF2F6]">Singkatnya:</strong> Lokal racikan kami jauh
              lebih pintar daripada Whisper Free, tapi <strong className="text-[#2DD49F]">Cloud
              Subscription</strong> bikin subtitle paling ngebut sekaligus game 100% bebas lag.
            </p>
          </div>
        </div>

        {/* Short Psychological Closer Banner */}
        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-[#2DD49F]/50 bg-[#122E27]/55 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <p className="font-display text-lg font-bold text-[#EEF2F6]">
              Cuma Rp 1.300-an/Hari — Daripada Upgrade VGA Belasan Juta
            </p>
            <p className="mt-1 text-sm text-[#9CA9BA]">
              Lebih murah dari segelas kopi, langsung dapat transkripsi paling akurat tanpa bikin PC
              kepanasan.
            </p>
          </div>

          <a
            href="#harga"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2DD49F] px-6 py-2.5 text-sm font-bold text-[#062017] transition-colors hover:bg-[#45E3B1]"
          >
            <span>Pilih Paket Langganan</span>
            <ArrowDown size={15} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
