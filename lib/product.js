// Content for /product: the website packages I sell (Basic, Pro, Enterprise)
// and the nine demo designs. The pictures are WebP copies of the ad material
// in public/images/product/, listed with their sizes in lib/product-images.json.
import images from './product-images.json'
import { links } from './site'

export const img = key => images[key] ?? null

// ---------------------------------------------------------------- WhatsApp
export const waLink = message => {
  const text = encodeURIComponent(message)
  return links.whatsapp
    ? `https://wa.me/${links.whatsapp}?text=${text}`
    : `https://wa.me/?text=${text}`
}

export const WA_GENERAL =
  'Halo Abeeek, saya tertarik membuat website untuk bisnis saya. Boleh konsultasi dulu?'

// ---------------------------------------------------------------- packages
export const tiers = [
  {
    id: 'basic',
    name: 'Basic',
    price: 699000,
    tagline: 'Landing page 1 halaman yang cantik & super cepat',
    description:
      'Landing page yang sudah terasa mahal: tipografi editorial, animasi halus, dan formulir yang benar-benar terkirim ke email.',
    fit: 'UMKM, jasa lokal & usaha yang baru go-online',
    features: [
      '1 halaman, 8 section',
      'Desain premium, sempurna di HP',
      'Formulir kontak ke email + WhatsApp',
      'Tombol WhatsApp melayang',
      'Animasi reveal halus & hover premium',
      'SEO: metadata + Open Graph',
      'Skor Lighthouse ≥ 90',
      'Bisa di hosting cPanel apa pun',
      'README + panduan upload',
      '1x revisi'
    ],
    image: 'all/paket-basic'
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 999000,
    popular: true,
    tagline: 'Landing page premium + panel admin, ubah isi tanpa coding',
    description:
      'Klien bisa mengubah sendiri teks, foto, layanan, galeri, testimoni, dan FAQ tanpa coding. Tampil profesional sekaligus mandiri.',
    fit: 'usaha yang sudah berjalan & ingin mandiri',
    features: [
      'Semua fitur Basic',
      '1 halaman, 11 section',
      'Panel admin dengan warna & logo brand',
      'Kelola layanan, galeri, testimoni & FAQ',
      'Pesan masuk tersimpan + notifikasi email',
      'Galeri dengan filter & lightbox',
      'Scroll reveal, counter & parallax',
      'SEO + JSON-LD, sitemap, robots',
      'Google Analytics 4',
      'Panduan admin',
      '2x revisi'
    ],
    image: 'all/paket-pro'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 1499000,
    tagline: 'Situs perusahaan multi-halaman + CRM bawaan',
    description:
      'Website perusahaan kelas agensi: dua bahasa, animasi sinematik, blog, karier, studi kasus, dan panel admin yang terasa seperti produk SaaS.',
    fit: 'perusahaan, firma & B2B',
    features: [
      'Multi-halaman (9+) + blog, karier & studi kasus',
      'Dwibahasa Indonesia + Inggris',
      'Animasi sinematik & smooth scroll',
      'Admin custom: dashboard grafik & 2FA',
      'CRM lead dengan papan Kanban',
      'Multi-user, role & log aktivitas',
      'Formulir multi-langkah + pipeline lead',
      'SEO per halaman dari admin + hreflang',
      'GA4 + Meta Pixel + cookie consent',
      'Lighthouse ≥ 90 mobile, ≥ 95 desktop',
      'Panduan admin + naskah video tutorial',
      '4x revisi'
    ],
    image: 'all/paket-enterprise'
  }
]

export const formatRupiah = n => `Rp${n.toLocaleString('id-ID')}`

