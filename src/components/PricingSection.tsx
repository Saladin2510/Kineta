import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ChevronDown, Users } from 'lucide-react';
import {
  PRICING_TIERS,
  FAQ_ITEMS,
  type PricingTier,
} from '../data/startupData';

export type BillingCycle = 'monthly' | 'annual';

interface PricingSectionProps {
  onSelectPlan: (payload: {
    tier: PricingTier;
    billing: BillingCycle;
    teamSize: number;
    estimatedTotal: number;
  }) => void;
}

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billing, setBilling] = useState<BillingCycle>('annual');
  const [teamSize, setTeamSize] = useState<number>(8);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [openMobileBenefits, setOpenMobileBenefits] = useState<
    Record<string, boolean>
  >({});

  const toggleMobileBenefits = (tierId: string) => {
    setOpenMobileBenefits((prev) => ({
      ...prev,
      [tierId]: !prev[tierId],
    }));
  };

  const computeTotal = (tier: PricingTier) => {
    const base =
      billing === 'annual' ? tier.annualMonthlyPrice : tier.monthlyPrice;
    const extraSeats = Math.max(0, teamSize - tier.seatsIncluded);
    return base + extraSeats * tier.extraSeatPrice;
  };

  const recommendedTierId =
    teamSize <= 4 ? 'starter' : teamSize <= 18 ? 'growth' : 'scale';

  return (
    <section id="harga" className="relative bg-white overflow-hidden">
      {/* Gentle fluid wave transition from cream testimonials into crisp white pricing */}
      <div className="relative w-full overflow-hidden bg-[#FDF8EC] leading-none">
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block h-[48px] w-full sm:h-[72px]"
        >
          <path
            d="M0,42 C280,96 520,0 820,46 C1090,88 1280,22 1440,36 L1440,96 L0,96 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      <div className="funky-dot-bg py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Pricing Header */}
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-extrabold leading-[1.06] tracking-tight text-[#1E1B18]">
              Paket Berlangganan Fleksibel Untuk Setiap Fase Startup
            </h2>
            <p className="mt-4 text-base font-medium text-[#1E1B18]/75">
              Harga transparan dalam Rupiah tanpa biaya tersembunyi. Semua paket
              memiliki uji coba gratis 14 hari.
            </p>
          </div>

          {/* Interactive Controls Bar: Billing Cycle Switcher + Live Team Size Slider */}
          <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-between gap-6 rounded-[22px] border-2 border-[#1E1B18] bg-[#FDF8EC] p-5 shadow-[4px_4px_0_#1E1B18] md:flex-row">
            {/* Segmented Billing Toggle */}
            <div
              role="group"
              aria-label="Pilih siklus penagihan"
              className="inline-flex items-center rounded-xl border-2 border-[#1E1B18] bg-white p-1"
            >
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`relative rounded-lg px-4 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA4C2F] ${
                  billing === 'monthly'
                    ? 'text-[#1E1B18]'
                    : 'text-[#1E1B18]/65 hover:text-[#1E1B18]'
                }`}
              >
                {billing === 'monthly' && (
                  <motion.span
                    layoutId="billing-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg border border-[#1E1B18] bg-[#F3E4B3]"
                  />
                )}
                <span className="relative z-10">Bulanan</span>
              </button>

              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`relative rounded-lg px-4 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA4C2F] ${
                  billing === 'annual'
                    ? 'text-[#1E1B18]'
                    : 'text-[#1E1B18]/65 hover:text-[#1E1B18]'
                }`}
              >
                {billing === 'annual' && (
                  <motion.span
                    layoutId="billing-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg border border-[#1E1B18] bg-[#DDF93B]"
                  />
                )}
                <span className="relative z-10">Tahunan · Hemat 25%</span>
              </button>
            </div>

            {/* Interactive Team Seat Estimator */}
            <div className="w-full md:w-72">
              <div className="flex items-center justify-between text-xs font-bold text-[#1E1B18]">
                <label
                  htmlFor="team-size-slider"
                  className="inline-flex items-center gap-1.5"
                >
                  <Users className="h-4 w-4 text-[#3A1078]" aria-hidden="true" />
                  <span>Ukuran Tim Anda</span>
                </label>
                <span className="font-mono text-sm font-bold tabular-nums text-[#EA4C2F]">
                  {teamSize} orang
                </span>
              </div>
              <input
                id="team-size-slider"
                type="range"
                min={1}
                max={40}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="mt-2 h-2.5 w-full cursor-pointer appearance-none rounded-full border border-[#1E1B18] bg-white accent-[#3A1078]"
              />
            </div>
          </div>

          {/* 3 Funky Pricing Cards */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-stretch">
            {PRICING_TIERS.map((tier) => {
              const total = computeTotal(tier);
              const extraSeats = Math.max(0, teamSize - tier.seatsIncluded);
              const isIdealForSlider = tier.id === recommendedTierId;

              return (
                <motion.div
                  key={tier.id}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className={`neo-card flex flex-col overflow-hidden rounded-[26px] ${
                    tier.recommended
                      ? 'ring-3 ring-[#3A1078] ring-offset-4 ring-offset-white'
                      : ''
                  }`}
                  style={{ backgroundColor: tier.cardBg }}
                >
                  {/* Funky color-blocked top header */}
                  <div
                    className="border-b-2 border-[#1E1B18] px-6 py-5"
                    style={{ backgroundColor: tier.headerAccent }}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl font-extrabold text-[#1E1B18]">
                        {tier.name}
                      </h3>
                      <span className="text-xs font-bold text-[#1E1B18]/75 whitespace-nowrap shrink-0">
                        {tier.recommended
                          ? 'Pilihan Utama'
                          : isIdealForSlider
                            ? 'Cocok untuk tim Anda'
                            : `Termasuk ${tier.seatsIncluded} kursi`}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#1E1B18]/80">
                      {tier.subtitle}
                    </p>
                  </div>

                  {/* Price & Seat Breakdown */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={`${tier.id}-${billing}-${total}`}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.16 }}
                            className="font-mono text-3xl font-bold tracking-tight tabular-nums text-[#1E1B18]"
                          >
                            {formatRupiah(total)}
                          </motion.span>
                        </AnimatePresence>
                        <span className="text-xs font-bold text-[#1E1B18]/60">
                          / bulan
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs font-medium text-[#1E1B18]/65 tabular-nums">
                        {billing === 'annual'
                          ? 'Ditagih tahunan · Hemat 25%'
                          : 'Ditagih bulanan · Bebas berhenti kapan saja'}
                        {extraSeats > 0
                          ? ` · +${extraSeats} kursi tambahan`
                          : ` · Termasuk hingga ${tier.seatsIncluded} kursi`}
                      </p>

                      {/* Mobile Dropdown Toggle for Package Benefits */}
                      <div className="mt-5 border-t border-[#1E1B18]/12 pt-4 lg:hidden">
                        <button
                          type="button"
                          onClick={() => toggleMobileBenefits(tier.id)}
                          aria-expanded={Boolean(openMobileBenefits[tier.id])}
                          className="flex w-full items-center justify-between gap-3 rounded-xl border-2 border-[#1E1B18] bg-white/85 px-4 py-2.5 text-left text-xs font-extrabold text-[#1E1B18] shadow-[2px_2px_0_#1E1B18] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1078]"
                        >
                          <span>
                            {openMobileBenefits[tier.id]
                              ? 'Sembunyikan Manfaat Paket'
                              : `Lihat Manfaat Paket (${tier.features.length} fitur)`}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#3A1078] transition-transform duration-200 ${
                              openMobileBenefits[tier.id] ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {openMobileBenefits[tier.id] && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{
                                duration: 0.2,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <ul className="space-y-3 pt-4">
                                {tier.features.map((feat) => (
                                  <li
                                    key={`mob-${feat}`}
                                    className="flex items-start gap-3 text-sm font-medium text-[#1E1B18]/90"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#1E1B18] bg-[#DDF93B] text-[#1E1B18]"
                                    >
                                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                                    </span>
                                    <span>{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Desktop Always-Visible Benefits List */}
                      <ul className="mt-6 hidden space-y-3.5 border-t border-[#1E1B18]/12 pt-6 lg:block">
                        {tier.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-3 text-sm font-medium text-[#1E1B18]/90"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#1E1B18] bg-[#DDF93B] text-[#1E1B18]"
                            >
                              <Check className="h-3.5 w-3.5 stroke-[3]" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectPlan({
                          tier,
                          billing,
                          teamSize,
                          estimatedTotal: total,
                        })
                      }
                      className={`neo-btn mt-8 w-full rounded-xl px-5 py-3.5 text-sm font-bold cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18] ${
                        tier.recommended
                          ? 'bg-[#3A1078] text-white hover:bg-[#4C1D95]'
                          : 'bg-[#EA4C2F] text-[#FFFDF7] hover:bg-[#FF5B3D]'
                      }`}
                    >
                      {tier.ctaLabel}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="mx-auto mt-16 max-w-3xl">
            <h3 className="text-center font-display text-2xl font-extrabold text-[#1E1B18]">
              Pertanyaan Yang Sering Ditanyakan
            </h3>
            <div className="mt-6 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border-2 border-[#1E1B18] bg-[#FDF8EC] shadow-[3px_3px_0_#1E1B18]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-[#1E1B18] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#EA4C2F]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#3A1078] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-[#1E1B18]/12 px-5 py-4 text-sm leading-relaxed text-[#1E1B18]/80">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
