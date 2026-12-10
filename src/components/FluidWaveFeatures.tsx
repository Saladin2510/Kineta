import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FEATURES_DATA,
  GENERATED_ASSETS,
  type FeatureItem,
} from '../data/startupData';

function FunkyFeatureIcon({ type }: { type: FeatureItem['iconType'] }) {
  switch (type) {
    case 'bolt':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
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
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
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
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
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
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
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
  { id: 's1', left: '4%', top: '10%', size: 22, color: '#DDF93B', duration: '2.8s', delay: '-0.2s', shape: 'four-point' },
  { id: 's2', left: '12%', top: '38%', size: 14, color: '#FFFDF5', duration: '3.6s', delay: '-1.8s', shape: 'five-point' },
  { id: 's3', left: '6%', top: '76%', size: 20, color: '#38BDF8', duration: '3.1s', delay: '-0.9s', shape: 'four-point' },
  { id: 's4', left: '24%', top: '7%', size: 15, color: '#FF2D95', duration: '2.6s', delay: '-1.4s', shape: 'diamond' },
  { id: 's5', left: '36%', top: '52%', size: 18, color: '#FACC15', duration: '3.9s', delay: '-2.7s', shape: 'four-point' },
  { id: 's6', left: '47%', top: '12%', size: 24, color: '#FFFDF5', duration: '3.2s', delay: '-0.5s', shape: 'four-point' },
  { id: 's7', left: '53%', top: '88%', size: 17, color: '#DDF93B', duration: '2.9s', delay: '-1.6s', shape: 'five-point' },
  { id: 's8', left: '60%', top: '26%', size: 14, color: '#FF2D95', duration: '3.5s', delay: '-2.1s', shape: 'diamond' },
  { id: 's9', left: '68%', top: '8%', size: 21, color: '#DDF93B', duration: '2.7s', delay: '-1.1s', shape: 'four-point' },
  { id: 's10', left: '78%', top: '14%', size: 15, color: '#38BDF8', duration: '3.8s', delay: '-0.4s', shape: 'five-point' },
  { id: 's11', left: '92%', top: '18%', size: 26, color: '#DDF93B', duration: '3.0s', delay: '-1.9s', shape: 'four-point' },
  { id: 's12', left: '95%', top: '48%', size: 16, color: '#FFFDF5', duration: '2.5s', delay: '-0.7s', shape: 'diamond' },
  { id: 's13', left: '89%', top: '82%', size: 22, color: '#FF2D95', duration: '3.4s', delay: '-2.3s', shape: 'four-point' },
  { id: 's14', left: '28%', top: '91%', size: 19, color: '#FACC15', duration: '3.3s', delay: '-1.2s', shape: 'four-point' },
  { id: 's15', left: '16%', top: '18%', size: 12, color: '#C4B5FD', duration: '2.4s', delay: '-0.6s', shape: 'diamond' },
  { id: 's16', left: '82%', top: '56%', size: 13, color: '#FACC15', duration: '4.1s', delay: '-2.9s', shape: 'five-point' },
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
  const [selectedId, setSelectedId] = useState<string>(FEATURES_DATA[0].id);
  const [imgError, setImgError] = useState(false);

  const selectedFeature =
    FEATURES_DATA.find((item) => item.id === selectedId) ?? FEATURES_DATA[0];

  return (
    <section id="keunggulan" className="relative bg-white overflow-hidden">
      {/* Upper white editorial zone matching Image 2's bold purple headline */}
      <div className="mx-auto max-w-[1280px] px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-20">
        <div className="max-w-xl">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.1rem,4.4vw,3.6rem)] font-extrabold leading-[1.06] tracking-tight text-[#3A1078]"
          >
            Kenapa Kineta Beda Dari Yang Lain?
          </motion.h2>
          <p className="mt-4 text-base font-medium leading-relaxed text-[#1E1B18]/75">
            Dirancang khusus untuk startup yang menolak tampilan seragam. Klik
            tiap keunggulan di bawah untuk melihat dampak terukur pada tim
            produk Anda.
          </p>
        </div>
      </div>

      {/* Sculpted diagonal top fluid wave flowing smoothly from top-right to bottom-left */}
      <div className="relative -mb-[2px] h-[128px] w-full overflow-hidden bg-white leading-none sm:h-[172px] lg:h-[215px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[8%] top-[24%] h-[195%] w-[116%] -rotate-[3.6deg] origin-center"
        >
          {/* Secondary translucent violet crest flowing right-to-left for liquid parallax depth */}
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
            top: '28%',
            size: 20,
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
            top: '56%',
            size: 16,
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
            top: '62%',
            size: 15,
            color: '#FF2D95',
            duration: '2.9s',
            delay: '-2.0s',
            shape: 'diamond',
          }}
        />
      </div>

      {/* Main Deep Royal Purple Organic Wave Canvas with diagonal fluid currents & twinkling stars */}
      <div className="relative overflow-hidden bg-[#3A1078] py-10 text-white sm:py-14 lg:py-16">
        {/* Flowing diagonal liquid ribbons sweeping from top-right to bottom-left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="animate-fluid-current absolute -right-[25%] -top-[20%] h-[220px] w-[140%] rounded-full blur-3xl"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(167,139,250,0.28) 35%, rgba(255,45,149,0.2) 68%, transparent 100%)',
            }}
          />
          <div
            className="animate-fluid-current absolute -left-[20%] bottom-[5%] h-[200px] w-[135%] rounded-full blur-3xl"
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
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left/Center: 4 staggered organic funky feature blocks inspired by Image 2 */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8">
                {FEATURES_DATA.map((feature, index) => {
                  const isSelected = feature.id === selectedId;
                  // Stagger the right column vertically to mirror Image 2's diagonal organic flow
                  const staggerClass =
                    index % 2 === 1 ? 'sm:-translate-y-7' : 'sm:translate-y-2';

                  return (
                    <motion.button
                      key={feature.id}
                      type="button"
                      onClick={() => setSelectedId(feature.id)}
                      whileHover={{ y: -4, scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className={`group text-left rounded-[22px] p-6 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DDF93B] ${staggerClass} ${
                        isSelected
                          ? 'bg-[#4C1D95] ring-2 ring-[#DDF93B] shadow-[0_12px_30px_rgba(16,4,38,0.45)]'
                          : 'bg-[#2E0B61]/75 hover:bg-[#431687]/90 ring-1 ring-white/12'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="font-mono text-xs font-bold tracking-wider text-[#DDF93B]">
                            {feature.number}.
                          </span>
                          <h3 className="mt-1 font-display text-xl font-extrabold leading-snug tracking-[0.01em] text-white">
                            {feature.title}
                          </h3>
                        </div>
                        <div className="transition-transform duration-200 group-hover:rotate-6 group-hover:scale-110">
                          <FunkyFeatureIcon type={feature.iconType} />
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-white/82">
                        {feature.description}
                      </p>

                      <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#DDF93B]">
                        <span className="font-mono tabular-nums text-sm">
                          {feature.metricValue}
                        </span>
                        <span aria-hidden="true" className="text-white/40">
                          /
                        </span>
                        <span className="text-white/75 truncate">
                          {isSelected ? 'Sedang dilihat' : 'Lihat detail'}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Right: 3D Isometric Studio Visual + Interactive Live Detail Card */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <motion.div
                whileHover={{ rotate: -1, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-[26px] border-2 border-[#DDF93B]/60 bg-[#3A1078] shadow-[8px_8px_0_rgba(18,5,44,0.65)]"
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
                  <div className="flex aspect-square w-full flex-col items-center justify-center bg-[#4C1D95] p-8 text-center">
                    <span className="font-display text-2xl font-extrabold text-[#DDF93B]">
                      Modular 3D Workspace
                    </span>
                  </div>
                )}
              </motion.div>

              {/* Smoothly animated selected feature proof panel */}
              <div className="rounded-[22px] border-2 border-[#1E1B18] bg-[#FDF8EC] p-6 text-[#1E1B18] shadow-[5px_5px_0_#1E1B18]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedFeature.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-lg font-extrabold text-[#3A1078]">
                        {selectedFeature.number}. {selectedFeature.title}
                      </span>
                      <span className="font-mono text-2xl font-bold tabular-nums text-[#EA4C2F] shrink-0">
                        {selectedFeature.metricValue}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-[#1E1B18]/60">
                      {selectedFeature.metricContext}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#1E1B18]/85">
                      {selectedFeature.detailCopy}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Organic bottom purple fluid wave flowing smoothly from top-right to bottom-left into cream */}
      <div className="relative -mt-[2px] h-[124px] w-full overflow-hidden bg-[#FDF8EC] leading-none sm:h-[168px] lg:h-[205px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[8%] -top-[108%] h-[188%] w-[116%] -rotate-[3.6deg] origin-center"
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
            top: '38%',
            size: 20,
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
            top: '28%',
            size: 16,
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
            top: '18%',
            size: 15,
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

