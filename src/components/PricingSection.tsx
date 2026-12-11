import { useState } from 'react';
import { ArrowUpRight, Check, Coins, Desktop, LockKey, X } from '@phosphor-icons/react';
import { formatRupiah } from '../lib/catalogClient';
import type { PublicPlan, PublicTokenPackage } from '../types/landing';

interface PricingSectionProps {
  plans: PublicPlan[];
  packages: PublicTokenPackage[];
  isLiveSynced: boolean;
  setupDownloadUrl: string;
}

interface SelectedPurchase {
  kind: 'plan' | 'token';
  title: string;
  priceText: string;
  subnote: string;
}

export function PricingSection({
  plans,
  packages,
  isLiveSynced,
  setupDownloadUrl,
}: PricingSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const [selected, setSelected] = useState<SelectedPurchase | null>(null);

  return (
    <section id="harga" className="scroll-mt-24 border-t border-[#263142] py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono-num text-xs font-semibold uppercase tracking-[0.18em] text-[#2DD49F]">
                PAKET &amp; TOKEN CLOUD
              </p>
              <span className="font-mono-num rounded border border-[#263142] bg-[#151C26] px-2 py-0.5 text-[11px] text-[#9CA9BA]">
                {isLiveSynced ? 'Update Terbaru Aktif' : 'Katalog Resmi'}
              </span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-[-0.03em] text-[#EEF2F6] sm:text-4xl">
              Pilih Paket Sesuai Gaya Main Kamu
            </h2>
            <p className="mt-2.5 max-w-[48ch] text-base text-[#9CA9BA]">
              Semua pembelian paket dan isi token langsung lewat aplikasi TakSit di Windows.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-full border border-[#263142] bg-[#151C26] p-1"
            role="group"
            aria-label="Pilih periode langganan"
          >
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              aria-pressed={billing === 'monthly'}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                billing === 'monthly'
                  ? 'bg-[#2DD49F] text-[#062017]'
                  : 'text-[#9CA9BA] hover:text-[#EEF2F6]'
              }`}
            >
              Bulanan
            </button>
            <button
              type="button"
              onClick={() => setBilling('yearly')}
              aria-pressed={billing === 'yearly'}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                billing === 'yearly'
                  ? 'bg-[#2DD49F] text-[#062017]'
                  : 'text-[#9CA9BA] hover:text-[#EEF2F6]'
              }`}
            >
              Tahunan (Hemat s/d 26%)
            </button>
          </div>
        </div>

        {/* Subscription Plans Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => {
            const price = billing === 'monthly' ? plan.monthly_price_idr : plan.yearly_price_idr;
            const origPrice =
              billing === 'monthly'
                ? plan.original_monthly_price_idr
                : plan.original_yearly_price_idr;
            const hasDiscount = Boolean(origPrice && origPrice > price && price > 0);
            const isPopular = plan.is_popular && !plan.is_disabled;

            return (
              <div
                key={plan.tier_id}
                className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                  plan.is_disabled
                    ? 'border-[#263142] bg-[#121720] opacity-75'
                    : isPopular
                      ? 'border-[#2DD49F] bg-[#162229]'
                      : 'border-[#263142] bg-[#151C26]'
                }`}
              >
                <div>
                  <div className="min-h-[24px]">
                    {plan.badge && (
                      <span
                        className={`font-mono-num inline-block rounded px-2 py-0.5 text-[11px] font-bold ${
                          isPopular
                            ? 'bg-[#2DD49F] text-[#062017]'
                            : 'border border-[#263142] bg-[#0E131A] text-[#9CA9BA]'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-3 text-xl font-bold text-[#EEF2F6]">
                    {plan.display_name}
                  </h3>

                  <div className="mt-4">
                    {hasDiscount && origPrice && (
                      <p className="font-mono-num text-xs text-[#6D7B8F] line-through">
                        {formatRupiah(origPrice)}
                      </p>
                    )}
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono-num text-2xl font-bold text-[#EEF2F6]">
                        {price === 0 ? 'Gratis' : formatRupiah(price)}
                      </span>
                      {price > 0 && (
                        <span className="font-mono-num text-xs text-[#9CA9BA]">
                          /{billing === 'monthly' ? 'bln' : 'thn'}
                        </span>
                      )}
                    </div>
                    <p className="font-mono-num mt-2 text-xs text-[#2DD49F]">
                      {plan.monthly_subscription_tokens.toLocaleString('id-ID')} token/bulan
                      {plan.initial_topup_tokens > 0
                        ? ` + ${plan.initial_topup_tokens.toLocaleString('id-ID')} bonus`
                        : ''}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#9CA9BA]">{plan.description}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#263142] pt-4">
                    {plan.highlights.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-[#EEF2F6]">
                        <Check
                          size={14}
                          weight="bold"
                          className="mt-0.5 shrink-0 text-[#2DD49F]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  {plan.is_disabled ? (
                    <div className="flex items-center justify-center gap-2 rounded-lg border border-[#263142] bg-[#0E131A] px-4 py-2.5 text-center text-xs font-semibold text-[#9CA9BA]">
                      <LockKey size={14} weight="bold" aria-hidden="true" />
                      <span>{plan.disabled_reason || 'Lagi tidak tersedia'}</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setSelected({
                          kind: 'plan',
                          title: plan.display_name,
                          priceText:
                            price === 0
                              ? 'Gratis 7 Hari'
                              : `${formatRupiah(price)} / ${billing === 'monthly' ? 'bulan' : 'tahun'}`,
                          subnote: `${plan.monthly_subscription_tokens.toLocaleString('id-ID')} token Cloud per bulan`,
                        })
                      }
                      className={`w-full rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                        isPopular
                          ? 'bg-[#2DD49F] text-[#062017] hover:bg-[#45E3B1]'
                          : 'border border-[#263142] bg-[#0E131A] text-[#EEF2F6] hover:border-[#2DD49F]/60'
                      }`}
                    >
                      {price === 0 ? 'Cobain Gratis di Aplikasi' : 'Beli di Aplikasi'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Token Top-Up Catalog */}
        <div className="mt-14 border-t border-[#263142] pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono-num text-xs font-semibold uppercase tracking-[0.16em] text-[#2DD49F]">
                <Coins size={16} weight="bold" aria-hidden="true" />
                <span>ISI TOKEN TAMBAHAN</span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-bold text-[#EEF2F6]">
                Token Top-Up Permanen (Nggak Pernah Hangus)
              </h3>
            </div>
            <p className="text-sm text-[#9CA9BA]">
              Sisa token top-up tetap aman terbawa ke bulan-bulan berikutnya.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => {
              const hasStrike = Boolean(
                pkg.original_price_idr && pkg.original_price_idr > pkg.price_idr
              );

              return (
                <div
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-xl border p-5 ${
                    pkg.is_disabled
                      ? 'border-[#263142] bg-[#121720] opacity-75'
                      : pkg.is_popular
                        ? 'border-[#2DD49F] bg-[#162229]'
                        : 'border-[#263142] bg-[#151C26]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-num text-lg font-bold text-[#EEF2F6]">
                        {pkg.token_amount.toLocaleString('id-ID')} Token
                      </span>
                      {pkg.badge && (
                        <span
                          className={`font-mono-num rounded px-2 py-0.5 text-[10px] font-bold ${
                            pkg.is_popular
                              ? 'bg-[#2DD49F] text-[#062017]'
                              : 'border border-[#263142] bg-[#0E131A] text-[#9CA9BA]'
                          }`}
                        >
                          {pkg.badge}
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-xs text-[#9CA9BA]">{pkg.display_name}</p>

                    <div className="mt-4">
                      {hasStrike && pkg.original_price_idr && (
                        <p className="font-mono-num text-xs text-[#6D7B8F] line-through">
                          {formatRupiah(pkg.original_price_idr)}
                        </p>
                      )}
                      <p className="font-mono-num text-xl font-bold text-[#2DD49F]">
                        {formatRupiah(pkg.price_idr)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    {pkg.is_disabled ? (
                      <p className="font-mono-num text-xs text-[#9CA9BA]">
                        {pkg.disabled_reason || 'Lagi tidak tersedia'}
                      </p>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setSelected({
                            kind: 'token',
                            title: pkg.display_name,
                            priceText: formatRupiah(pkg.price_idr),
                            subnote: `${pkg.token_amount.toLocaleString('id-ID')} token langsung masuk ke akun aplikasimu.`,
                          })
                        }
                        className="w-full rounded-lg border border-[#263142] bg-[#0E131A] px-3.5 py-2 text-xs font-semibold text-[#EEF2F6] transition-colors hover:border-[#2DD49F]/60"
                      >
                        Top-Up di Aplikasi
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Inline In-App Purchase Guide Drawer (Zero redirect to portal) */}
        {selected && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="inapp-dialog-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <div className="w-full max-w-lg rounded-2xl border border-[#263142] bg-[#151C26] p-6 sm:p-7 shadow-2xl">
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex items-center gap-2 font-mono-num text-xs font-semibold text-[#2DD49F]">
                  <Desktop size={16} weight="bold" aria-hidden="true" />
                  <span>BELI LANGSUNG DI APLIKASI</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Tutup jendela"
                  className="rounded-full border border-[#263142] bg-[#0E131A] p-1.5 text-[#9CA9BA] hover:text-[#EEF2F6]"
                >
                  <X size={16} weight="bold" />
                </button>
              </div>

              <h3 id="inapp-dialog-title" className="font-display mt-3 text-2xl font-bold text-[#EEF2F6]">
                {selected.title}
              </h3>
              <p className="font-mono-num mt-1 text-base font-bold text-[#2DD49F]">
                {selected.priceText}
              </p>
              <p className="mt-1 text-sm text-[#9CA9BA]">{selected.subnote}</p>

              <ol className="mt-5 space-y-3 border-y border-[#263142] py-5 text-sm text-[#EEF2F6]">
                <li className="flex gap-3">
                  <span className="font-mono-num font-bold text-[#2DD49F]">01</span>
                  <span>Download terus buka aplikasi TakSit di PC Windows kamu.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono-num font-bold text-[#2DD49F]">02</span>
                  <span>
                    Masuk ke menu <strong>Langganan &amp; Token</strong> di sisi kiri aplikasi, lalu
                    pilih <strong>{selected.title}</strong>.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono-num font-bold text-[#2DD49F]">03</span>
                  <span>
                    Tinggal scan QRIS langsung di aplikasinya. Paket atau token langsung aktif detik
                    itu juga.
                  </span>
                </li>
              </ol>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={setupDownloadUrl}
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2DD49F] px-5 py-2.5 text-sm font-bold text-[#062017] transition-colors hover:bg-[#45E3B1]"
                >
                  <span>Download TakSit</span>
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-[#263142] px-4 py-2 text-xs font-semibold text-[#9CA9BA] hover:text-[#EEF2F6]"
                >
                  Sudah Ada Aplikasinya
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
