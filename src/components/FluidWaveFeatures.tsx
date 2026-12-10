import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import {
  FEATURES_DATA,
  GENERATED_ASSETS,
  type FeatureItem,
} from '../data/startupData';

function FunkyFeatureIcon({
  type,
  compact = false,
}: {
  type: FeatureItem['iconType'];
  compact?: boolean;
}) {
  const sizeClass = compact ? 'h-10 w-10 shrink-0' : 'h-12 w-12 shrink-0';

  switch (type) {
    case 'bolt':
      return (
        <svg viewBox="0 0 64 64" className={sizeClass} aria-hidden="true">
          <circle cx="32" cy="34" r="24" fill="#DDF93B" stroke="#1E1B18" strokeWidth="2.5" />
          <path
            d="M35 12 L19 36 H31 L27 52 L45 28 H33 L35 12 Z"
            fill="#EA4C2F"
            stroke="#1E1B18"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'blocks':
      return (
        <svg viewBox="0 0 64 64" className={sizeClass} aria-hidden="true">
          <rect
            x="10"
            y="26"
            width="24"
            height="24"
            rx="6"
            fill="#FF2D95"
            stroke="#1E1B18"
            strokeWidth="2.5"
          />
          <rect
            x="30"
            y="12"
            width="24"
            height="24"
            rx="6"
            fill="#38BDF8"
            stroke="#1E1B18"
            strokeWidth="2.5"
          />
          <circle
            cx="42"
            cy="44"
            r="11"
            fill="#DDF93B"
            stroke="#1E1B18"
            strokeWidth="2.5"
          />
        </svg>
      );
    case 'rocket':
      return (
        <svg viewBox="0 0 64 64" className={sizeClass} aria-hidden="true">
          <path
            d="M32 8 C42 14 48 26 48 40 L38 46 H26 L16 40 C16 26 22 14 32 8 Z"
            fill="#4ADE80"
            stroke="#1E1B18"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="27" r="6" fill="#FFFDF5" stroke="#1E1B18" strokeWidth="2.5" />
          <path
            d="M26 46 L32 57 L38 46"
            fill="#FACC15"
            stroke="#1E1B18"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'chart':
      return (
        <svg viewBox="0 0 64 64" className={sizeClass} aria-hidden="true">
          <rect
            x="10"
            y="34"
            width="11"
            height="20"
            rx="4"
            fill="#FACC15"
            stroke="#1E1B18"
            strokeWidth="2.5"
          />
          <rect
            x="26"
            y="22"
            width="11"
            height="32"
            rx="4"
            fill="#FF2D95"
            stroke="#1E1B18"
            strokeWidth="2.5"
          />
          <rect
            x="42"
            y="11"
            width="12"
            height="43"
            rx="4"
            fill="#38BDF8"
            stroke="#1E1B18"
            strokeWidth="2.5"
          />
        </svg>
      );
  }
}

interface TwinkleStar {
  id: string;
  left: string;
  top: string;
  size: number;
  color: string;
  duration: string;
  delay: string;
  shape: 'four-point' | 'five-point' | 'diamond';
}

const TWINKLE_STARS: TwinkleStar[] = [
  { id: 's1', left: '4%', top: '10%', size: 20, color: '#DDF93B', duration: '2.8s', delay: '-0.2s', shape: 'four-point' },
  { id: 's2', left: '12%', top: '42%', size: 13, color: '#FFFDF5', duration: '3.6s', delay: '-1.8s', shape: 'five-point' },
  { id: 's3', left: '6%', top: '78%', size: 18, color: '#38BDF8', duration: '3.1s', delay: '-0.9s', shape: 'four-point' },
  { id: 's4', left: '24%', top: '8%', size: 14, color: '#FF2D95', duration: '2.6s', delay: '-1.4s', shape: 'diamond' },
  { id: 's5', left: '44%', top: '10%', size: 22, color: '#FFFDF5', duration: '3.2s', delay: '-0.5s', shape: 'four-point' },
  { id: 's6', left: '54%', top: '86%', size: 16, color: '#DDF93B', duration: '2.9s', delay: '-1.6s', shape: 'five-point' },
  { id: 's7', left: '62%', top: '22%', size: 13, color: '#FF2D95', duration: '3.5s', delay: '-2.1s', shape: 'diamond' },
  { id: 's8', left: '72%', top: '9%', size: 20, color: '#DDF93B', duration: '2.7s', delay: '-1.1s', shape: 'four-point' },
  { id: 's9', left: '92%', top: '16%', size: 24, color: '#DDF93B', duration: '3.0s', delay: '-1.9s', shape: 'four-point' },
  { id: 's10', left: '95%', top: '52%', size: 15, color: '#FFFDF5', duration: '2.5s', delay: '-0.7s', shape: 'diamond' },
  { id: 's11', left: '89%', top: '84%', size: 20, color: '#FF2D95', duration: '3.4s', delay: '-2.3s', shape: 'four-point' },
  { id: 's12', left: '28%', top: '90%', size: 18, color: '#FACC15', duration: '3.3s', delay: '-1.2s', shape: 'four-point' },
  { id: 's13', left: '82%', top: '56%', size: 13, color: '#FACC15', duration: '4.1s', delay: '-2.9s', shape: 'five-point' },
];

function TwinklingStarGlyph({ star }: { star: TwinkleStar }) {
  return (
    <span
      aria-hidden="true"
      className="animate-star-twinkle pointer-events-none absolute select-none"
      style={{
        left: star.left,
        top: star.top,
        width: star.size,
        height: star.size,
        color: star.color,
        animationDuration: star.duration,
        animationDelay: star.delay,
      }}
    >
      {star.shape === 'four-point' && (
        <svg viewBox="0 0 32 32" className="h-full w-full">
          <path
            d="M16 1 L19.8 12.2 L31 16 L19.8 19.8 L16 31 L12.2 19.8 L1 16 L12.2 12.2 Z"
            fill="currentColor"
          />
        </svg>
      )}
      {star.shape === 'five-point' && (
        <svg viewBox="0 0 32 32" className="h-full w-full">
          <path
            d="M16 2 L19.9 11.2 L30 12.1 L22.3 18.6 L24.6 28.5 L16 23.2 L7.4 28.5 L9.7 18.6 L2 12.1 L12.1 11.2 Z"
            fill="currentColor"
          />
        </svg>
      )}
      {star.shape === 'diamond' && (
        <svg viewBox="0 0 24 24" className="h-full w-full">
          <path d="M12 2 L20 12 L12 22 L4 12 Z" fill="currentColor" />
        </svg>
      )}
    </span>
  );
}

export default function FluidWaveFeatures() {
  const [expandedId, setExpandedId] = useState<string | null>(FEATURES_DATA[0].id);
  const [imgError, setImgError] = useState(false);

  const activeFeature =
    FEATURES_DATA.find((item) => item.id === expandedId) ?? FEATURES_DATA[0];

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="keunggulan" className="relative bg-white overflow-hidden">
      {/* Compact upper white editorial header tailored to keep whole section within 100vh on desktop */}
      <div className="mx-auto max-w-[1280px] px-4 pt-8 pb-2 sm:px-6 lg:px-8 lg:pt-10 lg:pb-1">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl font-display text-[clamp(1.85rem,3.6vw,2.9rem)] font-extrabold leading-[1.06] tracking-tight text-[#3A1078]"
          >
            Kenapa Kineta Beda Dari Yang Lain?
          </motion.h2>
          <p className="max-w-md text-sm font-medium leading-relaxed text-[#1E1B18]/75 sm:text-base">
            Klik tiap poin untuk membuka atau menutup detail keunggulan dan
            dampak terukurnya.
          </p>
        </div>
      </div>

      {/* Slimmer diagonal top fluid wave flowing smoothly from top-right to bottom-left */}
      <div className="relative -mb-[2px] h-[72px] w-full overflow-hidden bg-white leading-none sm:h-[94px] lg:h-[112px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[8%] top-[24%] h-[205%] w-[116%] -rotate-[2.4deg] origin-center"
        >
          {/* Secondary translucent violet crest flowing right-to-left */}
          <svg
            viewBox="0 0 2880 260"
            fill="none"
            preserveAspectRatio="none"
            className="animate-wave-flow-slow absolute inset-y-0 left-0 h-full w-[200%] opacity-40"
          >
            <path
              d="M0,48 C160,8 320,92 480,46 C640,0 800,84 960,42 C1120,0 1280,88 1440,48 C1600,8 1760,92 1920,46 C2080,0 2240,84 2400,42 C2560,0 2720,88 2880,48 L2880,260 L0,260 Z"
              fill="#6D28D9"
            />
          </svg>

          {/* Primary deep royal purple fluid wave gliding seamlessly top-right to bottom-left */}
          <svg
            viewBox="0 0 2880 260"
            fill="none"
            preserveAspectRatio="none"
            className="animate-wave-flow-fast absolute inset-y-0 left-0 h-full w-[200%]"
          >
            <path
              d="M0,62 C140,22 240,104 360,72 C490,38 590,14 760,58 C910,96 1000,24 1120,66 C1230,104 1300,102 1440,62 C1580,22 1680,104 1800,72 C1930,38 2030,14 2200,58 C2350,96 2440,24 2560,66 C2670,104 2740,102 2880,62 L2880,260 L0,260 Z"
              fill="#3A1078"
            />
          </svg>
        </div>

        {/* Twinkling accent stars floating along the top fluid crest */}
        <TwinklingStarGlyph
          star={{
            id: 'top-s1',
            left: '84%',
            top: '22%',
            size: 18,
            color: '#DDF93B',
            duration: '2.7s',
            delay: '-0.3s',
            shape: 'four-point',
          }}
        />
        <TwinklingStarGlyph
          star={{
            id: 'top-s2',
            left: '64%',
            top: '54%',
            size: 14,
            color: '#FFFDF5',
            duration: '3.4s',
            delay: '-1.5s',
            shape: 'five-point',
          }}
        />
        <TwinklingStarGlyph
          star={{
            id: 'top-s3',
            left: '93%',
            top: '58%',
            size: 14,
            color: '#FF2D95',
            duration: '2.9s',
            delay: '-2.0s',
            shape: 'diamond',
          }}
        />
      </div>

      {/* Main Deep Royal Purple Organic Wave Canvas — compact to fit desktop 100vh */}
      <div className="relative overflow-hidden bg-[#3A1078] py-6 text-white sm:py-8 lg:py-9">
        {/* Flowing diagonal liquid ribbons sweeping from top-right to bottom-left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="animate-fluid-current absolute -right-[25%] -top-[20%] h-[200px] w-[140%] rounded-full blur-3xl"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(167,139,250,0.28) 35%, rgba(255,45,149,0.2) 68%, transparent 100%)',
            }}
          />
          <div
            className="animate-fluid-current absolute -left-[20%] bottom-[5%] h-[180px] w-[135%] rounded-full blur-3xl"
            style={{
              animationDelay: '-6s',
              background:
                'linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.18) 40%, rgba(221,249,59,0.16) 72%, transparent 100%)',
            }}
          />

          {/* Alternating bright and dim funky stars */}
          {TWINKLE_STARS.map((star) => (
            <TwinklingStarGlyph key={star.id} star={star} />
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
            {/* Left: 4 Interactive Expandable/Collapsible Feature Dropdown Points */}
            <div className="lg:col-span-7 space-y-3">
              {FEATURES_DATA.map((feature) => {
                const isOpen = feature.id === expandedId;

                return (
                  <motion.div
                    key={feature.id}
                    layout
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className={`overflow-hidden rounded-[20px] transition-colors duration-200 ${
                      isOpen
                        ? 'bg-[#4C1D95] ring-2 ring-[#DDF93B] shadow-[0_10px_24px_rgba(16,4,38,0.42)]'
                        : 'bg-[#2E0B61]/80 hover:bg-[#431687]/90 ring-1 ring-white/14'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggle(feature.id)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer sm:px-5 sm:py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DDF93B]"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div className="transition-transform duration-200 group-hover:rotate-6 group-hover:scale-105">
                          <FunkyFeatureIcon type={feature.iconType} compact />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-[#DDF93B]">
                              {feature.number}.
                            </span>
                            <h3 className="truncate font-display text-base font-extrabold text-white sm:text-lg">
                              {feature.title}
                            </h3>
                          </div>
                          {!isOpen && (
                            <p className="mt-0.5 truncate text-xs text-white/65">
                              {feature.metricContext}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono text-sm font-bold tabular-nums text-[#DDF93B] sm:text-base">
                          {feature.metricValue}
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition-colors group-hover:bg-white/20">
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#DDF93B]' : ''
                            }`}
                          />
                        </span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-white/12 px-4 pt-3 pb-4 sm:px-5 sm:pb-4.5">
                            <p className="text-sm font-medium leading-relaxed text-white/90">
                              {feature.description}
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-white/72">
                              {feature.detailCopy}
                            </p>
                            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold text-[#DDF93B]">
                              <span className="font-mono tabular-nums">
                                {feature.metricValue}
                              </span>
                              <span aria-hidden="true" className="text-white/40">
                                ·
                              </span>
                              <span className="text-white/80">
                                {feature.metricContext}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            {/* Right: Compact 3D Isometric Studio Visual + Integrated Live Metric Strip */}
            <div className="lg:col-span-5 flex flex-col items-center gap-4">
              <motion.div
                whileHover={{ rotate: -1, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                className="relative w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[330px] overflow-hidden rounded-[24px] border-2 border-[#DDF93B]/60 bg-[#3A1078] shadow-[7px_7px_0_rgba(18,5,44,0.65)]"
              >
                {!imgError ? (
                  <img
                    src={GENERATED_ASSETS.featureStudio3d}
                    alt="Ilustrasi 3D isometrik ruang kerja modular Kineta di atas latar ungu"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="block aspect-square w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-square w-full flex-col items-center justify-center bg-[#4C1D95] p-6 text-center">
                    <span className="font-display text-xl font-extrabold text-[#DDF93B]">
                      Modular 3D Workspace
                    </span>
                  </div>
                )}
              </motion.div>

              {/* Compact single-strip active highlight synced with open dropdown */}
              <div className="w-full max-w-[330px] rounded-2xl border-2 border-[#1E1B18] bg-[#FDF8EC] px-4 py-3 text-[#1E1B18] shadow-[4px_4px_0_#1E1B18]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-extrabold text-[#3A1078]">
                        {activeFeature.number}. {activeFeature.title}
                      </p>
                      <p className="truncate text-[11px] font-semibold text-[#1E1B18]/65">
                        {activeFeature.metricContext}
                      </p>
                    </div>
                    <span className="font-mono text-lg font-bold tabular-nums text-[#EA4C2F] shrink-0">
                      {activeFeature.metricValue}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slimmer bottom purple fluid wave flowing smoothly from top-right to bottom-left into cream */}
      <div className="relative -mt-[2px] h-[72px] w-full overflow-hidden bg-[#FDF8EC] leading-none sm:h-[94px] lg:h-[110px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[8%] -top-[116%] h-[196%] w-[116%] -rotate-[2.4deg] origin-center"
        >
          {/* Secondary translucent violet bottom crest flowing right-to-left */}
          <svg
            viewBox="0 0 2880 260"
            fill="none"
            preserveAspectRatio="none"
            className="animate-wave-flow-slow absolute inset-y-0 left-0 h-full w-[200%] opacity-38"
          >
            <path
              d="M0,0 L2880,0 L2880,214 C2720,254 2560,170 2400,216 C2240,262 2080,178 1920,220 C1760,262 1600,174 1440,214 C1280,254 1120,170 960,216 C800,262 640,178 480,220 C320,262 160,174 0,214 Z"
              fill="#6D28D9"
            />
          </svg>

          {/* Primary deep royal purple bottom fluid wave */}
          <svg
            viewBox="0 0 2880 260"
            fill="none"
            preserveAspectRatio="none"
            className="animate-wave-flow-fast absolute inset-y-0 left-0 h-full w-[200%]"
          >
            <path
              d="M0,0 L2880,0 L2880,198 C2740,158 2670,156 2560,194 C2440,236 2350,164 2200,202 C2030,246 1930,222 1800,188 C1680,156 1580,238 1440,198 C1300,158 1230,156 1120,194 C1000,236 910,164 760,202 C590,246 490,222 360,188 C240,156 140,238 0,198 Z"
              fill="#3A1078"
            />
          </svg>
        </div>

        {/* Twinkling accent stars near the bottom purple wave edge */}
        <TwinklingStarGlyph
          star={{
            id: 'bot-s1',
            left: '14%',
            top: '32%',
            size: 18,
            color: '#DDF93B',
            duration: '2.8s',
            delay: '-1.3s',
            shape: 'four-point',
          }}
        />
        <TwinklingStarGlyph
          star={{
            id: 'bot-s2',
            left: '38%',
            top: '24%',
            size: 14,
            color: '#FFFDF5',
            duration: '3.5s',
            delay: '-0.4s',
            shape: 'five-point',
          }}
        />
        <TwinklingStarGlyph
          star={{
            id: 'bot-s3',
            left: '66%',
            top: '16%',
            size: 14,
            color: '#38BDF8',
            duration: '3.1s',
            delay: '-2.2s',
            shape: 'diamond',
          }}
        />
      </div>
    </section>
  );
}

