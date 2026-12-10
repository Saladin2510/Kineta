import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Layers, Palette, TrendingUp } from 'lucide-react';
import type { PricingTier } from '../data/startupData';
import type { BillingCycle } from './PricingSection';

export interface PlanSelectionPayload {
  tier: PricingTier;
  billing: BillingCycle;
  teamSize: number;
  estimatedTotal: number;
}

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
  onStartTrial: () => void;
}

interface SignupModalProps {
  open: boolean;
  mode: 'trial' | 'contact' | 'plan';
  selectedPlan: PlanSelectionPayload | null;
  onClose: () => void;
}

const DEMO_PALETTES = [
  { name: 'Sage Funk', bg: '#B3D6B1', accent: '#EA4C2F', chip: '#DDF93B' },
  { name: 'Royal Wave', bg: '#3A1078', accent: '#FF2D95', chip: '#DDF93B' },
  { name: 'Butter Pop', bg: '#F3E4B3', accent: '#3A1078', chip: '#EA4C2F' },
];

export function InteractiveDemoModal({
  open,
  onClose,
  onStartTrial,
}: DemoModalProps) {
  const [activeTab, setActiveTab] = useState<'sprint' | 'theme' | 'metrics'>('sprint');
  const [paletteIdx, setPaletteIdx] = useState(0);
  const [tasks, setTasks] = useState([
    { id: 1, label: 'Hero 3D & marquee rilis v1', done: true },
    { id: 2, label: 'Transisi gelombang fluid antar section', done: true },
    { id: 3, label: 'Aktivasi eksperimen paket Tahunan', done: false },
  ]);

  const activePalette = DEMO_PALETTES[paletteIdx];

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1E1B18]/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="neo-card relative z-10 w-full max-w-2xl overflow-hidden rounded-[26px] bg-[#FDF8EC]"
          >
            <div className="flex items-center justify-between border-b-2 border-[#1E1B18] bg-[#DDF93B] px-6 py-4">
              <div>
                <h3
                  id="demo-modal-title"
                  className="font-display text-xl font-extrabold text-[#1E1B18]"
                >
                  Pratinjau Interaktif Workspace Kineta
                </h3>
                <p className="text-xs font-bold text-[#1E1B18]/75">
                  Coba klik tab, ubah tema warna, dan centang tugas rilis secara langsung.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pratinjau"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1E1B18] bg-white text-[#1E1B18] hover:bg-[#EA4C2F] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {/* Interactive demo tabs */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('sprint')}
                  className={`inline-flex items-center gap-2 rounded-xl border-2 border-[#1E1B18] px-3.5 py-2 text-xs font-bold cursor-pointer ${
                    activeTab === 'sprint'
                      ? 'bg-[#3A1078] text-white'
                      : 'bg-white text-[#1E1B18]'
                  }`}
                >
                  <Layers className="h-4 w-4" />
                  <span>Checklist Rilis</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('theme')}
                  className={`inline-flex items-center gap-2 rounded-xl border-2 border-[#1E1B18] px-3.5 py-2 text-xs font-bold cursor-pointer ${
                    activeTab === 'theme'
                      ? 'bg-[#3A1078] text-white'
                      : 'bg-white text-[#1E1B18]'
                  }`}
                >
                  <Palette className="h-4 w-4" />
                  <span>Token Warna</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('metrics')}
                  className={`inline-flex items-center gap-2 rounded-xl border-2 border-[#1E1B18] px-3.5 py-2 text-xs font-bold cursor-pointer ${
                    activeTab === 'metrics'
                      ? 'bg-[#3A1078] text-white'
                      : 'bg-white text-[#1E1B18]'
                  }`}
                >
                  <TrendingUp className="h-4 w-4" />
                  <span>Hasil Eksperimen</span>
                </button>
              </div>

              <div className="mt-5 min-h-[210px] rounded-2xl border-2 border-[#1E1B18] bg-white p-5">
                {activeTab === 'sprint' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-[#1E1B18]/65">
                      <span>Sprint Peluncuran Pekan Ini</span>
                      <span className="font-mono tabular-nums text-[#3A1078]">
                        {tasks.filter((t) => t.done).length}/{tasks.length} selesai
                      </span>
                    </div>
                    {tasks.map((task) => (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => toggleTask(task.id)}
                        className={`flex w-full items-center justify-between rounded-xl border-2 px-4 py-3 text-left text-sm font-bold transition-colors cursor-pointer ${
                          task.done
                            ? 'border-[#1E1B18] bg-[#EDF7EC] text-[#1E1B18]'
                            : 'border-[#1E1B18]/25 bg-[#FDF8EC] text-[#1E1B18]/80 hover:border-[#1E1B18]'
                        }`}
                      >
                        <span className={task.done ? 'line-through opacity-75' : ''}>
                          {task.label}
                        </span>
                        <span className="text-xs font-extrabold text-[#3A1078]">
                          {task.done ? 'Selesai' : 'Tandai selesai'}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {activeTab === 'theme' && (
                  <div>
                    <div className="flex flex-wrap gap-2">
                      {DEMO_PALETTES.map((pal, i) => (
                        <button
                          key={pal.name}
                          type="button"
                          onClick={() => setPaletteIdx(i)}
                          className={`rounded-lg border-2 border-[#1E1B18] px-3 py-1.5 text-xs font-bold cursor-pointer ${
                            paletteIdx === i ? 'bg-[#DDF93B]' : 'bg-[#FDF8EC]'
                          }`}
                        >
                          {pal.name}
                        </button>
                      ))}
                    </div>
                    <div
                      className="mt-4 rounded-xl border-2 border-[#1E1B18] p-5 transition-colors duration-300"
                      style={{ backgroundColor: activePalette.bg }}
                    >
                      <p
                        className={`font-display text-xl font-extrabold ${
                          activePalette.bg === '#3A1078'
                            ? 'text-white'
                            : 'text-[#1E1B18]'
                        }`}
                      >
                        Pratinjau Kartu Merek {activePalette.name}
                      </p>
                      <div className="mt-3 flex items-center gap-3">
                        <span
                          className="rounded-lg border-2 border-[#1E1B18] px-3 py-1.5 text-xs font-bold text-white"
                          style={{ backgroundColor: activePalette.accent }}
                        >
                          Tombol Utama
                        </span>
                        <span
                          className="rounded-lg border-2 border-[#1E1B18] px-3 py-1.5 text-xs font-bold text-[#1E1B18]"
                          style={{ backgroundColor: activePalette.chip }}
                        >
                          Sorotan Aksen
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'metrics' && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border-2 border-[#1E1B18] bg-[#FDF8EC] p-4">
                      <span className="text-xs font-bold text-[#1E1B18]/65">
                        Konversi Uji Coba
                      </span>
                      <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#EA4C2F]">
                        +142%
                      </p>
                      <p className="mt-1 text-xs text-[#1E1B18]/70">
                        Rata-rata 90 hari pertama
                      </p>
                    </div>
                    <div className="rounded-xl border-2 border-[#1E1B18] bg-[#EDF7EC] p-4">
                      <span className="text-xs font-bold text-[#1E1B18]/65">
                        Kecepatan Rilis
                      </span>
                      <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#3A1078]">
                        3.2x
                      </p>
                      <p className="mt-1 text-xs text-[#1E1B18]/70">
                        Lebih cepat dari sprint manual
                      </p>
                    </div>
                    <div className="rounded-xl border-2 border-[#1E1B18] bg-[#FFF0F7] p-4">
                      <span className="text-xs font-bold text-[#1E1B18]/65">
                        Skor Kepuasan Tim
                      </span>
                      <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#1E1B18]">
                        4.9 / 5
                      </p>
                      <p className="mt-1 text-xs text-[#1E1B18]/70">
                        Dari 140+ startup aktif
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border-2 border-[#1E1B18]/30 px-4 py-2.5 text-xs font-bold text-[#1E1B18] hover:border-[#1E1B18] cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartTrial();
                  }}
                  className="neo-btn rounded-xl bg-[#EA4C2F] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
                >
                  Mulai Workspace Gratis
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function ActionFormModal({
  open,
  mode,
  selectedPlan,
  onClose,
}: SignupModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMsg('');
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!name.trim()) {
      setErrorMsg('Mohon masukkan nama lengkap Anda.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Format alamat email kerja belum valid.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const title =
    mode === 'plan' && selectedPlan
      ? `Aktifkan Paket ${selectedPlan.tier.name}`
      : mode === 'contact'
        ? 'Diskusikan Peluncuran Startup Anda'
        : 'Mulai Uji Coba Gratis 14 Hari';

  const formatIDR = (val: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="action-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-[#1E1B18]/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="neo-card relative z-10 w-full max-w-lg overflow-hidden rounded-[26px] bg-[#FDF8EC]"
          >
            <div className="flex items-center justify-between border-b-2 border-[#1E1B18] bg-[#B3D6B1] px-6 py-4">
              <h3
                id="action-modal-title"
                className="font-display text-xl font-extrabold text-[#1E1B18]"
              >
                {title}
              </h3>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Tutup formulir"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1E1B18] bg-white text-[#1E1B18] hover:bg-[#EA4C2F] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#1E1B18] bg-[#DDF93B] text-[#1E1B18] shadow-[3px_3px_0_#1E1B18]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="mt-4 font-display text-2xl font-extrabold text-[#3A1078]">
                    Permintaan Anda Diterima!
                  </h4>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#1E1B18]/80">
                    Terima kasih, <span className="font-bold">{name}</span>. Tautan
                    akses workspace dan jadwal onboarding telah kami kirim ke{' '}
                    <span className="font-bold">{email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="neo-btn mt-6 rounded-xl bg-[#3A1078] px-6 py-3 text-sm font-bold text-white cursor-pointer"
                  >
                    Kembali Ke Halaman
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {mode === 'plan' && selectedPlan && (
                    <div className="rounded-xl border-2 border-[#1E1B18] bg-[#DDF93B]/60 p-4 text-xs font-bold text-[#1E1B18]">
                      <div className="flex items-center justify-between">
                        <span>
                          Paket {selectedPlan.tier.name} (
                          {selectedPlan.billing === 'annual' ? 'Tahunan' : 'Bulanan'}
                          )
                        </span>
                        <span className="font-mono text-sm tabular-nums text-[#3A1078]">
                          {formatIDR(selectedPlan.estimatedTotal)}/bln
                        </span>
                      </div>
                      <p className="mt-1 font-medium text-[#1E1B18]/75">
                        Estimasi untuk {selectedPlan.teamSize} anggota tim · 14 hari pertama gratis.
                      </p>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="kineta-name"
                      className="block text-xs font-bold text-[#1E1B18]"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="kineta-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Dimas Aditya"
                      className="mt-1.5 w-full rounded-xl border-2 border-[#1E1B18] bg-white px-4 py-2.5 text-sm font-medium text-[#1E1B18] placeholder:text-[#1E1B18]/40 focus:outline-2 focus:outline-[#3A1078]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="kineta-email"
                      className="block text-xs font-bold text-[#1E1B18]"
                    >
                      Email Kerja
                    </label>
                    <input
                      id="kineta-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="dimas@startupanda.id"
                      className="mt-1.5 w-full rounded-xl border-2 border-[#1E1B18] bg-white px-4 py-2.5 text-sm font-medium text-[#1E1B18] placeholder:text-[#1E1B18]/40 focus:outline-2 focus:outline-[#3A1078]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="kineta-company"
                      className="block text-xs font-bold text-[#1E1B18]"
                    >
                      Nama Startup / Produk (Opsional)
                    </label>
                    <input
                      id="kineta-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Contoh: KilatPay"
                      className="mt-1.5 w-full rounded-xl border-2 border-[#1E1B18] bg-white px-4 py-2.5 text-sm font-medium text-[#1E1B18] placeholder:text-[#1E1B18]/40 focus:outline-2 focus:outline-[#3A1078]"
                    />
                  </div>

                  {mode === 'contact' && (
                    <div>
                      <label
                        htmlFor="kineta-notes"
                        className="block text-xs font-bold text-[#1E1B18]"
                      >
                        Apa Yang Ingin Anda Bangun?
                      </label>
                      <textarea
                        id="kineta-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Ceritakan target rilis, jumlah tim, atau kebutuhan desain 3D Anda..."
                        className="mt-1.5 w-full rounded-xl border-2 border-[#1E1B18] bg-white px-4 py-2.5 text-sm font-medium text-[#1E1B18] placeholder:text-[#1E1B18]/40 focus:outline-2 focus:outline-[#3A1078]"
                      />
                    </div>
                  )}

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#EA4C2F] bg-[#FFF1EE] px-3 py-2 text-xs font-bold text-[#B91C1C]"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="rounded-xl border-2 border-[#1E1B18]/25 px-4 py-2.5 text-xs font-bold text-[#1E1B18] hover:border-[#1E1B18] cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="neo-btn rounded-xl bg-[#EA4C2F] px-6 py-2.5 text-sm font-bold text-white cursor-pointer"
                    >
                      {mode === 'contact' ? 'Kirim Pesan' : 'Aktifkan Sekarang'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
