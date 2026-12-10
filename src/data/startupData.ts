export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  metricValue: string;
  metricContext: string;
  detailCopy: string;
  accentColor: string;
  iconType: 'bolt' | 'blocks' | 'rocket' | 'chart';
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  sector: 'SaaS & AI' | 'Fintech' | 'Kreatif & Retail';
  avatar?: string;
  avatarBg: string;
  initials: string;
  quote: string;
  beforeState: string;
  afterOutcome: string;
  headlineMetric: string;
  cardAccent: string;
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  recommended?: boolean;
  cardBg: string;
  headerAccent: string;
  ctaLabel: string;
  seatsIncluded: number;
  extraSeatPrice: number;
  features: string[];
}

export interface GlobalHub {
  id: string;
  city: string;
  country: string;
  x: number;
  y: number;
  teamsCount: string;
  specialty: string;
  timezone: string;
  pinColor: string;
}

export const GENERATED_ASSETS = {
  hero3d: '/src/assets/images/hero_startup_3d_1796881956060.jpg',
  ctaRocket3d: '/src/assets/images/cta_rocket_3d_1796882002757.png',
  featureStudio3d: '/src/assets/images/feature_studio_3d_1796881954324.jpg',
  avatarNadia: '/src/assets/images/founder_avatar_nadia_1796881955398.jpg',
  avatarBima: '/src/assets/images/founder_avatar_bima_1796881954815.jpg',
  avatarClara: '/src/assets/images/founder_avatar_clara_1796881956172.jpg',
} as const;

