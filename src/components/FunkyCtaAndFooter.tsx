import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check, Mail, Phone, MapPin } from 'lucide-react';
import { GENERATED_ASSETS, GLOBAL_HUBS, type GlobalHub } from '../data/startupData';

interface FunkyCtaAndFooterProps {
  onOpenContactModal: () => void;
  onNavigate: (sectionId: string) => void;
}

const GLOBE_PIN_COORDS: Record<string, { x: number; y: number }> = {
  sf: { x: 22, y: 39 },
  london: { x: 48, y: 29 },
  berlin: { x: 56, y: 31 },
  tokyo: { x: 84, y: 40 },
  singapore: { x: 73, y: 57 },
  jakarta: { x: 77, y: 63 },
};

export default function FunkyCtaAndFooter({
  onOpenContactModal,
  onNavigate,
}: FunkyCtaAndFooterProps) {
  const [selectedHub, setSelectedHub] = useState<GlobalHub>(GLOBAL_HUBS[0]);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [rocketImgError, setRocketImgError] = useState(false);

  const handleCopy = async (text: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback ignored silently if blocked in sandbox
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 2200);
  };

  return (
    <div id="kontak" className="relative bg-white overflow-hidden">
      {/* Upper Funky 3D CTA Zone inspired by Image 3 with animated fluid background ribbons */}
      <section className="relative mx-auto max-w-[1280px] overflow-hidden px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Mobile & Tablet Portrait Fluid Ribbons (native portrait aspect ratio — zero stretching) */}
        <svg
          viewBox="0 0 420 760"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full lg:hidden"
        >
          <defs>
            <linearGradient id="cta-pink-fluid-mob" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE6F4" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#FFD1EC" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#EDE9FE" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id="cta-stream-vivid-mob" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF2D95" />
              <stop offset="50%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#EA4C2F" />
            </linearGradient>
            <linearGradient id="cta-lime-ribbon-mob" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ECFF33" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#B3D6B1" stopOpacity="0.42" />
            </linearGradient>
          </defs>

          {/* Graceful organic pastel-pink fluid S-ribbon tailored for vertical mobile layout */}
          <motion.path
            stroke="url(#cta-pink-fluid-mob)"
            strokeWidth="36"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{
              d: 'M-30 330 C75 280 155 375 255 345 C345 318 375 235 450 265',
            }}
            animate={{
              d: [
                'M-30 330 C75 280 155 375 255 345 C345 318 375 235 450 265',
                'M-30 352 C85 312 165 398 265 362 C352 330 382 260 450 288',
                'M-30 330 C75 280 155 375 255 345 C345 318 375 235 450 265',
              ],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Flowing energy highlight thread riding smoothly along the mobile pink ribbon */}
          <motion.path
            d="M-30 338 C78 292 158 384 258 352 C348 322 378 244 450 272"
            stroke="url(#cta-stream-vivid-mob)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="72 54 28 66"
            strokeOpacity="0.45"
            animate={{ strokeDashoffset: [0, -440] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          />

          {/* Lower gentle lime-mint fluid ribbon framing the CTA button cleanly */}
          <motion.path
            stroke="url(#cta-lime-ribbon-mob)"
            strokeWidth="22"
            strokeLinecap="round"
            initial={{
              d: 'M-30 620 C95 572 195 668 310 618 C375 590 412 612 455 595',
            }}
            animate={{
              d: [
                'M-30 620 C95 572 195 668 310 618 C375 590 412 612 455 595',
                'M-30 604 C105 648 205 578 320 632 C382 658 416 600 455 616',
                'M-30 620 C95 572 195 668 310 618 C375 590 412 612 455 595',
              ],
            }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Subtle dashed contour line gliding along the lower mobile ribbon */}
          <motion.path
            d="M-30 616 C98 576 198 660 312 614 C376 588 414 608 455 594"
            stroke="#3A1078"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="14 18 42 18"
            strokeOpacity="0.22"
            animate={{ strokeDashoffset: [0, 368] }}
            transition={{ duration: 13, repeat: Infinity, ease: 'linear' }}
          />
        </svg>

        {/* Desktop Landscape Fluid Ribbons (native landscape aspect ratio — zero stretching) */}
        <svg
          viewBox="0 0 1280 500"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        >
          <defs>
            <linearGradient id="cta-pink-fluid" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE6F4" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#FFD1EC" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#EDE9FE" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="cta-stream-vivid" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF2D95" />
              <stop offset="50%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#EA4C2F" />
            </linearGradient>
            <linearGradient id="cta-lime-ribbon" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ECFF33" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#B3D6B1" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Soft breathing pastel-pink fluid ribbon (morphing smoothly) */}
          <motion.path
            stroke="url(#cta-pink-fluid)"
            strokeWidth="48"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{
              d: 'M490 115 C640 75 735 140 695 248 C652 360 745 430 885 374 C1020 320 1078 195 1178 242 C1235 268 1268 165 1255 38',
            }}
            animate={{
              d: [
                'M490 115 C640 75 735 140 695 248 C652 360 745 430 885 374 C1020 320 1078 195 1178 242 C1235 268 1268 165 1255 38',
                'M480 148 C635 114 716 180 726 276 C738 388 796 412 924 340 C1042 275 1094 236 1192 268 C1246 286 1272 146 1248 22',
                'M490 115 C640 75 735 140 695 248 C652 360 745 430 885 374 C1020 320 1078 195 1178 242 C1235 268 1268 165 1255 38',
              ],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Flowing energy highlight thread riding smoothly along the ribbon */}
          <motion.path
            d="M490 122 C640 86 730 154 700 256 C666 366 756 422 894 366 C1026 314 1084 204 1184 248 C1238 272 1268 162 1255 38"
            stroke="url(#cta-stream-vivid)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="130 90 40 110"
            strokeOpacity="0.45"
            animate={{ strokeDashoffset: [0, -740] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          />

          {/* Secondary subtle lime-mint fluid wave gliding gently across lower canvas */}
          <motion.path
            stroke="url(#cta-lime-ribbon)"
            strokeWidth="22"
            strokeLinecap="round"
            initial={{
              d: 'M-40 406 C150 344 300 452 500 390 C680 336 840 442 1050 400 C1160 378 1235 410 1310 380',
            }}
            animate={{
              d: [
                'M-40 406 C150 344 300 452 500 390 C680 336 840 442 1050 400 C1160 378 1235 410 1310 380',
                'M-40 384 C170 436 320 352 525 412 C705 462 865 362 1068 414 C1172 438 1242 376 1310 404',
                'M-40 406 C150 344 300 452 500 390 C680 336 840 442 1050 400 C1160 378 1235 410 1310 380',
              ],
            }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Flowing crisp accent contour line weaving behind the lime ribbon */}
          <motion.path
            d="M-30 402 C160 348 310 442 510 386 C690 338 850 432 1056 394 C1166 374 1238 402 1310 378"
            stroke="#3A1078"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="18 24 64 24"
            strokeOpacity="0.22"
            animate={{ strokeDashoffset: [0, 520] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Electric Lime Splash + Floating 3D Startup Rocket (true transparent multiply blend) */}
          <div className="relative lg:col-span-6 flex items-center justify-center">
            {/* Electric lime organic flower splash silhouette inspired by Image 3 */}
            <motion.svg
              viewBox="0 0 420 420"
              aria-hidden="true"
              animate={{ rotate: [0, 4, 0, -4, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              className="w-[290px] sm:w-[380px] lg:w-[440px] h-auto select-none"
            >
              <path
                d="M172,48 C218,12 284,26 300,78 C355,82 396,136 376,192 C412,242 384,312 324,324 C294,382 216,406 160,374 C102,402 36,356 44,294 C8,246 28,170 84,152 C74,92 124,42 172,48 Z"
                fill="#ECFF33"
              />
            </motion.svg>

            {/* Bespoke 3D Startup Rocket with true transparent PNG alpha cutout (never clips background ribbons) */}
            <motion.div
              animate={{ y: [-6, 6, -6], rotate: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.06, rotate: 2 }}
              className="absolute inset-0 flex items-center justify-center p-4"
            >
              {!rocketImgError ? (
                <img
                  src={GENERATED_ASSETS.ctaRocket3d}
                  alt="Ilustrasi 3D roket peluncuran startup Kineta dengan petir magenta dan roda gigi emas"
                  referrerPolicy="no-referrer"
                  onError={() => setRocketImgError(true)}
                  className="h-[240px] w-[240px] sm:h-[315px] sm:w-[315px] lg:h-[365px] lg:w-[365px] object-contain drop-shadow-[0_14px_22px_rgba(30,27,24,0.22)] select-none"
                />
              ) : (
                <div className="flex h-60 w-60 items-center justify-center rounded-full border-2 border-[#1E1B18] bg-[#FF2D95] text-center font-display text-2xl font-extrabold text-white shadow-[5px_5px_0_#1E1B18]">
                  Siap Meluncur!
                </div>
              )}
            </motion.div>
          </div>

          {/* Right: Bold Funky CTA Copy & Hot Magenta Scalloped Button */}
          <div className="lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left">
            <h2 className="font-display text-[clamp(2.25rem,4.6vw,3.9rem)] font-extrabold leading-[1.03] tracking-tight text-[#1E1B18]">
              Siap Melesat Lebih Kencang? Hubungi Kami!
            </h2>
            <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-[#1E1B18]/75">
              Ceritakan target produk atau rencana peluncuran startup Anda. Tim
              studio kami siap membantu menyiapkan workspace khusus dalam 24
              jam.
            </p>

            <motion.button
              type="button"
              onClick={onOpenContactModal}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16 }}
              className="group mt-8 inline-flex items-center gap-4 rounded-full border-2 border-[#1E1B18] bg-[#FF2D95] py-2.5 pr-3 pl-7 text-base font-extrabold text-white shadow-[4px_4px_0_#1E1B18] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3A1078]"
            >
              <span>Hubungi Kami</span>
              {/* Scalloped bright yellow arrow medallion inspired by Image 3 */}
              <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#1E1B18] bg-[#ECFF33] text-[#1E1B18] transition-transform duration-200 group-hover:translate-x-1">
                <ArrowRight className="h-5 w-5 stroke-[2.5]" />
              </span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Gently Arched Warm Sand Footer inspired by Image 3 */}
      <footer className="relative mt-4">
        <div className="relative -mb-[2px] w-full overflow-hidden bg-white leading-none">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="block h-[56px] w-full sm:h-[86px] lg:h-[108px]"
          >
            <path
              d="M0,92 Q720,-35 1440,92 L1440,120 L0,120 Z"
              fill="#F3E4B3"
            />
          </svg>
        </div>

        <div className="bg-[#F3E4B3] pt-8 pb-12 sm:pt-12 sm:pb-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Left Column: Brand, Purple Funky Tagline, Contact Chips & Quiet Links */}
              <div className="lg:col-span-6">
                <a
                  href="#beranda"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('beranda');
                  }}
                  className="inline-flex items-center font-display text-2xl font-extrabold tracking-tight text-[#1E1B18]"
                >
                  <span>KINET</span>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="-mt-[2px] ml-[1px]"
                  >
                    <polygon
                      points="12,3 22,21 2,21"
                      fill="#EA4C2F"
                      stroke="#1E1B18"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>

                <h3 className="mt-5 max-w-md font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#3A1078]">
                  Bangun Produk Seru, Di Mana Saja, Kapan Saja
                </h3>

                {/* Interactive copyable contact buttons mirroring Image 3's warm chips */}
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => handleCopy('+62 21 5098 2040', 'phone')}
                    className="inline-flex items-center gap-3 rounded-full border-2 border-[#7C4D1E] bg-[#FFFDF7] py-2 pr-5 pl-2.5 text-sm font-bold text-[#3A1078] shadow-[2px_2px_0_#7C4D1E] transition-transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#7C4D1E] bg-[#F3E4B3] text-[#7C4D1E]">
                      {copiedField === 'phone' ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Phone className="h-4 w-4" />
                      )}
                    </span>
                    <span className="font-mono tabular-nums">
                      {copiedField === 'phone'
                        ? 'Nomor disalin!'
                        : '+62 21 5098 2040'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy('halo@kineta.studio', 'email')}
                    className="inline-flex items-center gap-3 rounded-full border-2 border-[#7C4D1E] bg-[#FFFDF7] py-2 pr-5 pl-2.5 text-sm font-bold text-[#3A1078] shadow-[2px_2px_0_#7C4D1E] transition-transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#7C4D1E] bg-[#F3E4B3] text-[#7C4D1E]">
                      {copiedField === 'email' ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Mail className="h-4 w-4" />
                      )}
                    </span>
                    <span>
                      {copiedField === 'email'
                        ? 'Email disalin!'
                        : 'halo@kineta.studio'}
                    </span>
                  </button>
                </div>

                {/* Quiet mirror links & copyright */}
                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold text-[#1E1B18]/75">
                  <button
                    type="button"
                    onClick={() => onNavigate('beranda')}
                    className="hover:text-[#3A1078] cursor-pointer"
                  >
                    Beranda
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('keunggulan')}
                    className="hover:text-[#3A1078] cursor-pointer"
                  >
                    Keunggulan
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('testimoni')}
                    className="hover:text-[#3A1078] cursor-pointer"
                  >
                    Testimoni
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('harga')}
                    className="hover:text-[#3A1078] cursor-pointer"
                  >
                    Harga
                  </button>
                </div>

                <p className="mt-4 text-xs font-medium text-[#1E1B18]/60">
                  © 2026 Kineta Studio. Seluruh hak cipta dilindungi.
                </p>
              </div>

              {/* Right Column: Redesigned Tactile 3D-Extruded Funky World Globe */}
              <div className="lg:col-span-6 flex flex-col items-center">
                <div className="relative w-full max-w-[440px]">
                  {/* Interactive Hub Detail Floating Card */}
                  <div className="mb-5 rounded-2xl border-2 border-[#1E1B18] bg-[#FFFDF7] p-4 shadow-[4px_4px_0_#1E1B18]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedHub.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="flex items-start justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-2 text-xs font-bold text-[#1E1B18]/60">
                            <MapPin
                              className="h-3.5 w-3.5 text-[#EA4C2F]"
                              aria-hidden="true"
                            />
                            <span>{selectedHub.country}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono">
                              {selectedHub.timezone}
                            </span>
                          </div>
                          <p className="mt-0.5 font-display text-lg font-extrabold text-[#3A1078]">
                            Hub {selectedHub.city}
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-[#1E1B18]/75">
                            {selectedHub.specialty}
                          </p>
                        </div>
                        <span className="font-mono text-xs font-bold tabular-nums text-[#EA4C2F] whitespace-nowrap shrink-0">
                          {selectedHub.teamsCount}
                        </span>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Redesigned 3D-Extruded Illustrated Globe with Orbital Ring & Flight Arcs */}
                  <div className="relative mx-auto aspect-square w-full max-w-[380px]">
                    <svg
                      viewBox="0 0 400 400"
                      className="h-full w-full overflow-visible"
                      role="img"
                      aria-label="Peta bola dunia 3D jaringan hub startup Kineta"
                    >
                      <defs>
                        <clipPath id="globe-sphere-clip">
                          <circle cx="200" cy="200" r="160" />
                        </clipPath>

                        {/* 3D spherical tropical ocean gradient */}
                        <radialGradient
                          id="globe-ocean-3d"
                          cx="34%"
                          cy="30%"
                          r="72%"
                        >
                          <stop offset="0%" stopColor="#D6FCFE" />
                          <stop offset="48%" stopColor="#8DEAF0" />
                          <stop offset="84%" stopColor="#52CAD9" />
                          <stop offset="100%" stopColor="#359EB3" />
                        </radialGradient>

                        {/* Sunlit lush green landmass gradient */}
                        <linearGradient
                          id="globe-land-top"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#8BD455" />
                          <stop offset="55%" stopColor="#69B342" />
                          <stop offset="100%" stopColor="#4F962E" />
                        </linearGradient>

                        {/* Soft inner atmospheric rim light */}
                        <radialGradient
                          id="globe-rim-shade"
                          cx="50%"
                          cy="50%"
                          r="50%"
                        >
                          <stop offset="76%" stopColor="#1E1B18" stopOpacity="0" />
                          <stop offset="100%" stopColor="#1B5E75" stopOpacity="0.28" />
                        </radialGradient>
                      </defs>

                      {/* Ground shadow ellipse beneath floating globe */}
                      <ellipse
                        cx="200"
                        cy="378"
                        rx="126"
                        ry="14"
                        fill="#C9B374"
                        opacity="0.7"
                      />

                      {/* Back half of tilted startup orbital ring */}
                      <g transform="rotate(-18 200 200)">
                        <path
                          d="M22,200 A178,56 0 0,1 378,200"
                          fill="none"
                          stroke="#3A1078"
                          strokeWidth="3"
                          strokeDasharray="7 8"
                          strokeOpacity="0.45"
                        />
                      </g>

                      {/* Main 3D Ocean Sphere */}
                      <circle
                        cx="200"
                        cy="200"
                        r="160"
                        fill="url(#globe-ocean-3d)"
                      />

                      {/* Spherical latitude & longitude grid lines */}
                      <g
                        clipPath="url(#globe-sphere-clip)"
                        stroke="#247F93"
                        strokeOpacity="0.16"
                        strokeWidth="1.4"
                        fill="none"
                      >
                        <ellipse cx="200" cy="200" rx="160" ry="52" />
                        <ellipse cx="200" cy="200" rx="160" ry="108" />
                        <ellipse cx="200" cy="200" rx="64" ry="160" />
                        <ellipse cx="200" cy="200" rx="118" ry="160" />
                        <line x1="40" y1="200" x2="360" y2="200" />
                        <line x1="200" y1="40" x2="200" y2="360" />
                      </g>

                      {/* 3D Extruded Landmass Depth Layer (shifted down +6px for raised island look) */}
                      <g
                        clipPath="url(#globe-sphere-clip)"
                        transform="translate(2, 6)"
                        fill="#356D22"
                      >
                        {/* North America */}
                        <path d="M52,112 C68,84 114,76 144,92 C160,101 154,126 142,140 C130,154 118,166 112,184 C104,196 92,192 86,178 C74,162 46,142 52,112 Z" />
                        {/* Greenland */}
                        <path d="M138,54 C156,48 176,56 172,72 C166,84 146,84 138,72 Z" />
                        {/* South America */}
                        <path d="M114,206 C134,200 156,214 162,236 C168,260 150,296 132,324 C122,334 112,318 110,296 C108,270 98,242 104,222 Z" />
                        {/* Europe */}
                        <path d="M182,102 C196,82 226,76 248,88 C258,96 252,120 238,132 C222,144 198,144 186,134 C176,124 176,112 182,102 Z" />
                        {/* Africa */}
                        <path d="M188,164 C210,154 242,162 254,186 C264,208 248,256 230,282 C218,296 202,286 196,264 C188,238 174,212 178,186 Z" />
                        {/* Asia */}
                        <path d="M250,92 C282,80 326,96 346,126 C358,148 346,184 322,198 C302,208 278,200 264,184 C252,168 242,138 244,112 Z" />
                        {/* Japan */}
                        <path d="M332,146 C342,144 348,158 340,170 C332,174 326,158 332,146 Z" />
                        {/* SE Asia & Indonesian Archipelago */}
                        <path d="M276,216 C294,210 318,216 326,228 C332,238 312,248 294,244 C280,242 268,228 276,216 Z" />
                        {/* Australia */}
                        <path d="M294,268 C316,258 342,268 346,290 C348,308 326,320 304,314 C288,308 282,282 294,268 Z" />
                      </g>

                      {/* Illuminated Top Landmass Surface Layer */}
                      <g
                        clipPath="url(#globe-sphere-clip)"
                        fill="url(#globe-land-top)"
                        stroke="#2E5F1C"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      >
                        {/* North America */}
                        <path d="M52,112 C68,84 114,76 144,92 C160,101 154,126 142,140 C130,154 118,166 112,184 C104,196 92,192 86,178 C74,162 46,142 52,112 Z" />
                        {/* Greenland */}
                        <path d="M138,54 C156,48 176,56 172,72 C166,84 146,84 138,72 Z" />
                        {/* South America */}
                        <path d="M114,206 C134,200 156,214 162,236 C168,260 150,296 132,324 C122,334 112,318 110,296 C108,270 98,242 104,222 Z" />
                        {/* Europe */}
                        <path d="M182,102 C196,82 226,76 248,88 C258,96 252,120 238,132 C222,144 198,144 186,134 C176,124 176,112 182,102 Z" />
                        {/* Africa */}
                        <path d="M188,164 C210,154 242,162 254,186 C264,208 248,256 230,282 C218,296 202,286 196,264 C188,238 174,212 178,186 Z" />
                        {/* Asia */}
                        <path d="M250,92 C282,80 326,96 346,126 C358,148 346,184 322,198 C302,208 278,200 264,184 C252,168 242,138 244,112 Z" />
                        {/* Japan */}
                        <path d="M332,146 C342,144 348,158 340,170 C332,174 326,158 332,146 Z" />
                        {/* SE Asia & Indonesian Archipelago */}
                        <path d="M276,216 C294,210 318,216 326,228 C332,238 312,248 294,244 C280,242 268,228 276,216 Z" />
                        {/* Australia */}
                        <path d="M294,268 C316,258 342,268 346,290 C348,308 326,320 304,314 C288,308 282,282 294,268 Z" />
                      </g>

                      {/* Animated Global Hub Connection Arcs across the sphere */}
                      <g clipPath="url(#globe-sphere-clip)" fill="none">
                        <motion.path
                          d="M88,156 Q142,84 192,116 Q210,118 224,124 Q276,136 336,160"
                          stroke="#FFFDF5"
                          strokeWidth="2.2"
                          strokeDasharray="6 6"
                          strokeOpacity="0.85"
                          animate={{ strokeDashoffset: [0, -48] }}
                          transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                        />
                        <motion.path
                          d="M224,124 Q264,184 292,228 L308,252 Q334,214 336,160"
                          stroke="#ECFF33"
                          strokeWidth="2.2"
                          strokeDasharray="6 6"
                          strokeOpacity="0.9"
                          animate={{ strokeDashoffset: [0, -48] }}
                          transition={{ duration: 3.8, repeat: Infinity, ease: 'linear' }}
                        />
                      </g>

                      {/* Soft Drifting Stylized Cloud Puffs */}
                      <g clipPath="url(#globe-sphere-clip)" fill="#FFFFFF" opacity="0.65">
                        <motion.g
                          animate={{ x: [-12, 16, -12] }}
                          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          <rect x="118" y="138" width="38" height="12" rx="6" />
                          <circle cx="132" cy="138" r="7" />
                        </motion.g>
                        <motion.g
                          animate={{ x: [14, -14, 14] }}
                          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          <rect x="234" y="256" width="44" height="12" rx="6" />
                          <circle cx="256" cy="256" r="8" />
                        </motion.g>
                      </g>

                      {/* Spherical specular shine & atmospheric shading */}
                      <circle cx="200" cy="200" r="160" fill="url(#globe-rim-shade)" />
                      <ellipse
                        cx="138"
                        cy="122"
                        rx="52"
                        ry="28"
                        transform="rotate(-32 138 122)"
                        fill="#FFFFFF"
                        opacity="0.26"
                      />

                      {/* Crisp dark neo-brutalist globe outline */}
                      <circle
                        cx="200"
                        cy="200"
                        r="160"
                        fill="none"
                        stroke="#1E1B18"
                        strokeWidth="3.2"
                      />

                      {/* Front half of tilted startup orbital ring + orbiting funky spark */}
                      <g transform="rotate(-18 200 200)">
                        <path
                          d="M378,200 A178,56 0 0,1 22,200"
                          fill="none"
                          stroke="#3A1078"
                          strokeWidth="3"
                          strokeDasharray="7 8"
                          strokeOpacity="0.6"
                        />
                        <motion.circle
                          cx="378"
                          cy="200"
                          r="7"
                          fill="#FF2D95"
                          stroke="#1E1B18"
                          strokeWidth="2"
                          animate={{
                            cx: [378, 290, 200, 110, 22, 110, 200, 290, 378],
                            cy: [200, 248, 256, 248, 200, 152, 144, 152, 200],
                          }}
                          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                        />
                      </g>
                    </svg>

                    {/* Sculpted Interactive Hub Pin Markers positioned accurately on landmasses */}
                    {GLOBAL_HUBS.map((hub) => {
                      const isSelected = hub.id === selectedHub.id;
                      const pos = GLOBE_PIN_COORDS[hub.id] ?? { x: hub.x, y: hub.y };

                      return (
                        <motion.button
                          key={hub.id}
                          type="button"
                          onClick={() => setSelectedHub(hub)}
                          aria-label={`Pilih hub startup ${hub.city}`}
                          style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                          whileHover={{ scale: 1.22, y: -3 }}
                          whileTap={{ scale: 0.94 }}
                          className={`group absolute -translate-x-1/2 -translate-y-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1078] ${
                            isSelected ? 'z-30' : 'z-20'
                          }`}
                        >
                          {/* Subtle active ground ring under selected pin */}
                          {isSelected && (
                            <motion.span
                              aria-hidden="true"
                              initial={{ scale: 0.7, opacity: 0.9 }}
                              animate={{ scale: 1.75, opacity: 0 }}
                              transition={{
                                duration: 1.6,
                                repeat: Infinity,
                                ease: 'easeOut',
                              }}
                              className="pointer-events-none absolute -bottom-1 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#3A1078]"
                            />
                          )}

                          {/* Tactile teardrop map pin */}
                          <span
                            className={`relative flex h-8 w-8 items-center justify-center rounded-full rounded-bl-none -rotate-45 border-2 border-[#1E1B18] transition-transform ${
                              isSelected
                                ? 'scale-115 shadow-[3px_3px_0_#1E1B18]'
                                : 'shadow-[2px_2px_0_#1E1B18]'
                            }`}
                            style={{ backgroundColor: hub.pinColor }}
                          >
                            <span className="rotate-45 text-[9px] font-extrabold tracking-tight text-[#1E1B18]">
                              {hub.city.slice(0, 2).toUpperCase()}
                            </span>
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Quick accessible hub buttons under globe */}
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {GLOBAL_HUBS.map((hub) => {
                      const isSelected = hub.id === selectedHub.id;
                      return (
                        <button
                          key={`chip-${hub.id}`}
                          type="button"
                          onClick={() => setSelectedHub(hub)}
                          className={`rounded-lg border-2 px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                            isSelected
                              ? 'border-[#1E1B18] bg-[#3A1078] text-white shadow-[2px_2px_0_#1E1B18]'
                              : 'border-[#1E1B18]/25 bg-[#FFFDF7]/85 text-[#1E1B18] hover:border-[#1E1B18]'
                          }`}
                        >
                          {hub.city}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
