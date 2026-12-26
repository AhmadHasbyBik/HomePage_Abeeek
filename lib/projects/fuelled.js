// Fuelled. The public site is the only link that may be shown; the figures in
// the screenshots come from a development environment.
const fuelled = t => ({
  title: 'Fuelled',
  company: 'Indev',
  period: t('2025 - Present', '2025 - Sekarang'),
  category: 'B2B marketplace',
  role: t('Frontend Developer (team)', 'Frontend Developer (tim)'),
  url: 'https://www.fuelled.com',
  tagline: t(
    'A B2B marketplace and asset manager for oil and gas equipment.',
    'Marketplace B2B dan pengelola aset untuk peralatan minyak dan gas.'
  ),
  highlights: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Algolia',
    'Supabase'
  ],
  tint: { light: '#ffd9b8', dark: '#51301a' },
  cover: 'cover',
  preview: [
    'cover',
    'seller-dashboard',
    'interactive-map',
    'backoffice-overview'
  ],
  phone: 'mobile-search',
  summary: [
    t(
      'Fuelled is a B2B marketplace for buying, selling, and managing heavy oil and gas equipment. Buyers search listings by category, location, condition, and price. Sellers list surplus equipment and track everything they own, including equipment that is not for sale.',
      'Fuelled adalah marketplace B2B untuk membeli, menjual, dan mengelola alat berat minyak dan gas. Pembeli mencari listing menurut kategori, lokasi, kondisi, dan harga. Penjual memasang peralatan surplus dan melacak semua yang mereka miliki, termasuk peralatan yang tidak dijual.'
    ),
    t(
      'The frontend is a monorepo with two Next.js applications: the main app for buyers and sellers, and a backoffice for the internal team. Both share one UI library and one typed API layer. I work on both applications as a frontend developer in a team.',
      'Frontend-nya berupa monorepo dengan dua aplikasi Next.js: aplikasi utama untuk pembeli dan penjual, dan backoffice untuk tim internal. Keduanya berbagi satu library UI dan satu lapisan API bertipe. Saya mengerjakan kedua aplikasi sebagai frontend developer dalam tim.'
    )
  ],
  features: [
    {
      title: t('Marketplace search', 'Pencarian marketplace'),
      text: t(
        'Category pages, filters, saved listings, and featured listings.',
        'Halaman kategori, filter, listing tersimpan, dan listing unggulan.'
      ),
      image: 'cover'
    },
    {
      title: 'Asset Manager',
      text: t(
        'Equipment, parts, business units, operating areas, foremen, and locations in one place.',
        'Peralatan, suku cadang, unit bisnis, area operasi, foreman, dan lokasi di satu tempat.'
      ),
      image: 'equipment'
    },
    {
      title: t('Interactive map', 'Peta interaktif'),
      text: t(
        'Locations as a table or on a map, with site visit history and scheduling.',
        'Lokasi dalam tabel atau di peta, dengan riwayat dan jadwal kunjungan.'
      ),
      image: 'interactive-map'
    },
    {
      title: t('Asset transfers', 'Transfer aset'),
      text: t(
        'Internal moves, sales, rentals, maintenance, disposal, and disposition.',
        'Pemindahan internal, penjualan, penyewaan, perawatan, pembuangan, dan disposisi.'
      ),
      image: 'asset-transfer'
    },
    {
      title: t('Dashboards and reports', 'Dashboard dan laporan'),
      text: t(
        'Asset reports with selectable fields, filters, saved filters, and export.',
        'Laporan aset dengan pilihan kolom, filter, filter tersimpan, dan ekspor.'
      ),
      image: 'asset-reports'
    },
    {
      title: 'Backoffice',
      text: t(
        'Listings, companies, subscriptions, logistics, and platform statistics, with role-based access.',
        'Listing, perusahaan, langganan, logistik, dan statistik platform, dengan akses berbasis peran.'
      ),
      image: 'backoffice-logistics'
    }
  ],
  extra: t(
    'Chat between buyers and sellers, with notifications.',
    'Chat antara pembeli dan penjual, dengan notifikasi.'
  ),
  contributions: [
    {
      title: t('Search', 'Pencarian'),
      text: t(
        'Category pages, the seller advanced search builder, saved filters, and mobile filters.',
        'Halaman kategori, penyusun pencarian lanjutan untuk penjual, filter tersimpan, dan filter di ponsel.'
      )
    },
    {
      title: 'Asset Manager',
      text: t(
        'The location list, interactive map, visit scheduler, place on hold, and asset transfer flows.',
        'Daftar lokasi, peta interaktif, penjadwal kunjungan, place on hold, dan alur transfer aset.'
      )
    },
    {
      title: t('Dashboards and reports', 'Dashboard dan laporan'),
      text: t(
        'The consignment report, ready-made status reports, and the backoffice Platform Overview.',
        'Laporan konsinyasi, laporan status siap pakai, dan Platform Overview di backoffice.'
      )
    },
    {
      title: t('Accounts and billing', 'Akun dan penagihan'),
      text: t(
        'The sign-up and onboarding flow, the plan usage page, and credit pack management.',
        'Alur pendaftaran dan onboarding, halaman pemakaian paket, dan pengelolaan paket kredit.'
      )
    },
    {
      title: t('Marketing pages', 'Halaman pemasaran'),
      text: t(
        'Asset Manager, Fuelled+, Consignment, Appraisals, and Sell Us, including SEO and structured data.',
        'Asset Manager, Fuelled+, Consignment, Appraisals, dan Sell Us, termasuk SEO dan structured data.'
      )
    }
  ],
  notes: [
    {
      title: t('One shared UI package', 'Satu paket UI bersama'),
      text: t(
        'Shared components live in one package, so a change to a table, filter, or chat screen reaches both applications.',
        'Komponen bersama ada di satu paket, jadi perubahan pada tabel, filter, atau layar chat langsung sampai ke kedua aplikasi.'
      )
    },
    {
      title: t('Search you can share', 'Pencarian yang bisa dibagikan'),
      text: t(
        'Search state stays in sync between Algolia, the filter panels, and the URL, so a filtered page can be shared as a link.',
        'Status pencarian selaras antara Algolia, panel filter, dan URL, jadi halaman yang sudah difilter bisa dibagikan sebagai link.'
      )
    },
    {
      title: t(
        'Several companies, one account',
        'Banyak perusahaan, satu akun'
      ),
      text: t(
        "Sellers can belong to several companies, so each seller request is scoped to the selected company, and menus follow the user's permissions.",
        'Penjual bisa tergabung di beberapa perusahaan, jadi tiap permintaan dibatasi ke perusahaan yang dipilih dan menu mengikuti izin pengguna.'
      )
    }
  ],
  stack: [
    [
      'Frontend',
      [
        'Next.js 16 (App Router)',
        'React 19',
        'TypeScript',
        'Tailwind CSS 4',
        'shadcn/ui',
        'Radix UI'
      ]
    ],
    [
      t('State & forms', 'State & form'),
      ['TanStack Query', 'Zustand', 'React Hook Form', 'Zod']
    ],
    [
      t('Search & maps', 'Pencarian & peta'),
      ['Algolia InstantSearch', 'Google Maps']
    ],
    [
      t('Services', 'Layanan'),
      ['Supabase Auth', 'Stripe', 'Sendbird', 'Novu', 'Intercom']
    ],
    ['Monitoring', ['Sentry', 'RudderStack', 'Flagsmith']],
    ['Tooling', ['Turborepo', 'pnpm', 'Vitest', 'ESLint']]
  ],
  note: t(
    'Screenshots are from a development environment. Names and emails have been anonymized.',
    'Screenshot diambil dari lingkungan development. Nama dan email sudah disamarkan.'
  ),
  gallery: [
    [
      'Marketplace',
      [
        [
          'cover',
          t(
            'Marketplace search with filters and featured listings',
            'Pencarian marketplace dengan filter dan listing unggulan'
          )
        ],
        ['home', t('Home page', 'Halaman depan')],
        [
          'categories',
          t(
            'Browsing equipment by category',
            'Menjelajah peralatan menurut kategori'
          )
        ],
        [
          'asset-manager-page',
          t('Product page for Asset Manager', 'Halaman produk Asset Manager')
        ]
      ]
    ],
    [
      t('Seller dashboard', 'Dashboard penjual'),
      [
        [
          'seller-dashboard',
          t(
            'Performance dashboard for a seller company',
            'Dashboard performa perusahaan penjual'
          )
        ],
        [
          'listings',
          t('Managing marketplace listings', 'Mengelola listing marketplace')
        ]
      ]
    ],
    [
      'Asset Manager',
      [
        [
          'equipment',
          t(
            'Equipment list with status, location, and business unit',
            'Daftar peralatan dengan status, lokasi, dan unit bisnis'
          )
        ],
        [
          'locations',
          t(
            'Wellsites, facilities, yards, and warehouses',
            'Wellsite, fasilitas, yard, dan gudang'
          )
        ],
        [
          'interactive-map',
          t('Locations on the interactive map', 'Lokasi di peta interaktif')
        ],
        [
          'asset-transfer',
          t(
            'Asset transfers by type and status',
            'Transfer aset menurut jenis dan status'
          )
        ],
        [
          'asset-reports',
          t(
            'Asset report with selectable fields and export',
            'Laporan aset dengan pilihan kolom dan ekspor'
          )
        ]
      ]
    ],
    [
      'Backoffice',
      [
        [
          'backoffice-overview',
          t(
            'Platform overview for the internal team',
            'Ringkasan platform untuk tim internal'
          )
        ],
        [
          'backoffice-equipment',
          t('Equipment across all companies', 'Peralatan dari semua perusahaan')
        ],
        ['backoffice-listings', t('Listing management', 'Pengelolaan listing')],
        [
          'backoffice-logistics',
          t(
            'Logistics board from request to completion',
            'Papan logistik dari permintaan sampai selesai'
          )
        ]
      ]
    ],
    [
      t('On mobile', 'Di ponsel'),
      [
        ['mobile-search', t('Marketplace on a phone', 'Marketplace di ponsel')],
        [
          'mobile-dashboard',
          t('Seller dashboard on a phone', 'Dashboard penjual di ponsel')
        ]
      ]
    ]
  ]
})

export default fuelled
