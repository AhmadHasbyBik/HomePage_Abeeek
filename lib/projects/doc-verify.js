// Doc Verify Archiver. Internal app: no links, and the figures in the
// screenshots are made up.
const docVerify = t => ({
  title: 'Doc Verify Archiver',
  company: 'Lintasarta',
  period: '2026',
  category: t(
    'AI automation · Internal tool',
    'Otomasi AI · Aplikasi internal'
  ),
  role: t('Full-stack Developer (team)', 'Full-stack Developer (tim)'),
  tagline: t(
    'An internal app for verifying and archiving B2B lease documents. OCR and an LLM read each document, and a dashboard tracks the results.',
    'Aplikasi internal untuk memverifikasi dan mengarsipkan dokumen kontrak sewa B2B. Dokumen dibaca otomatis dengan OCR dan LLM, lalu dipantau lewat dashboard.'
  ),
  highlights: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'n8n', 'Docker'],
  tint: { light: '#bfdcf5', dark: '#16334f' },
  cover: 'insight',
  preview: ['insight', 'form-submission', 'token-ai', 'laporan'],
  phone: 'mobile-insight',
  summary: [
    t(
      'Doc Verify Archiver handles the handover of lease documents such as purchase orders, contracts, and handover reports for buildings, data centers, and telecom equipment. Users upload documents, the system extracts their contents, and users check the result before it is saved. How complete the data is decides the status of each document: Received when complete, Revision when something is missing.',
      'Doc Verify Archiver mengelola serah terima dokumen sewa seperti PO, kontrak, dan berita acara untuk gedung, data center, dan perangkat telekomunikasi. Pengguna mengunggah dokumen, sistem mengekstrak isinya, lalu pengguna memeriksa hasilnya sebelum disimpan. Kelengkapan data menentukan status setiap dokumen: Received jika lengkap, Revision jika masih ada yang kurang.'
    ),
    t(
      'Contract data was spread over many documents in different formats, including scanned PDFs and emails. Every value had to be read, matched, and recorded consistently, and processing one submission can take several minutes.',
      'Data kontrak tersebar di banyak dokumen dengan format berbeda, termasuk PDF hasil scan dan email. Setiap data perlu dibaca, dicocokkan, dan dicatat secara konsisten, dan pemrosesan satu kiriman dapat berlangsung beberapa menit.'
    )
  ],
  features: [
    {
      title: t('AI document extraction', 'Ekstraksi dokumen dengan AI'),
      text: t(
        'Reads PDFs, scans, and images, with a human check before anything is saved.',
        'Membaca PDF, hasil scan, dan gambar, dengan pemeriksaan manusia sebelum data disimpan.'
      ),
      image: 'form-submission'
    },
    {
      title: t('Submission queue', 'Antrean submission'),
      text: t(
        'Status for each stage, automatic retries, and resending without filling in the form again.',
        'Status per tahap, percobaan ulang otomatis, dan kirim ulang tanpa mengisi form dari awal.'
      ),
      image: 'antrean-submission'
    },
    {
      title: t('Dashboard and insight', 'Dashboard dan insight'),
      text: t(
        'Submission trends, status mix, contracts about to end, value per vendor, and activation patterns.',
        'Tren submission, komposisi status, kontrak yang akan berakhir, nilai per vendor, dan pola aktivasi.'
      ),
      image: 'insight'
    },
    {
      title: t('AI token monitoring', 'Pemantauan token AI'),
      text: t(
        'Token usage by period, call category, and model.',
        'Pemakaian token per periode, kategori panggilan, dan model.'
      ),
      image: 'token-ai'
    },
    {
      title: t('Reports', 'Laporan'),
      text: t(
        'Search, filters, column selection, and Excel export.',
        'Pencarian, filter, pilihan kolom, dan ekspor Excel.'
      ),
      image: 'laporan'
    },
    {
      title: t('Role-based access', 'Akses berbasis peran'),
      text: t(
        'Member, Admin, and Superadmin, with personal statistics for Members.',
        'Member, Admin, dan Superadmin, dengan statistik pribadi untuk Member.'
      ),
      image: 'statistik-saya'
    },
    {
      title: t('Security', 'Keamanan'),
      text: t(
        'OTP verification at sign-in, encrypted personal data, and an audit log.',
        'Verifikasi OTP saat login, enkripsi data pribadi pengguna, dan log audit.'
      ),
      image: 'log-audit'
    }
  ],
  flow: {
    title: t("A document's journey", 'Perjalanan sebuah dokumen'),
    ordered: true,
    steps: [
      {
        title: t('Upload', 'Unggah'),
        text: t(
          'The user fills in a four-step form and uploads the documents.',
          'Pengguna mengisi form empat langkah dan mengunggah dokumen.'
        )
      },
      {
        title: t('Queue', 'Antre'),
        text: t(
          'The backend puts the submission in a queue and replies right away, so the page can be closed.',
          'Backend menyimpan kiriman ke antrean dan langsung membalas, sehingga halaman boleh ditutup.'
        )
      },
      {
        title: t('Extract', 'Ekstrak'),
        text: t(
          'An n8n workflow runs OCR and LLM extraction, then saves the files to OneDrive.',
          'Workflow n8n menjalankan OCR dan ekstraksi LLM, lalu menyimpan berkas ke OneDrive.'
        )
      },
      {
        title: t('Review', 'Periksa'),
        text: t(
          'The user checks and corrects the extracted data.',
          'Pengguna memeriksa dan mengoreksi hasil ekstraksi.'
        )
      },
      {
        title: t('Archive', 'Arsip'),
        text: t(
          'The data is stored in PostgreSQL and synced to Excel.',
          'Data tersimpan di PostgreSQL dan disinkronkan ke Excel.'
        )
      }
    ]
  },
  contributions: [
    {
      title: t('Backend and data', 'Backend dan data'),
      text: t(
        'Built the backend with Node.js, Express, and PostgreSQL, from the API and database schema to the document status rules.',
        'Membangun backend dengan Node.js, Express, dan PostgreSQL, mulai dari API, skema database, hingga aturan status dokumen.'
      )
    },
    {
      title: t('Submission queue', 'Antrean submission'),
      text: t(
        'Designed the queue that processes documents in the background, with retries and protection against duplicate data.',
        'Merancang antrean submission yang memproses dokumen di latar belakang, lengkap dengan percobaan ulang dan pencegahan data ganda.'
      )
    },
    {
      title: t('AI workflow', 'Workflow AI'),
      text: t(
        'Integrated the n8n workflow for OCR and LLM extraction, and the data sync to Excel.',
        'Mengintegrasikan workflow n8n untuk OCR dan ekstraksi LLM, serta sinkronisasi data ke Excel.'
      )
    },
    {
      title: t('React interface', 'Antarmuka React'),
      text: t(
        'Developed the submission form, data editing, insight dashboard, and AI token monitoring.',
        'Mengembangkan form submission, edit data, dashboard insight, dan pemantauan token AI.'
      )
    },
    {
      title: t('Security', 'Keamanan'),
      text: t(
        "Strengthened the app's security, including the OTP sign-in flow, role-based permissions, and the audit log.",
        'Memperkuat keamanan aplikasi, termasuk alur login OTP, hak akses per peran, dan log audit.'
      )
    }
  ],
  notes: [
    {
      title: t(
        'Long jobs without making people wait',
        'Proses lama tanpa membuat pengguna menunggu'
      ),
      text: t(
        'Submissions are processed in the background through a queue in PostgreSQL. An advisory lock keeps the limit on parallel jobs, even when the backend runs as several instances.',
        'Kiriman diproses di latar belakang melalui antrean di PostgreSQL. Advisory lock menjaga batas jumlah proses bersamaan, juga saat backend berjalan di beberapa instance.'
      )
    },
    {
      title: t(
        'A success reply does not mean the data was saved',
        'Balasan sukses belum tentu berarti data tersimpan'
      ),
      text: t(
        'On the path that writes straight to Excel, simultaneous writes can overwrite each other. The backend checks that the row is really there and sends it again if it is not.',
        'Pada jalur yang menulis langsung ke Excel, penulisan bersamaan bisa saling menimpa. Backend memeriksa apakah baris benar-benar tercatat dan mengirim ulang jika tidak ada.'
      )
    },
    {
      title: t('Duplicate submissions', 'Kiriman ganda'),
      text: t(
        'Request IDs and a check for identical submissions stop double clicks or network trouble from creating duplicate data.',
        'ID permintaan dan pengecekan kiriman identik mencegah klik ganda atau gangguan jaringan menghasilkan data dobel.'
      )
    },
    {
      title: t('One rule for the status', 'Aturan status yang konsisten'),
      text: t(
        'A PostgreSQL trigger works out the status, so the result is the same whichever way the data comes in.',
        'Status dihitung oleh trigger PostgreSQL, sehingga hasilnya sama dari jalur mana pun data masuk.'
      )
    }
  ],
  stack: [
    [
      'Frontend',
      [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS 4',
        'shadcn/ui',
        'Base UI',
        'Zustand',
        'React Hook Form',
        'Zod',
        'TanStack Table'
      ]
    ],
    ['Backend', ['Node.js', 'Express', 'Sequelize', 'JWT', 'Swagger/OpenAPI']],
    [t('Data & storage', 'Data & penyimpanan'), ['PostgreSQL', 'MinIO']],
    [
      t('Automation & AI', 'Otomasi & AI'),
      ['n8n', 'OCR', 'LLM', 'Power Automate (OneDrive, Excel, email)']
    ],
    [
      t('Infrastructure', 'Infrastruktur'),
      ['Docker', 'Docker Swarm', 'Nginx', 'Jenkins']
    ],
    [t('Testing', 'Pengujian'), ['Playwright', 'k6']]
  ],
  note: t('Screenshots use made-up data.', 'Screenshot memakai data fiktif.'),
  gallery: [
    [
      'Dashboard',
      [
        [
          'insight',
          t(
            'Insight tab with submission trends and status mix',
            'Tab Insight berisi tren submission dan komposisi status'
          )
        ],
        [
          'token-ai',
          t(
            'AI token tab with usage trends',
            'Tab Token AI berisi tren pemakaian token'
          )
        ],
        [
          'ringkasan',
          t(
            'Summary of document counts and statuses',
            'Halaman ringkasan jumlah dan status dokumen'
          )
        ],
        [
          'statistik-saya',
          t(
            "One Member's submission statistics",
            'Statistik submission milik satu Member'
          )
        ]
      ]
    ],
    [
      t('Documents', 'Dokumen'),
      [
        [
          'form-submission',
          t(
            'Four-step form for uploading documents',
            'Form empat langkah untuk mengunggah dokumen'
          )
        ],
        [
          'antrean-submission',
          t(
            'Queue with the progress of each submission',
            'Daftar antrean dengan status proses setiap kiriman'
          )
        ],
        [
          'laporan',
          t(
            'Report table with filters and document status',
            'Tabel laporan dengan filter dan status dokumen'
          )
        ]
      ]
    ],
    [
      t('Management', 'Manajemen'),
      [
        [
          'manajemen-pengguna',
          t(
            'Users with their roles and status',
            'Tabel pengguna beserta peran dan statusnya'
          )
        ],
        [
          'log-audit',
          t('Audit log of user activity', 'Tabel log audit aktivitas pengguna')
        ],
        ['login', t('Sign-in page', 'Halaman login aplikasi')]
      ]
    ],
    [
      t('On mobile', 'Di ponsel'),
      [
        [
          'mobile-ringkasan',
          t('Summary page on a phone', 'Halaman ringkasan di layar ponsel')
        ],
        [
          'mobile-insight',
          t('Insight tab on a phone', 'Tab Insight di layar ponsel')
        ]
      ]
    ]
  ]
})

export default docVerify
