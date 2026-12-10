import { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenStartModal: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'keunggulan', label: 'Keunggulan' },
  { id: 'testimoni', label: 'Testimoni' },
  { id: 'harga', label: 'Harga' },
];

export default function Navbar({
  onOpenStartModal,
  activeSection,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDF8EC]/92 backdrop-blur-md border-b border-[#1E1B18]/10">
      {/* Fluid top reading progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="h-[3px] w-full origin-left bg-gradient-to-r from-[#EA4C2F] via-[#FF2D95] to-[#3A1078]"
      />

      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('beranda');
          }}
          className="inline-flex items-center font-display text-2xl font-extrabold tracking-tight text-[#1E1B18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA4C2F]"
        >
          <span>KINET</span>
          <span className="relative inline-flex items-center justify-center ml-[1px]">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="-mt-[2px]"
            >
              <polygon
                points="12,3 22,21 2,21"
                fill="#EA4C2F"
                stroke="#1E1B18"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            <span className="sr-only">A</span>
          </span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#1E1B18]/75"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA4C2F] ${
                  isActive
                    ? 'text-[#EA4C2F]'
                    : 'hover:text-[#1E1B18]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#EA4C2F]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenStartModal}
            className="neo-btn hidden sm:inline-flex items-center justify-center rounded-lg bg-[#EA4C2F] px-5 py-2 text-xs font-bold tracking-wide text-[#FFFDF7] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18]"
          >
            Mulai Gratis
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border-2 border-[#1E1B18] bg-[#FFFDF7] text-[#1E1B18] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t-2 border-[#1E1B18] bg-[#FDF8EC] px-4 py-4 shadow-lg"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`rounded-lg px-3 py-2.5 text-base font-bold transition-colors ${
                    activeSection === link.id
                      ? 'bg-[#DDF93B] text-[#1E1B18]'
                      : 'text-[#1E1B18] hover:bg-[#1E1B18]/5'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenStartModal();
                }}
                className="neo-btn mt-2 w-full rounded-lg bg-[#EA4C2F] px-5 py-3 text-sm font-bold text-[#FFFDF7] cursor-pointer"
              >
                Mulai Gratis 14 Hari
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