// Side-by-side comparison (from the package brief)
export const comparison = [
  {
    label: 'Harga',
    values: ['Rp699.000', 'Rp999.000', 'Rp1.499.000'],
    strong: true
  },
  {
    label: 'Hosting & domain',
    values: [
      'Belum termasuk, dibahas via chat',
      'Belum termasuk, dibahas via chat',
      'Belum termasuk, dibahas via chat'
    ]
  },
  {
    label: 'Halaman',
    values: [
      '1 halaman, 8 section',
      '1 halaman, 11 section',
      'Multi-halaman (9+) + blog, karier, studi kasus'
    ]
  },
  {
    label: 'Teknologi',
    values: [
      'Next.js static export + Tailwind + Framer Motion',
      'Laravel + Inertia + React + Tailwind + Framer Motion',
      'Sama + GSAP ScrollTrigger + Lenis smooth scroll'
    ]
  },
  {
    label: 'Formulir kontak',
    values: [
      'Terkirim ke email + lanjut WhatsApp',
      'Disimpan di database + notifikasi email',
      'Multi-langkah, pipeline lead, notifikasi email'
    ]
  },
  {
    label: 'Panel admin',
    values: [
      null,
      'Warna & logo brand: kelola isi halaman, galeri, testimoni, FAQ, pesan masuk',
      'Tema custom penuh: dashboard grafik, Kanban lead, multi-user & role, dua bahasa, media library, log aktivitas, 2FA'
    ]
  },
  {
    label: 'Animasi',
    values: [
      'Reveal halus, hover premium',
      'Scroll reveal berlapis, counter, parallax ringan, lightbox',
      'Sinematik: text reveal, page transition, pinned scroll, horizontal gallery, magnetic button, custom cursor'
    ]
  },
  {
    label: 'Bahasa',
    values: ['Indonesia', 'Indonesia', 'Indonesia + Inggris']
  },
  {
    label: 'SEO',
    values: [
      'Metadata + Open Graph',
      '+ JSON-LD, sitemap, robots',
      '+ SEO per halaman/artikel dari admin, hreflang'
    ]
  },
  {
    label: 'Analitik',
    values: [
      null,
      'Google Analytics 4',
      'GA4 + Meta Pixel + event konversi + cookie consent'
    ]
  },
  {
    label: 'Target Lighthouse',
    values: ['≥ 90', '≥ 90', '≥ 90 mobile, ≥ 95 desktop']
  },
  {
    label: 'Hosting minimal',
    values: [
      'cPanel apa pun',
      'cPanel PHP 8.2+, MySQL, akses Terminal/SSH',
      'Sama, disarankan RAM lebih besar'
    ]
  },
  {
    label: 'Serah-terima',
    values: [
      'README + panduan upload',
      '+ panduan admin',
      '+ panduan admin, naskah video tutorial'
    ]
  },
  { label: 'Revisi', values: ['1x', '2x', '4x'], strong: true }
]

