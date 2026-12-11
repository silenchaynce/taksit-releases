import { motion } from 'motion/react';
import {
  DeviceMobileCamera,
  FilmStrip,
  MicrophoneStage,
  Translate,
} from '@phosphor-icons/react';

const STEPS = [
  {
    num: '01',
    title: 'Download & Install',
    body: 'Pasang di Windows 10 atau 11 dalam hitungan detik.',
  },
  {
    num: '02',
    title: 'Pilih Mode Cloud',
    body: 'Aktifkan Mode Cloud biar akurat dan nggak makan performa PC.',
  },
  {
    num: '03',
    title: 'Pilih Mic / Area Layar',
    body: 'Pilih sumber suara atau sorot kotak dialog game di layar.',
  },
  {
    num: '04',
    title: 'Subtitle & Arti Muncul',
    body: 'Teks rapi tampil real-time di game maupun overlay OBS.',
  },
] as const;

export function FeatureLedgerSection() {
  return (
    <>
      <section id="fitur" className="scroll-mt-24 border-t border-[#263142] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-num text-xs font-semibold uppercase tracking-[0.18em] text-[#2DD49F]">
              FITUR UTAMA
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-[-0.03em] text-[#EEF2F6] sm:text-4xl">
              Fokus Di Transkripsi &amp; Terjemahan Cepat
            </h2>
          </div>

          <div className="mt-9 grid overflow-hidden rounded-xl border border-[#263142] bg-[#151C26] lg:grid-cols-12">
            {/* Wide primary cell (7 cols): Live Transcription */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.35 }}
              className="flex flex-col justify-between border-b border-[#263142] p-7 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r"
            >
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#263142] bg-[#0E131A] text-[#2DD49F]">
                  <MicrophoneStage size={22} weight="bold" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-4 text-2xl font-bold tracking-tight text-[#EEF2F6] sm:text-3xl">
                  Transkripsi Live &amp; Karaoke Real-Time
                </h3>
                <p className="mt-3 max-w-[50ch] text-base leading-relaxed text-[#9CA9BA]">
                  Suara kamu atau audio lawan main langsung muncul jadi teks karaoke kata per kata.
                  Paham bahasa gaul, campur bahasa Inggris, dan sudah ada bonus auto-mute kalau ada
                  kata terlarang.
                </p>
              </div>

              <div className="mt-7 grid gap-4 border-t border-[#263142] pt-5 sm:grid-cols-3">
                <div>
                  <p className="font-mono-num text-xs text-[#2DD49F]">KARAOKE LIVE</p>
                  <p className="mt-1 text-xs text-[#9CA9BA]">
                    Teks bergerak ikuti tempo bicara pas live.
                  </p>
                </div>
                <div>
                  <p className="font-mono-num text-xs text-[#2DD49F]">PAHAM BAHASA GAUL</p>
                  <p className="mt-1 text-xs text-[#9CA9BA]">
                    Ngerti slang Indonesia dan istilah mabar.
                  </p>
                </div>
                <div>
                  <p className="font-mono-num text-xs text-[#2DD49F]">BONUS AUTO SENSOR</p>
                  <p className="mt-1 text-xs text-[#9CA9BA]">
                    Otomatis bisuin atau beep kata yang kamu pantang.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Stacked secondary cells (5 cols) */}
            <div className="divide-y divide-[#263142] lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: 0.08 }}
                className="p-7 sm:p-8"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#263142] bg-[#0E131A] text-[#2DD49F]">
                  <Translate size={22} weight="bold" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-[#EEF2F6]">
                  Translate Layar Game Asing
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA9BA]">
                  Tandai kotak dialog Jepang, Korea, atau Inggris di layar. Artinya langsung muncul
                  di atas game tanpa pindah jendela.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: 0.14 }}
                className="p-7 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#263142] bg-[#0E131A] text-[#2DD49F]">
                    <DeviceMobileCamera size={22} weight="bold" aria-hidden="true" />
                  </div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#263142] bg-[#0E131A] text-[#2DD49F]">
                    <FilmStrip size={22} weight="bold" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-[#EEF2F6]">
                  Remote HP &amp; Rapikan Video VOD
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA9BA]">
                  Atur transkripsi dari HP pas lagi fullscreen, plus ekspor subtitle dan sensor
                  file rekaman video sebelum upload.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal 4-step strip */}
      <section id="cara-pakai" className="border-t border-[#263142] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-num text-xs font-semibold uppercase tracking-[0.18em] text-[#2DD49F]">
                CARA PAKAI
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.03em] text-[#EEF2F6] sm:text-3xl">
                4 Langkah Langsung Jalan
              </h2>
            </div>
            <p className="text-sm text-[#9CA9BA]">Ringkas, tinggal klik dan pakai.</p>
          </div>

          <ol className="mt-8 grid gap-7 border-t border-[#263142] pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.num} className="flex flex-col">
                <span className="font-mono-num text-sm font-bold text-[#2DD49F]">{step.num}</span>
                <h3 className="font-display mt-2 text-lg font-bold text-[#EEF2F6]">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9CA9BA]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
