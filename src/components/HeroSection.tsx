import { useState, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Play } from 'lucide-react';
import { GENERATED_ASSETS } from '../data/startupData';

interface HeroSectionProps {
  onOpenStartModal: () => void;
  onOpenDemoModal: () => void;
}

const MARQUEE_TOP = [
  'BANGUN PRODUK BERANI',
  'RILIS 3X LEBIH CEPAT',
  'ILUSTRASI 3D MODULAR',
  'KOLABORASI TIM TANPA DRAMA',
];

const MARQUEE_BOTTOM = [
  'SHIP BOLD PRODUCTS',
  'ZERO BORING TEMPLATES',
  'FLUID INTERACTIVE MOTION',
  'LAUNCH IN DAYS NOT MONTHS',
];

export default function HeroSection({
  onOpenStartModal,
  onOpenDemoModal,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  // Subtle interactive 3D tilt driven by pointer position inside hero frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const floatLeftX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const floatLeftY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const floatRightX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const floatRightY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="beranda"
      className="bg-[#FDF8EC] px-4 pt-4 pb-10 sm:px-6 lg:flex lg:h-[calc(100dvh-67px)] lg:min-h-[620px] lg:flex-col lg:px-8 lg:py-4"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="hero-mint-grid relative mx-auto w-full max-w-[1280px] overflow-hidden rounded-[28px] border-2 border-[#1E1B18] shadow-[6px_6px_0_#1E1B18] lg:flex lg:h-full lg:flex-col lg:justify-between"
      >
        {/* Top editorial copy & focal controls */}
        <div className="relative z-20 mx-auto flex max-w-4xl flex-col items-center px-5 pt-9 text-center sm:px-8 sm:pt-12 lg:shrink-0 lg:pt-7 xl:pt-9">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="funky-extrude font-display text-[clamp(2.25rem,4.7vw,4.25rem)] font-extrabold leading-[1.03] tracking-tight"
          >
            KINETA STARTUP STUDIO
          </motion.h1>

          {/* Unboxed clean metadata strip matching reference 1 rhythm */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs font-bold tracking-[0.08em] text-[#1E1B18] sm:text-sm"
          >
            <span>Jakarta &amp; Global</span>
            <span aria-hidden="true" className="text-[#1E1B18]/45">·</span>
            <span className="font-mono tabular-nums">140+ Tim Startup</span>
            <span aria-hidden="true" className="text-[#1E1B18]/45">·</span>
            <span>Rilis 3x Lebih Cepat</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-[#1E1B18]/80 sm:text-base"
          >
            Bangun halaman peluncuran, sistem desain modular, dan pengalaman
            produk digital yang penuh warna, penuh karakter, dan siap tumbuh
            cepat.
          </motion.p>

          {/* Primary CTA + Secondary Interactive Demo Trigger */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 flex flex-wrap items-center justify-center gap-4 lg:mt-5"
          >
            <button
              type="button"
              onClick={onOpenStartModal}
              className="neo-btn rounded-lg bg-[#EA4C2F] px-6 py-2.5 text-sm font-bold text-[#FFFDF7] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18]"
            >
              Coba Gratis 14 Hari
            </button>

            <button
              type="button"
              onClick={onOpenDemoModal}
              className="group inline-flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm font-bold text-[#1E1B18] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18]"
            >
              <span className="neo-btn inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#EA4C2F] text-[#FFFDF7] group-hover:bg-[#FF5B3D]">
                <Play className="h-4 w-4 fill-current ml-0.5" />
              </span>
              <span className="underline decoration-2 underline-offset-4 decoration-[#1E1B18]/30 group-hover:decoration-[#1E1B18]">
                Lihat Demo Interaktif
              </span>
            </button>
          </motion.div>
        </div>

        {/* Lower stage: Crossed diagonal funky marquee ribbons + 3D startup illustration scaling to fill 100vh */}
        <div className="relative mt-5 flex min-h-[290px] items-end justify-center pt-8 sm:min-h-[380px] lg:mt-3 lg:min-h-0 lg:flex-1 lg:pt-4">
          {/* Ribbon 1: Tilted cream marquee strip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[-8%] top-[22%] z-10 -rotate-[2.4deg] border-y-2 border-[#1E1B18] bg-[#FFFDF5] py-2 overflow-hidden"
          >
            <div className="animate-marquee-right flex w-max items-center gap-6 font-display text-lg font-extrabold tracking-tight text-[#1E1B18] sm:text-xl lg:text-2xl">
              {[...MARQUEE_TOP, ...MARQUEE_TOP, ...MARQUEE_TOP, ...MARQUEE_TOP].map(
                (item, idx) => (
                  <span key={`top-${idx}`} className="inline-flex items-center gap-6">
                    <span>{item}</span>
                    <span className="text-[#EA4C2F]">✦</span>
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Ribbon 2: Tilted electric lime marquee strip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[-8%] top-[33%] z-10 rotate-[2.2deg] border-y-2 border-[#1E1B18] bg-[#DDF93B] py-2 shadow-[0_3px_0_rgba(30,27,24,0.2)] overflow-hidden"
          >
            <div className="animate-marquee-left flex w-max items-center gap-6 font-display text-lg font-extrabold tracking-tight text-[#1E1B18] sm:text-xl lg:text-2xl">
              {[
                ...MARQUEE_BOTTOM,
                ...MARQUEE_BOTTOM,
                ...MARQUEE_BOTTOM,
                ...MARQUEE_BOTTOM,
              ].map((item, idx) => (
                <span key={`bot-${idx}`} className="inline-flex items-center gap-6">
                  <span>{item}</span>
                  <span className="text-[#3A1078]">✳</span>
                </span>
              ))}
            </div>
          </div>

          {/* Playful floating 4-point sparkles inspired by reference 1 */}
          <motion.svg
            style={{ x: floatLeftX, y: floatLeftY }}
            viewBox="0 0 48 48"
            aria-hidden="true"
            className="pointer-events-none absolute left-[6%] bottom-[14%] z-30 h-9 w-9 sm:h-11 sm:w-11"
          >
            <path
              d="M24 3 L28.5 19.5 L45 24 L28.5 28.5 L24 45 L19.5 28.5 L3 24 L19.5 19.5 Z"
              fill="#DDF93B"
              stroke="#1E1B18"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </motion.svg>

          <motion.svg
            style={{ x: floatLeftY, y: floatLeftX }}
            viewBox="0 0 48 48"
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute left-[12%] top-[52%] z-30 h-8 w-8"
          >
            <path
              d="M24 4 L27 21 L44 24 L27 27 L24 44 L21 27 L4 24 L21 21 Z"
              fill="#FFFDF5"
              stroke="#1E1B18"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </motion.svg>

          <motion.svg
            style={{ x: floatRightX, y: floatRightY }}
            viewBox="0 0 48 48"
            aria-hidden="true"
            className="pointer-events-none absolute right-[6%] bottom-[18%] z-30 h-10 w-10 sm:h-12 sm:w-12"
          >
            <path
              d="M24 3 L29 19 L45 24 L29 29 L24 45 L19 29 L3 24 L19 19 Z"
              fill="#A78BFA"
              stroke="#1E1B18"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </motion.svg>

          {/* 3D Startup Creators Centerpiece with subtle 3D hover parallax */}
          <motion.div
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 mx-auto flex w-full max-w-[760px] items-end justify-center px-4 pb-0 lg:h-full lg:max-w-[880px]"
          >
            {!imgError ? (
              <div className="relative w-full overflow-hidden rounded-t-[24px] border-x-2 border-t-2 border-[#1E1B18] bg-[#B3D6B1] shadow-[0_-6px_30px_rgba(30,27,24,0.12)] lg:h-full lg:max-h-[480px] lg:w-auto lg:max-w-full lg:aspect-[16/9]">
                <img
                  src={GENERATED_ASSETS.hero3d}
                  alt="Ilustrasi 3D tiga kreator startup Kineta membangun produk digital penuh warna"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="block h-full w-full aspect-[16/9] object-cover object-center"
                />
              </div>
            ) : (
              <div className="flex aspect-[16/9] w-full flex-col items-center justify-center rounded-t-[24px] border-x-2 border-t-2 border-[#1E1B18] bg-[#9FC99D] p-8 text-center">
                <p className="font-display text-2xl font-extrabold text-[#1E1B18]">
                  Kineta 3D Startup Studio
                </p>
                <p className="mt-2 text-sm text-[#1E1B18]/75">
                  Ruang kolaborasi kreatif untuk produk digital generasi baru.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