// ---------------------------------------------------------------- designs
// From the ad material's themes.json. Business names, numbers and
// photos inside the demos are fictional sample content.
const rawThemes = [
  {
    id: 'laundry',
    tier: 'Basic',
    brand: 'Rumah Bilas',
    niche: 'Laundry',
    headline: 'Website laundry yang bikin pelanggan *langsung pesan.*',
    sub: 'Landing page antar-jemput yang bersih, cepat, dan meyakinkan, lengkap dengan tombol WhatsApp di setiap layar.',
    features: ['Tombol WhatsApp melayang', 'Formulir kontak ke email'],
    colors: { dark: '#0a211e', accent: '#f0b65e' }
  },
  {
    id: 'kopi',
    tier: 'Basic',
    brand: 'Kopi Lereng',
    niche: 'Kedai Kopi',
    headline: 'Website kedai kopi sehangat *seduhan pertama.*',
    sub: 'Ceritakan asal biji, pajang menu andalan, dan arahkan pelanggan ke kedai Anda dalam satu halaman yang memikat.',
    features: ['Menu & kartu biji kopi', 'Ulasan bisa di-swipe'],
    colors: { dark: '#170f0a', accent: '#e07f60' }
  },
  {
    id: 'bakery',
    tier: 'Basic',
    brand: 'Ragi Pagi',
    niche: 'Toko Roti',
    headline: 'Website toko roti yang bikin lapar *sebelum datang.*',
    sub: 'Etalase produk, jadwal oven, dan pesanan khusus tampil hangat dan ceria, di laptop maupun HP.',
    features: ['Etalase produk andalan', 'Jadwal oven harian'],
    colors: { dark: '#0c1640', accent: '#f4c542' }
  },
  {
    id: 'arsitek',
    tier: 'Pro',
    brand: 'Lawang Studio',
    niche: 'Studio Arsitek & Interior',
    headline:
      'Website studio arsitek yang menjual desain *sebelum rapat pertama.*',
    sub: 'Portofolio yang elegan, proses kerja yang jelas, dan panel admin untuk mengganti semua isi tanpa menyentuh kode.',
    features: ['Portofolio proyek', 'Panel admin lengkap'],
    colors: { dark: '#141a16', accent: '#dcc18e' }
  },
  {
    id: 'properti',
    tier: 'Pro',
    brand: 'Taman Rasamala',
    niche: 'Perumahan & Properti',
    headline:
      'Website perumahan yang mengubah pengunjung *jadi calon pembeli.*',
    sub: 'Tipe rumah, fasilitas, dan kalkulator simulasi KPR dalam satu halaman, dikelola sendiri lewat panel admin.',
    features: ['Kalkulator simulasi KPR', 'Kotak masuk calon pembeli'],
    colors: { dark: '#0a1510', accent: '#f5c76a' }
  },
  {
    id: 'klinik',
    tier: 'Pro',
    brand: 'Seruni Skin Clinic',
    niche: 'Klinik Kecantikan',
    headline:
      'Website klinik kecantikan dengan reservasi *langsung ke WhatsApp.*',
    sub: 'Pasien memilih perawatan, tanggal, dan jam, lalu reservasi terkirim ke WhatsApp. Semua isi bisa diubah dari panel admin.',
    features: ['Reservasi via WhatsApp', 'Testimoni & FAQ'],
    colors: { dark: '#180c13', accent: '#edbcc4' }
  },
  {
    id: 'pajak',
    tier: 'Enterprise',
    brand: 'Saka',
    niche: 'Konsultan Pajak',
    headline: 'Website konsultan pajak yang terlihat *sekelas firma besar.*',
    sub: 'Situs perusahaan multi-halaman dwibahasa dengan CRM prospek, blog, karier, dan panel admin berperan.',
    features: ['CRM prospek + Kanban', 'Dwibahasa ID/EN'],
    colors: { dark: '#060f0b', accent: '#c6f05e' }
  },
  {
    id: 'kontraktor',
    tier: 'Enterprise',
    brand: 'Rangka',
    niche: 'Kontraktor & Konstruksi',
    headline: 'Website kontraktor yang meyakinkan *proyek bernilai miliaran.*',
    sub: 'Dasbor proyek di hero, studi kasus dengan angka, CRM prospek, dan panel admin yang bisa dipakai seluruh tim.',
    features: ['Studi kasus & wawasan', 'Karier & lamaran kerja'],
    colors: { dark: '#0a0c10', accent: '#ff7f3a' }
  },
  {
    id: 'logistik',
    tier: 'Enterprise',
    brand: 'Arus',
    niche: 'Logistik & Ekspedisi',
    headline:
      'Website perusahaan logistik yang bergerak *secepat armada Anda.*',
    sub: 'Situs korporat darat, laut, udara & gudang dengan CRM prospek, blog, karier, dan panel admin berperan.',
    features: ['Blog, studi kasus & karier', 'Peran & izin tim admin'],
    colors: { dark: '#0b0d17', accent: '#ffca1f' }
  }
]

const SLIDES = [
  ['carousel-1', 'Iklan'],
  ['carousel-2', 'Tampilan laptop'],
  ['carousel-3', 'Tampilan HP'],
  ['carousel-4', 'Fitur unggulan'],
  ['carousel-5', 'Siap untuk bisnis Anda'],
  ['desktop-1', 'Hero di laptop'],
  ['desktop-2', 'Section di laptop'],
  ['desktop-3', 'Section di laptop'],
  ['mobile-1', 'Hero di HP'],
  ['mobile-2', 'Section di HP'],
  ['mobile-3', 'Section di HP'],
  ['multi', 'Kolase halaman situs'],
  ['admin-login', 'Login panel admin'],
  ['admin-1', 'Dasbor panel admin'],
  ['admin-2', 'Papan Kanban prospek']
]

// Colour along the top edge of each mobile screenshot, so the phone's status
// bar blends into the page shown under it (dark: light status-bar icons)
const STATUS_BAR = {
  laundry: { bg: '#f7eddb', dark: false },
  kopi: { bg: '#f6e8df', dark: false },
  bakery: { bg: '#fcf1d5', dark: false },
  arsitek: { bg: '#f1ede8', dark: false },
  properti: { bg: '#f8f7f3', dark: false },
  klinik: { bg: '#f2e5e6', dark: false },
  pajak: { bg: '#0b271b', dark: true },
  kontraktor: { bg: '#161f37', dark: true },
  logistik: { bg: '#191c39', dark: true }
}

export const themes = rawThemes.map(t => ({
  ...t,
  statusBar: STATUS_BAR[t.id],
  cover: img(`${t.id}/cover`),
  page: img(`${t.id}/page`),
  mobile: img(`${t.id}/mobile-1`),
  slides: SLIDES.map(([key, caption]) => {
    const image = img(`${t.id}/${key}`)
    return image && { ...image, caption: `${t.niche} · ${caption}` }
  }).filter(Boolean)
}))