export const FEATURES_DATA: FeatureItem[] = [
  {
    id: 'prototipe',
    number: '01',
    title: 'Prototipe Kilat 48 Jam',
    description:
      'Ubah sketsa ide menjadi prototipe interaktif siap uji pengguna tanpa menunggu berminggu-minggu di antrean sprint.',
    metricValue: '48 Jam',
    metricContext: 'Rata-rata dari brief ke prototipe klik-able',
    detailCopy:
      'Setiap blok antarmuka sudah terhubung dengan komponen responsif dan token warna otomatis, sehingga tim produk dan founder langsung bisa menguji alur ke calon pelanggan.',
    accentColor: '#DDF93B',
    iconType: 'bolt',
  },
  {
    id: 'modular',
    number: '02',
    title: 'Sistem Desain Modular',
    description:
      'Pustaka komponen visual bergaya unik yang sinkron otomatis antara desainer dan engineer di satu ruang kerja.',
    metricValue: '3.2x',
    metricContext: 'Konsistensi UI lebih cepat saat skala fitur',
    detailCopy:
      'Ubah palet merek, gaya tipografi, dan radius kartu di satu pusat kendali. Semua halaman pemasaran dan aplikasi web ikut terbarui secara presisi.',
    accentColor: '#FF2D95',
    iconType: 'blocks',
  },
  {
    id: 'otomasi',
    number: '03',
    title: 'Otomasi Peluncuran',
    description:
      'Deploy preview instan setiap kali tim mendorong pembaruan, lengkap dengan tautan ulasan visual sekali klik.',
    metricValue: '-68%',
    metricContext: 'Penurunan waktu review bolak-balik lintas divisi',
    detailCopy:
      'Komentar langsung menempel pada elemen layar, terhubung dengan pelacakan tugas otomatis agar tidak ada detail rilis yang terlewat sebelum hari peluncuran.',
    accentColor: '#4ADE80',
    iconType: 'rocket',
  },
  {
    id: 'analitik',
    number: '04',
    title: 'Analitik Pertumbuhan Nyata',
    description:
      'Pantau corong konversi, retensi mingguan, dan performa eksperimen halaman secara langsung tanpa konfigurasi rumit.',
    metricValue: '+142%',
    metricContext: 'Rata-rata kenaikan konversi uji coba dalam 90 hari',
    detailCopy:
      'Bandingkan dua variasi headline atau tata letak halaman secara berdampingan dan pilih pemenang berdasarkan data interaksi pengguna yang terukur.',
    accentColor: '#38BDF8',
    iconType: 'chart',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'nadia',
    name: 'Nadia Larasati',
    role: 'Co-Founder & CEO',
    company: 'SoraPay Nusantara',
    sector: 'Fintech',
    avatar: GENERATED_ASSETS.avatarNadia,
    avatarBg: '#FCE883',
    initials: 'NL',
    quote:
      'Sebelumnya halaman produk kami terasa kaku seperti bank lama dan tingkat pendaftaran stagnan. Setelah merombak alur onboarding dan visual produk bersama Kineta, tim kami akhirnya punya identitas yang langsung diingat pengguna muda.',
    beforeState: 'Konversi registrasi 2,1% dengan siklus rilis desain 3 minggu',
    afterOutcome: 'Konversi melonjak menjadi 6,0% dan rilis eksperimen tiap 4 hari',
    headlineMetric: '+185% konversi halaman rilis dalam 8 minggu',
    cardAccent: '#DDF93B',
  },
  {
    id: 'bima',
    name: 'Bima Pratama',
    role: 'VP of Engineering',
    company: 'KarsaCloud AI',
    sector: 'SaaS & AI',
    avatar: GENERATED_ASSETS.avatarBima,
    avatarBg: '#B3D6B1',
    initials: 'BP',
    quote:
      'Yang paling kami sukai bukan cuma tampilannya yang segar, tapi kerapian sistem komponennya. Engineer kami tidak lagi menebak jarak atau animasi transisi karena semuanya sudah terstruktur rapi dan siap pakai.',
    beforeState: 'Tim frontend menghabiskan 38 jam/bulan memperbaiki inkonsistensi UI',
    afterOutcome: 'Waktu perbaikan menyusut jadi 6 jam/bulan dengan 0 bug layout kritis',
    headlineMetric: 'Hemat 32 jam sprint setiap bulan',
    cardAccent: '#B3D6B1',
  },
  {
    id: 'clara',
    name: 'Clara Wijaya',
    role: 'Head of Product Design',
    company: 'PopLoom Studio',
    sector: 'Kreatif & Retail',
    avatar: GENERATED_ASSETS.avatarClara,
    avatarBg: '#FF8A80',
    initials: 'CW',
    quote:
      'Kami butuh peluncuran kampanye koleksi digital yang hidup dengan ilustrasi 3D dan transisi mulus di ponsel maupun desktop. Kineta membantu kami meluncurkan microsite interaktif hanya dalam lima hari kerja.',
    beforeState: 'Bounce rate ponsel 64% saat kampanye peluncuran produk musiman',
    afterOutcome: 'Durasi kunjungan naik 2,4x dan pre-order terjual habis dalam 18 jam',
    headlineMetric: '2,4x durasi interaksi pengguna di perangkat mobile',
    cardAccent: '#FF2D95',
  },
  {
    id: 'rafi',
    name: 'Rafi Hendrawan',
    role: 'Founder',
    company: 'LokaFleet Logistics',
    sector: 'SaaS & AI',
    avatarBg: '#C4B5FD',
    initials: 'RH',
    quote:
      'Saat roadshow pendanaan Seed, investor memuji bagaimana produk kami terlihat jauh lebih matang daripada ukuran tim kami yang baru 9 orang. Demo interaktif yang kami bangun di Kineta menjadi pembeda terbesar di ruang rapat.',
    beforeState: 'Presentasi deck statis tanpa demo langsung yang bisa dicoba investor',
    afterOutcome: 'Berhasil menutup pendanaan Seed $1,8 juta dalam 6 minggu roadshow',
    headlineMetric: 'Pendanaan Seed $1,8M ditutup 2x lebih cepat',
    cardAccent: '#F3E4B3',
  },
  {
    id: 'siti',
    name: 'Siti Aisyah Rahman',
    role: 'Growth Lead',
    company: 'KopiRaya Commerce',
    sector: 'Kreatif & Retail',
    avatarBg: '#FDBA74',
    initials: 'SA',
    quote:
      'Fitur eksperimen halaman berlangganan dan transisi halus membuat pelanggan paket langganan bulanan kami betah menjelajahi pilihan paket tanpa rasa bosan. Hasilnya langsung terlihat pada pertumbuhan MRR kuartal ini.',
    beforeState: 'Upgrade dari paket dasar ke paket tahunan hanya 11%',
    afterOutcome: 'Upgrade ke paket tahunan mencapai 34% dalam satu kuartal',
    headlineMetric: '+23 poin kenaikan adopsi paket tahunan',
    cardAccent: '#EA4C2F',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    subtitle: 'Pas untuk founder solo & tim awal yang siap meluncurkan MVP pertama.',
    monthlyPrice: 249000,
    annualMonthlyPrice: 189000,
    cardBg: '#FDF8EC',
    headerAccent: '#F3E4B3',
    ctaLabel: 'Pilih Starter',
    seatsIncluded: 3,
    extraSeatPrice: 55000,
    features: [
      'Hingga 3 proyek aktif & domain kustom',
      'Pustaka 40+ komponen UI funky responsif',
      '12 aset ilustrasi 3D siap pakai per bulan',
      'Analitik kunjungan & konversi dasar',
      'Dukungan komunitas & dokumentasi lengkap',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    subtitle: 'Paling diminati startup berkembang yang rutin merilis kampanye & fitur.',
    monthlyPrice: 699000,
    annualMonthlyPrice: 525000,
    recommended: true,
    cardBg: '#FFFFFF',
    headerAccent: '#DDF93B',
    ctaLabel: 'Mulai Uji Coba Growth',
    seatsIncluded: 10,
    extraSeatPrice: 49000,
    features: [
      'Proyek & halaman peluncuran tanpa batas',
      'Sistem desain modular & sinkronisasi token kode',
      'Aset ilustrasi 3D kustom + animasi transisi fluid',
      'Uji A/B halaman harga & analitik corong real-time',
      'Integrasi Slack, Linear, GitHub & webhook instan',
      'Dukungan prioritas respons di bawah 2 jam',
    ],
  },
  {
    id: 'scale',
    name: 'Scale Studio',
    subtitle: 'Untuk tim produk multi-squad yang butuh kontrol penuh & pendampingan khusus.',
    monthlyPrice: 1890000,
    annualMonthlyPrice: 1420000,
    cardBg: '#EDF7EC',
    headerAccent: '#B3D6B1',
    ctaLabel: 'Jadwalkan Demo Scale',
    seatsIncluded: 25,
    extraSeatPrice: 39000,
    features: [
      'Semua fitur Growth untuk seluruh unit produk',
      'Sesi review desain & motion bulanan bersama tim studio',
      'SSO SAML, kontrol peran granular & audit keamanan',
      'SLA ketersediaan 99,95% dengan server regional cepat',
      'Ekspor paket kode React & Tailwind bersih tanpa kunci',
      'Account manager khusus untuk tim Anda',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Apakah saya bisa mencoba dulu sebelum membayar paket berlangganan?',
    a: 'Tentu. Semua paket Starter dan Growth dilengkapi masa uji coba gratis selama 14 hari penuh tanpa memerlukan kartu kredit di awal.',
  },
  {
    q: 'Apakah bisa berpindah paket atau menambah kursi tim sewaktu-waktu?',
    a: 'Bisa kapan saja dari dasbor workspace. Penyesuaian biaya dihitung secara prorata otomatis sesuai sisa hari pada siklus penagihan aktif.',
  },
  {
    q: 'Apakah aset 3D dan komponen animasi tetap ringan di perangkat mobile?',
    a: 'Ya. Seluruh aset dioptimalkan secara otomatis dan animasi hanya memanfaatkan properti transform dan opacity sehingga tetap mulus 60fps di ponsel kelas menengah.',
  },
  {
    q: 'Metode pembayaran apa saja yang didukung di Indonesia dan global?',
    a: 'Kami mendukung Virtual Account bank lokal, QRIS, kartu debit/kredit Visa & Mastercard, serta penerbitan faktur resmi (invoice) untuk paket tahunan dan Scale Studio.',
  },
];

export const GLOBAL_HUBS: GlobalHub[] = [
  {
    id: 'jakarta',
    city: 'Jakarta',
    country: 'Indonesia',
    x: 78,
    y: 66,
    teamsCount: '64 tim aktif',
    specialty: 'Markas Utama · Product & 3D Craft',
    timezone: 'WIB (UTC+7)',
    pinColor: '#EA4C2F',
  },
  {
    id: 'singapore',
    city: 'Singapura',
    country: 'Singapura',
    x: 73,
    y: 59,
    teamsCount: '28 tim aktif',
    specialty: 'Fintech & Ekspansi Asia Tenggara',
    timezone: 'SGT (UTC+8)',
    pinColor: '#DDF93B',
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    country: 'Jepang',
    x: 84,
    y: 41,
    teamsCount: '19 tim aktif',
    specialty: 'Motion & Interaksi Kreatif',
    timezone: 'JST (UTC+9)',
    pinColor: '#FF2D95',
  },
  {
    id: 'berlin',
    city: 'Berlin',
    country: 'Jerman',
    x: 52,
    y: 33,
    teamsCount: '16 tim aktif',
    specialty: 'SaaS & Sistem Desain Modular',
    timezone: 'CET (UTC+1)',
    pinColor: '#A78BFA',
  },
  {
    id: 'london',
    city: 'London',
    country: 'Inggris',
    x: 45,
    y: 31,
    teamsCount: '14 tim aktif',
    specialty: 'Strategi Merek & Growth',
    timezone: 'GMT (UTC+0)',
    pinColor: '#38BDF8',
  },
  {
    id: 'sf',
    city: 'San Francisco',
    country: 'Amerika Serikat',
    x: 19,
    y: 41,
    teamsCount: '22 tim aktif',
    specialty: 'Peluncuran AI & Venture Network',
    timezone: 'PST (UTC-8)',
    pinColor: '#FACC15',
  },
];
