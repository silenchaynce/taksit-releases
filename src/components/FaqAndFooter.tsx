import { useState } from 'react';
import { ArrowUpRight, X } from '@phosphor-icons/react';
import { SITE_CONFIG } from '../config/site';

interface FaqAndFooterProps {
  version: string;
  setupDownloadUrl: string;
  portableDownloadUrl: string | null;
}

const FAQS = [
  {
    q: 'Bikin game lag nggak pas transkripsi jalan?',
    a: 'Enggak, kalau pakai Mode Cloud. Proses suara dan translate dikerjain server, jadi CPU/VGA kamu 100% buat game.',
  },
  {
    q: 'Cara beli paket atau isi token di mana?',
    a: 'Langsung di dalam aplikasi TakSit. Buka menu Langganan & Token, scan QRIS, lalu langsung aktif otomatis.',
  },
  {
    q: 'Bisa dipakai buat main game aja tanpa streaming?',
    a: 'Bisa banget. Banyak pengguna pakai buat nerjemahin dialog game Jepang, Korea, atau Inggris langsung di layar.',
  },
  {
    q: 'Bedanya token langganan sama top-up?',
    a: 'Token langganan masuk tiap bulan sesuai paket. Token top-up sifatnya permanen dan nggak pernah hangus.',
  },
] as const;

export function FaqAndFooter({
  version,
  setupDownloadUrl,
  portableDownloadUrl,
}: FaqAndFooterProps) {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <section id="faq" className="scroll-mt-24 border-t border-[#263142] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-num text-xs font-semibold uppercase tracking-[0.18em] text-[#2DD49F]">
              FAQ SINGKAT
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold leading-tight tracking-[-0.03em] text-[#EEF2F6] sm:text-4xl">
              Sering Ditanyain User
            </h2>
          </div>

          <div className="mt-8 grid overflow-hidden border-y border-[#263142] md:grid-cols-2">
            {FAQS.map((item, idx) => (
              <div
                key={item.q}
                className={`p-6 sm:p-7 ${
                  idx % 2 === 0 ? 'md:border-r md:border-[#263142]' : ''
                } ${idx < 2 ? 'border-b border-[#263142]' : 'max-md:border-b max-md:border-[#263142] max-md:last:border-b-0'}`}
              >
                <h3 className="font-display text-lg font-bold text-[#EEF2F6]">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA9BA]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#263142] py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 border-b border-[#263142] pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono-num text-xs font-semibold uppercase tracking-[0.18em] text-[#2DD49F]">
                COBA GRATIS SEKARANG
              </p>
              <h2 className="font-display mt-3 max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#EEF2F6] sm:text-4xl">
                Subtitle Lebih Akurat. Main Game Asing Lebih Seru.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={setupDownloadUrl}
                referrerPolicy="no-referrer"
                className="group inline-flex items-center gap-3 rounded-full bg-[#2DD49F] py-3 pl-6 pr-3 text-base font-bold text-[#062017] transition-colors hover:bg-[#45E3B1]"
              >
                <span>Download TakSit v{version}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#062017] text-[#2DD49F] transition-transform group-hover:scale-105">
                  <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
                </span>
              </a>

              {portableDownloadUrl && (
                <a
                  href={portableDownloadUrl}
                  referrerPolicy="no-referrer"
                  className="rounded-full border border-[#263142] bg-[#151C26] px-5 py-3 text-sm font-semibold text-[#EEF2F6] hover:border-[#2DD49F]/60"
                >
                  Versi Portabel
                </a>
              )}
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-4 text-xs text-[#9CA9BA] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-display text-sm font-bold text-[#EEF2F6]">TakSit Desktop</span>
              <span>© {new Date().getFullYear()} TakSit.</span>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="underline underline-offset-4 hover:text-[#EEF2F6]"
              >
                Privasi
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="underline underline-offset-4 hover:text-[#EEF2F6]"
              >
                Syarat Layanan
              </button>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="underline underline-offset-4 hover:text-[#EEF2F6]"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#263142] bg-[#151C26] p-6 sm:p-7 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 id="legal-title" className="font-display text-xl font-bold text-[#EEF2F6]">
                {legalModal === 'privacy' ? 'Kebijakan Privasi' : 'Syarat & Ketentuan'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Tutup jendela"
                className="rounded-full border border-[#263142] bg-[#0E131A] p-1.5 text-[#9CA9BA] hover:text-[#EEF2F6]"
              >
                <X size={16} weight="bold" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#9CA9BA]">
                <p>
                  Halaman ini nggak pakai login dan nggak nyimpan data pribadi kamu. Hitungan jatah
                  Playground cuma disimpan sementara di browser kamu.
                </p>
                <p>
                  Di aplikasi desktop, suara atau cuplikan layar cuma diproses pas fitur lagi aktif
                  dan nggak dibagikan ke pihak lain.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#9CA9BA]">
                <p>
                  Lisensi TakSit dipakai sesuai jumlah PC pada masing-masing paket. Token top-up
                  aktif permanen, sedangkan kuota bulanan diperbarui tiap periode langganan.
                </p>
                <p>
                  Butuh bantuan? Hubungi{' '}
                  <span className="text-[#EEF2F6]">{SITE_CONFIG.contactEmail}</span>.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