// ---------------------------------------------------------------- sections
export const stats = [
  { value: 9, label: 'desain siap pakai' },
  { value: 3, label: 'paket sesuai kebutuhan' },
  { value: 90, prefix: '≥', label: 'skor Lighthouse' },
  {
    value: 699,
    prefix: 'Rp',
    suffix: 'rb',
    label: 'harga mulai, di luar hosting'
  }
]

export const steps = [
  {
    title: 'Konsultasi & pilih paket',
    text: 'Ceritakan bisnis Anda lewat WhatsApp. Kita tentukan paket dan desain yang paling cocok.'
  },
  {
    title: 'Kirim brief, logo & foto',
    text: 'Nama usaha, layanan, harga, keunggulan, dan kontak. Yang belum ada akan dibuatkan konten contoh yang bisa diganti.'
  },
  {
    title: 'Desain & pembangunan',
    text: 'Arah desain disusun dulu, lalu website dibangun section demi section dan dicek di HP maupun laptop.'
  },
  {
    title: 'Revisi',
    text: 'Masukan Anda dikerjakan tanpa merusak bagian lain: 1x untuk Basic, 2x Pro, 4x Enterprise.'
  },
  {
    title: 'Online & serah-terima',
    text: 'Website dipasang di hosting pilihan Anda (diatur lewat chat), lengkap dengan README dan panduan admin.'
  }
]

export const promises = [
  {
    key: 'design',
    title: 'Desain kelas studio',
    text: 'Tipografi editorial, komposisi asimetris, dan animasi halus. Bukan template pasaran yang mirip ribuan situs lain.'
  },
  {
    key: 'speed',
    title: 'Cepat & ditemukan Google',
    text: 'Target skor Lighthouse ≥ 90, gambar WebP otomatis, metadata SEO dan Open Graph siap pakai.'
  },
  {
    key: 'mobile',
    title: 'Sempurna di HP',
    text: 'Dibangun mobile-first, dicek dari layar 360px sampai monitor lebar. Tombol WhatsApp selalu dalam jangkauan.'
  },
  {
    key: 'hosting',
    title: 'Hosting cPanel biasa',
    text: 'Tidak perlu server mahal. Basic jalan di cPanel apa pun; Pro & Enterprise cukup PHP 8.2+ dan MySQL.'
  }
]

export const faqs = [
  {
    q: 'Apakah harga sudah termasuk hosting dan domain?',
    a: 'Belum. Harga paket hanya untuk pembuatan website. Hosting dan domain dibayar terpisah, dan pilihan serta biayanya kita bahas lewat chat WhatsApp supaya sesuai kebutuhan Anda. Kalau mau, saya bisa bantu siapkan sampai Anda tinggal terima beres.'
  },
  {
    q: 'Hosting seperti apa yang dibutuhkan?',
    a: 'Paket Basic berupa file statis, jadi bisa di cPanel apa pun. Pro dan Enterprise membutuhkan PHP 8.2+, MySQL, akses Terminal/SSH, dan Cron Job. Untuk Enterprise disarankan paket hosting dengan RAM lebih besar.'
  },
  {
    q: 'Bisakah desainnya disesuaikan dengan brand saya?',
    a: 'Tentu. Sembilan desain di galeri adalah titik awal. Nama, logo, foto, warna, dan seluruh isi disesuaikan dengan bisnis Anda.'
  },
  {
    q: 'Apa saja yang perlu saya siapkan?',
    a: 'Nama usaha, layanan atau produk beserta harga, keunggulan, testimoni, kontak, serta logo dan foto. Data yang belum ada akan dibuatkan konten contoh yang rapi dan mudah diganti.'
  },
  {
    q: 'Bisakah saya mengubah isi website sendiri?',
    a: 'Paket Pro dan Enterprise dilengkapi panel admin, jadi teks, foto, layanan, galeri, testimoni, dan FAQ bisa diubah tanpa coding. Di paket Basic, perubahan isi dikerjakan lewat revisi.'
  },
  {
    q: 'Berapa kali revisi yang saya dapat?',
    a: 'Basic 1x, Pro 2x, dan Enterprise 4x revisi. Revisi tambahan bisa didiskusikan.'
  },
  {
    q: 'Apakah usaha di contoh desain itu klien asli?',
    a: 'Bukan. Nama usaha, angka, testimoni, dan foto di dalam demo adalah konten contoh fiktif untuk memperlihatkan tampilan desain.'
  }
]
