// LABahasa AI Suite. Internal company product: no demo, repository or server
// links, and the numbers in the screenshots are not results to quote.
const labahasa = t => ({
  title: 'LABahasa AI Suite',
  company: 'Lintasarta',
  period: t('2026 - Present', '2026 - Sekarang'),
  category: t('Conversational AI platform', 'Platform AI percakapan'),
  role: t('Full-stack Developer (team)', 'Full-stack Developer (tim)'),
  tagline: t(
    'A platform to build, call, and monitor AI voice and chat agents.',
    'Platform untuk membuat, menelepon, dan memantau agen AI suara dan chat.'
  ),
  highlights: ['React', 'Next.js', 'LiveKit', 'Express', 'PostgreSQL', 'MQTT'],
  tint: { light: '#c3eef3', dark: '#17404a' },
  cover: 'cover',
  preview: [
    'cover',
    'agent-builder',
    'voice-report',
    'conversation-transcript'
  ],
  phone: 'mobile-livekit',
  summary: [
    t(
      'LABahasa AI Suite is a multi-tenant platform for building conversational AI agents that speak Bahasa Indonesia. Teams set up an agent from the dashboard, choose its language model and voice, then talk to it in the browser, embed it on a website, or connect it to a phone line.',
      'LABahasa AI Suite adalah platform multi-tenant untuk membuat agen AI percakapan yang berbahasa Indonesia. Tim mengatur agen dari dashboard, memilih model bahasa dan suaranya, lalu berbicara dengannya di browser, memasangnya di website, atau menghubungkannya ke jalur telepon.'
    ),
    t(
      'The platform is made of four applications: a React dashboard, an Express API, a LiveKit voice playground, and an embeddable LiveKit voice widget. I work on it as a full-stack developer in a team, across all four applications.',
      'Platform ini terdiri dari empat aplikasi: dashboard React, API Express, playground suara LiveKit, dan widget suara LiveKit yang bisa disematkan. Saya mengerjakannya sebagai full-stack developer dalam tim, di keempat aplikasi tersebut.'
    )
  ],
  features: [
    {
      title: t('Agent builder', 'Pembuat agen'),
      text: t(
        'System prompt, language model, voice, knowledge base, tools, and widget appearance in one editor.',
        'System prompt, model bahasa, suara, basis pengetahuan, tool, dan tampilan widget dalam satu editor.'
      ),
      image: 'agent-builder'
    },
    {
      title: t('Real-time voice calls', 'Panggilan suara real-time'),
      text: t(
        'Calls in the browser over LiveKit, with a live transcript, agent status, and typed messages during the call.',
        'Panggilan di browser lewat LiveKit, dengan transkrip langsung, status agen, dan pesan ketik selama panggilan.'
      ),
      image: 'livekit-call-thinking'
    },
    {
      title: t('Embeddable widget', 'Widget yang bisa disematkan'),
      text: t(
        'A voice and chat widget that a website adds with a script tag.',
        'Widget suara dan chat yang dipasang di website dengan satu tag script.'
      ),
      image: 'voice-widget-call'
    },
    {
      title: t('Telephony over SIP', 'Telepon lewat SIP'),
      text: t(
        'Inbound calls routed to a separate room per caller, plus immediate or scheduled outbound calls with retries.',
        'Panggilan masuk diarahkan ke ruang terpisah untuk tiap penelepon, ditambah panggilan keluar langsung atau terjadwal dengan percobaan ulang.'
      ),
      image: 'agent-telephony'
    },
    {
      title: t('Conversation history', 'Riwayat percakapan'),
      text: t(
        'Recordings, searchable transcripts, and AI summaries.',
        'Rekaman, transkrip yang bisa dicari, dan ringkasan AI.'
      ),
      image: 'conversation-transcript'
    },
    {
      title: t('OpenAI-compatible API', 'API kompatibel OpenAI'),
      text: t(
        'API keys, model access, token quotas, and usage reports.',
        'API key, akses model, kuota token, dan laporan pemakaian.'
      ),
      image: 'api-reference'
    },
    {
      title: t('Admin console', 'Konsol admin'),
      text: t(
        'Customers, organizations, packages, models, and platform usage.',
        'Pelanggan, organisasi, paket, model, dan pemakaian platform.'
      ),
      image: 'admin-overview'
    }
  ],
  flow: {
    title: t('How a voice call works', 'Cara kerja panggilan suara'),
    ordered: true,
    steps: [
      {
        title: t('Start', 'Mulai'),
        text: t(
          'The user picks an agent and starts a call from the playground or the widget.',
          'Pengguna memilih agen dan memulai panggilan dari playground atau widget.'
        )
      },
      {
        title: t('Check in', 'Pemeriksaan'),
        text: t(
          'The Next.js server checks that the caller may use that agent, registers a new room with a random name, and issues a short-lived LiveKit token.',
          'Server Next.js memeriksa apakah penelepon boleh memakai agen itu, mendaftarkan ruang baru dengan nama acak, dan menerbitkan token LiveKit berumur pendek.'
        )
      },
      {
        title: t('Join the room', 'Masuk ruang'),
        text: t(
          'The browser joins the room over WebRTC and publishes the microphone audio.',
          'Browser masuk ke ruang lewat WebRTC dan mengirim audio mikrofon.'
        )
      },
      {
        title: t('The agent joins', 'Agen bergabung'),
        text: t(
          'The voice agent joins the same room, loads its configuration from the API, and handles speech recognition, the language model, and speech synthesis.',
          'Agen suara masuk ke ruang yang sama, memuat konfigurasinya dari API, lalu menangani pengenalan suara, model bahasa, dan sintesis suara.'
        )
      },
      {
        title: t('Talk', 'Berbicara'),
        text: t(
          'The interface shows whether the agent is listening, thinking, or speaking, and displays the transcript as people talk.',
          'Antarmuka menunjukkan apakah agen sedang mendengar, berpikir, atau berbicara, dan menampilkan transkrip selama percakapan.'
        )
      }
    ]
  },
  contributions: [
    {
      title: t(
        'LiveKit playground and widget',
        'Playground dan widget LiveKit'
      ),
      text: t(
        'Redesigned interface, live captions, typed chat during calls, and support for small phones.',
        'Desain ulang antarmuka, teks langsung, chat ketik selama panggilan, dan dukungan ponsel kecil.'
      )
    },
    {
      title: t('Telephony', 'Telepon'),
      text: t(
        'Inbound trunks, dispatch rules, and handling several callers at once.',
        'Trunk masuk, aturan dispatch, dan penanganan beberapa penelepon sekaligus.'
      )
    },
    {
      title: 'Dashboard',
      text: t(
        'Usage and voice reports, conversation history, agent editor, and responsive layout.',
        'Laporan pemakaian dan suara, riwayat percakapan, editor agen, dan tata letak responsif.'
      )
    },
    {
      title: 'Backend',
      text: t(
        'Model and usage sync with LiteLLM, document upload for RAG, access control between tenants, rate limiting, and automated tests.',
        'Sinkronisasi model dan pemakaian dengan LiteLLM, unggah dokumen untuk RAG, kontrol akses antar-tenant, rate limiting, dan pengujian otomatis.'
      )
    }
  ],
  stack: [
    [
      'Frontend',
      ['React 18', 'Vite', 'Redux Toolkit', 'Tailwind CSS', 'Recharts']
    ],
    [
      t('Voice apps', 'Aplikasi suara'),
      ['Next.js 15', 'TypeScript', 'LiveKit (WebRTC & SIP)', 'MQTT']
    ],
    ['Backend', ['Node.js', 'Express', 'Sequelize', 'PostgreSQL']],
    ['AI', ['LiteLLM', 'Weaviate (RAG)', 'ElevenLabs', 'Dify']],
    [
      t('Infrastructure', 'Infrastruktur'),
      ['Docker', 'Nginx', 'Jenkins', 'MinIO', 'Elasticsearch']
    ]
  ],
  note: t(
    'Screenshots are from a development environment.',
    'Screenshot diambil dari lingkungan development.'
  ),
  gallery: [
    [
      t('Voice agents', 'Agen suara'),
      [
        [
          'cover',
          t(
            'A live voice call in the LiveKit playground, with speech transcribed as it is spoken',
            'Panggilan suara di playground LiveKit, ucapan ditranskrip saat itu juga'
          )
        ],
        [
          'livekit-ready',
          t(
            'The voice playground, ready to call an agent',
            'Playground suara, siap menelepon agen'
          )
        ],
        [
          'livekit-call-thinking',
          t(
            'The agent thinking about its answer during a call',
            'Agen memikirkan jawabannya saat panggilan'
          )
        ],
        [
          'voice-widget-idle',
          t(
            'The embeddable voice widget before a call',
            'Widget suara sebelum panggilan'
          )
        ],
        [
          'voice-widget-call',
          t(
            'The widget during a live call',
            'Widget saat panggilan berlangsung'
          )
        ]
      ]
    ],
    [
      t('Agent builder', 'Pembuat agen'),
      [
        [
          'agent-builder',
          t('Agent editor: name and type', 'Editor agen: nama dan jenis')
        ],
        [
          'agent-llm',
          t(
            'Language model connection and settings',
            'Koneksi dan pengaturan model bahasa'
          )
        ],
        [
          'agent-telephony',
          t('SIP trunks and dispatch rules', 'Trunk SIP dan aturan dispatch')
        ],
        [
          'agent-widget-embed',
          t(
            'Embed code for the website widget',
            'Kode sematan untuk widget website'
          )
        ]
      ]
    ],
    [
      t('Calls', 'Panggilan'),
      [
        [
          'outbound-calls',
          t(
            'Creating immediate or scheduled outbound calls',
            'Membuat panggilan keluar langsung atau terjadwal'
          )
        ],
        ['voice-history', t('Voice call history', 'Riwayat panggilan suara')],
        [
          'conversation-transcript',
          t(
            'Call detail with a searchable transcript',
            'Detail panggilan dengan transkrip yang bisa dicari'
          )
        ]
      ]
    ],
    [
      t('Dashboard & API', 'Dashboard & API'),
      [
        ['login', t('Sign-in page', 'Halaman masuk')],
        [
          'dashboard-usage',
          t('Token usage, plan, and quota', 'Pemakaian token, paket, dan kuota')
        ],
        [
          'voice-report',
          t(
            'Voice report with daily activity and busiest hours',
            'Laporan suara dengan aktivitas harian dan jam tersibuk'
          )
        ],
        [
          'llm-playground',
          t(
            'Testing a language model with a system prompt',
            'Mencoba model bahasa dengan system prompt'
          )
        ],
        [
          'api-keys-models',
          t('API key and available models', 'API key dan model yang tersedia')
        ],
        [
          'api-reference',
          t(
            'Reference for the OpenAI-compatible API',
            'Referensi API yang kompatibel dengan OpenAI'
          )
        ]
      ]
    ],
    [
      t('Admin console', 'Konsol admin'),
      [
        [
          'admin-overview',
          t(
            'Platform overview for administrators',
            'Ringkasan platform untuk administrator'
          )
        ],
        [
          'admin-token-usage',
          t('Token usage by model', 'Pemakaian token per model')
        ]
      ]
    ],
    [
      t('On mobile', 'Di ponsel'),
      [
        ['mobile-dashboard', t('Dashboard on a phone', 'Dashboard di ponsel')],
        [
          'mobile-livekit',
          t('Voice playground on a phone', 'Playground suara di ponsel')
        ]
      ]
    ]
  ]
})

export default labahasa
