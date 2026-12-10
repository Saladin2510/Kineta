import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIALS_DATA, type TestimonialItem } from '../data/startupData';

type SectorFilter = 'Semua' | TestimonialItem['sector'];

const SECTORS: SectorFilter[] = ['Semua', 'SaaS & AI', 'Fintech', 'Kreatif & Retail'];

export default function InteractiveTestimonials() {
  const [sector, setSector] = useState<SectorFilter>('Semua');
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    if (sector === 'Semua') return TESTIMONIALS_DATA;
    return TESTIMONIALS_DATA.filter((item) => item.sector === sector);
  }, [sector]);

  const safeIndex = activeIndex % filtered.length;
  const activeItem = filtered[safeIndex] ?? TESTIMONIALS_DATA[0];

  const handleSectorChange = (nextSector: SectorFilter) => {
    setSector(nextSector);
    setActiveIndex(0);
    setDirection(1);
  };

  const handleStep = (delta: number) => {
    setDirection(delta);
    setActiveIndex((prev) => (prev + delta + filtered.length) % filtered.length);
  };

  const handleSelectCard = (idx: number) => {
    setDirection(idx >= safeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  return (
    <section
      id="testimoni"
      className="relative bg-[#FDF8EC] pt-8 pb-20 sm:pt-12 sm:pb-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Header row with functional sector filter controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-tight text-[#1E1B18]">
              Cerita Nyata Dari Tim Startup Yang Tumbuh Bersama Kami
            </h2>
            <p className="mt-3 text-base font-medium text-[#1E1B18]/75">
              Pilih sektor industri atau klik kartu pendiri di bawah untuk
              melihat perubahan sebelum dan sesudah memakai Kineta.
            </p>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter testimoni berdasarkan sektor"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border-2 border-[#1E1B18] bg-[#FFFDF7] p-1.5 shadow-[3px_3px_0_#1E1B18] self-start lg:self-auto"
          >
            {SECTORS.map((tab) => {
              const isActive = sector === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleSectorChange(tab)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA4C2F] ${
                    isActive ? 'text-[#1E1B18]' : 'text-[#1E1B18]/65 hover:text-[#1E1B18]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="testimonial-sector-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg border border-[#1E1B18] bg-[#DDF93B]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Featured Testimonial Stage */}
        <div className="mt-10 neo-card relative overflow-hidden rounded-[26px] bg-white">
          {/* Colorful funky accent top stripe */}
          <div
            className="h-3 w-full border-b-2 border-[#1E1B18] transition-colors duration-300"
            style={{ backgroundColor: activeItem.cardAccent }}
          />

          <div className="p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeItem.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -36 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
              >
                {/* Portrait Column */}
                <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
                  <div
                    className="relative w-full max-w-[260px] overflow-hidden rounded-[22px] border-2 border-[#1E1B18] shadow-[4px_4px_0_#1E1B18]"
                    style={{ backgroundColor: activeItem.avatarBg }}
                  >
                    {activeItem.avatar && !brokenImages[activeItem.id] ? (
                      <img
                        src={activeItem.avatar}
                        alt={`Ilustrasi 3D ${activeItem.name}, ${activeItem.role} di ${activeItem.company}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [activeItem.id]: true,
                          }))
                        }
                        className="block aspect-square w-full object-cover"
                      />
                    ) : (
                      <div className="flex aspect-square w-full flex-col items-center justify-center p-6">
                        <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#1E1B18] bg-[#FFFDF7] font-display text-3xl font-extrabold text-[#1E1B18] shadow-[3px_3px_0_#1E1B18]">
                          {activeItem.initials}
                        </div>
                        <span className="mt-4 font-display text-base font-extrabold text-[#1E1B18]">
                          {activeItem.company}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Clean unboxed attribution metadata */}
                  <div className="mt-5 text-center lg:text-left">
                    <h3 className="font-display text-2xl font-extrabold text-[#1E1B18]">
                      {activeItem.name}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center justify-center lg:justify-start gap-x-2 text-sm font-medium text-[#1E1B18]/70">
                      <span>{activeItem.role}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-bold text-[#3A1078]">
                        {activeItem.company}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeItem.sector}</span>
                    </div>
                  </div>
                </div>

                {/* Quote & Quantified Before/After Proof Column */}
                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Quote
                        className="h-9 w-9 text-[#EA4C2F] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs font-bold tabular-nums text-[#1E1B18]/55">
                        {String(safeIndex + 1).padStart(2, '0')} /{' '}
                        {String(filtered.length).padStart(2, '0')}
                      </span>
                    </div>

                    <p className="mt-4 font-display text-xl font-bold leading-snug text-[#1E1B18] sm:text-2xl lg:text-[26px]">
                      &ldquo;{activeItem.quote}&rdquo;
                    </p>
                  </div>

                  {/* Quantified Outcome Highlight */}
                  <div className="mt-8 border-t-2 border-[#1E1B18]/12 pt-6">
                    <p className="font-display text-lg font-extrabold text-[#3A1078] sm:text-xl tabular-nums">
                      {activeItem.headlineMetric}
                    </p>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-xl bg-[#FDF8EC] p-4 border border-[#1E1B18]/15">
                        <span className="text-xs font-bold text-[#1E1B18]/55">
                          Sebelum Kineta
                        </span>
                        <p className="mt-1 text-sm font-semibold text-[#1E1B18]/85">
                          {activeItem.beforeState}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#EDF7EC] p-4 border border-[#1E1B18]/15">
                        <span className="text-xs font-bold text-[#1E1B18]/65">
                          Sesudah Kineta
                        </span>
                        <p className="mt-1 text-sm font-bold text-[#1E1B18]">
                          {activeItem.afterOutcome}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Controls: Prev/Next + Clickable Founder Deck */}
            <div className="mt-8 flex flex-col gap-4 border-t border-[#1E1B18]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2.5">
                {filtered.map((item, idx) => {
                  const isCurrent = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectCard(idx)}
                      className={`inline-flex items-center gap-2.5 rounded-xl border-2 px-3.5 py-2 text-left text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA4C2F] ${
                        isCurrent
                          ? 'border-[#1E1B18] bg-[#DDF93B] text-[#1E1B18] shadow-[2px_2px_0_#1E1B18]'
                          : 'border-[#1E1B18]/20 bg-[#FDF8EC] text-[#1E1B18]/75 hover:border-[#1E1B18] hover:text-[#1E1B18]'
                      }`}
                    >
                      <span
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#1E1B18] text-[10px] font-extrabold text-[#1E1B18]"
                        style={{ backgroundColor: item.avatarBg }}
                      >
                        {item.initials}
                      </span>
                      <span>{item.name.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Testimoni sebelumnya"
                  className="neo-btn inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF8EC] text-[#1E1B18] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA4C2F]"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Testimoni berikutnya"
                  className="neo-btn inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EA4C2F] text-[#FFFDF7] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1B18]"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
