// Team project where Abeeek's part was the backend: `contributions` must stay
// backend-only, and the frontend is shown as part of the project's stack.
const cctv = t => ({
  title: 'Surveillance CCTV AI Platform',
  company: 'Lintasarta',
  period: t('Sep 2025 - Dec 2026', 'Sep 2025 - Des 2026'),
  category: t('Computer vision · Realtime', 'Computer vision · Realtime'),
  role: t('Backend Developer (team)', 'Backend Developer (tim)'),
  tagline: t(
    'One console to manage CCTV cameras, assemble AI detection pipelines, and monitor the results in real time.',
    'Satu konsol untuk mengatur kamera CCTV, merangkai pipeline deteksi AI, dan memantau hasilnya secara realtime.'
  ),
  highlights: ['Node.js', 'Express', 'MySQL', 'MQTT', 'WebSocket', 'MinIO'],
  tint: { light: '#cfd8fb', dark: '#232d5c' },
  cover: 'workflow-builder',
  preview: [
    'workflow-builder',
    'map-dashboard',
    'overview',
    'activity-heatmap'
  ],
  summary: [
    t(
      'A web platform for running AI analytics on CCTV cameras. Admins assemble pipelines from nodes (camera, object detection, geofence, face recognition, rule) without writing code, then push them to an AI worker. Operators follow the results on a map, a stream grid, an activity heatmap, and alerts with photo evidence.',
      'Platform web untuk mengelola analitik AI dari kamera CCTV. Admin menyusun pipeline dari node (kamera, deteksi objek, geofence, face recognition, rule) tanpa menulis kode, lalu mengirimnya ke worker AI. Operator memantau hasilnya lewat peta, grid stream, heatmap aktivitas, dan alert yang disertai foto bukti.'
    ),
    t(
      'Every detection need (illegal parking, PPE, restricted areas, licence plates) has its own mix of camera, model, zone and rules. The platform brings them into one configuration flow and keeps the dashboard in sync with AI workers running on separate machines.',
      'Tiap kebutuhan deteksi (parkir liar, APD, area terlarang, plat nomor) punya kombinasi kamera, model, zona, dan aturan sendiri. Platform ini menyatukannya dalam satu alur konfigurasi, sekaligus menjaga status worker AI yang berjalan di mesin berbeda tetap sinkron dengan dashboard.'
    )
  ],
  features: [
    {
      title: t('Workflow builder', 'Workflow builder'),
      text: t(
        'Node-based, with parallel detection, geofences and rules.',
        'Berbasis node, dengan deteksi paralel, geofence, dan rule.'
      ),
      image: 'workflow-builder'
    },
    {
      title: t('Workflow templates', 'Template workflow'),
      text: t(
        'Reusable, with locked, preset or ask-on-use fields.',
        'Dapat dipakai ulang, dengan field terkunci, preset, atau wajib diisi.'
      ),
      image: 'workflow-templates'
    },
    {
      title: t('Camera map', 'Peta kamera'),
      text: t(
        'Clustered cameras with alert summaries.',
        'Kamera dikelompokkan, lengkap dengan ringkasan alert.'
      ),
      image: 'map-dashboard'
    },
    {
      title: t('Stream grid', 'Grid stream'),
      text: t(
        'From 1×1 to 4×4, with an alert rail.',
        'Dari 1×1 hingga 4×4, dengan panel alert.'
      ),
      image: 'grid-stream'
    },
    {
      title: t('Use case analysis', 'Analisis use case'),
      text: t(
        'Trends, evidence snapshots and ANPR history.',
        'Tren, snapshot bukti, dan riwayat ANPR.'
      ),
      image: 'usecase-analysis'
    },
    {
      title: t('Activity heatmap', 'Heatmap aktivitas'),
      text: t(
        'By minute, hour, day or month.',
        'Per menit, jam, hari, atau bulan.'
      ),
      image: 'activity-heatmap'
    },
    {
      title: t('Worker monitoring', 'Pemantauan worker'),
      text: t(
        'CPU, RAM and GPU VRAM for each AI worker.',
        'CPU, RAM, dan VRAM GPU setiap worker AI.'
      ),
      image: 'system-health'
    }
  ],
  extra: t(
    'Role-based access: operator, admin, super admin.',
    'Akses berbasis role: operator, admin, super admin.'
  ),
  flow: {
    title: t('How the parts talk', 'Cara tiap bagian berkomunikasi'),
    ordered: false,
    steps: [
      {
        title: 'MQTT',
        between: [t('AI worker', 'Worker AI'), 'Backend'],
        both: true,
        text: t(
          'The AI workers and the backend exchange commands, status, and detection results over MQTT.',
          'Worker AI dan backend bertukar perintah, status, dan hasil deteksi lewat MQTT.'
        )
      },
      {
        title: t('Storage', 'Penyimpanan'),
        between: ['Backend', 'MySQL + MinIO'],
        text: t(
          'The backend stores data in MySQL and evidence photos in MinIO.',
          'Backend menyimpan data ke MySQL dan foto bukti ke MinIO.'
        )
      },
      {
        title: 'WebSocket',
        between: ['Backend', 'Dashboard'],
        text: t(
          'The backend pushes updates to the React dashboard over WebSocket.',
          'Backend meneruskan pembaruan ke dashboard React lewat WebSocket.'
        )
      }
    ]
  },
  contributions: [
    {
      title: t('Workflow backend', 'Backend workflow'),
      text: t(
        'Translated node pipelines into AI worker payloads and handled start, stop, restart and delete.',
        'Menerjemahkan rangkaian node menjadi payload untuk worker AI, serta mengatur start, stop, restart, dan delete.'
      )
    },
    {
      title: 'MQTT',
      text: t(
        'Moved backend-to-AI-worker communication to MQTT, including status sync and handling for offline services.',
        'Memindahkan komunikasi backend dengan worker AI ke MQTT, termasuk sinkronisasi status dan penanganan saat service offline.'
      )
    },
    {
      title: t('Face recognition', 'Face recognition'),
      text: t(
        'Built the backend for face registration and face-recognition attendance data.',
        'Membangun backend registrasi wajah dan data attendance berbasis face recognition.'
      )
    },
    {
      title: t('Evidence storage', 'Penyimpanan bukti'),
      text: t(
        'Integrated MinIO for evidence photos and snapshots using presigned URLs.',
        'Mengintegrasikan MinIO untuk foto bukti dan snapshot dengan presigned URL.'
      )
    },
    {
      title: t('API security', 'Keamanan API'),
      text: t(
        'Authentication, role restrictions, OTP, rate limiting and signed media access.',
        'Autentikasi, pembatasan role, OTP, rate limiting, dan akses media bertanda tangan.'
      )
    },
    {
      title: t('Load testing', 'Load test'),
      text: t(
        'Prepared the k6 load-test scenario for the stream grid.',
        'Menyiapkan skenario load test k6 untuk grid stream.'
      )
    }
  ],
  stack: [
    [
      'Backend',
      [
        'Node.js',
        'Express',
        'Sequelize',
        'MySQL',
        'JWT',
        'WebSocket (ws)',
        'MQTT',
        'OpenAPI / Swagger'
      ]
    ],
    [
      'Frontend',
      [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS 4',
        'shadcn/ui',
        'TanStack Query',
        'Zustand',
        'React Hook Form + Zod',
        'Recharts',
        'visx',
        'Leaflet'
      ]
    ],
    [
      t('Storage & media', 'Penyimpanan & media'),
      ['MinIO', 'RTSP', 'WebRTC (WHEP)']
    ],
    [
      t('DevOps & testing', 'DevOps & pengujian'),
      ['Docker', 'Docker Swarm', 'Jenkins', 'Nginx', 'Playwright', 'k6']
    ]
  ],
  note: t(
    'Screenshots are from a development server. Some parts are blurred on purpose for privacy.',
    'Screenshot diambil dari server development. Sebagian sengaja diburamkan demi privasi.'
  ),
  gallery: [
    [
      'Workflow',
      [
        [
          'workflow-builder',
          t(
            'Workflow builder: two detection nodes run in parallel, merge, then pass through a geofence and rule',
            'Workflow builder: dua node deteksi berjalan paralel, digabung, lalu disaring geofence dan rule'
          )
        ],
        [
          'workflow-templates',
          t('Workflow template library', 'Pustaka template workflow')
        ],
        [
          'workflow-builder-dark',
          t(
            'Workflow builder in dark mode',
            'Workflow builder dalam mode gelap'
          )
        ]
      ]
    ],
    [
      'Monitoring',
      [
        [
          'map-dashboard',
          t(
            'Camera map and the use cases with the most alerts',
            'Peta sebaran kamera dan use case dengan alert terbanyak'
          )
        ],
        [
          'grid-stream',
          t('Stream grid with the alert rail', 'Grid stream dengan panel alert')
        ],
        [
          'alerts',
          t(
            'Alert list with filters and read status',
            'Daftar alert dengan filter dan status baca'
          )
        ],
        [
          'system-health',
          t(
            'Resource usage for each AI worker',
            'Pemakaian resource setiap worker AI'
          )
        ]
      ]
    ],
    [
      t('Analytics', 'Analitik'),
      [
        [
          'overview',
          t(
            'Overview of workflows, cameras and recent activity',
            'Ringkasan workflow, kamera, dan aktivitas terbaru'
          )
        ],
        [
          'activity-heatmap',
          t(
            'Activity heatmap by use case over 12 weeks',
            'Heatmap aktivitas per use case selama 12 minggu'
          )
        ],
        [
          'usecase-analysis',
          t(
            'Illegal-parking analysis: evidence snapshots and trigger volume',
            'Analisis parkir sembarangan: snapshot bukti dan volume trigger'
          )
        ],
        [
          'usecases',
          t(
            'Use case list and 30-day detection activity',
            'Daftar use case dan aktivitas deteksi 30 hari'
          )
        ],
        [
          'overview-dark',
          t('Overview in dark mode', 'Ringkasan dalam mode gelap')
        ]
      ]
    ]
  ]
})

export default cctv
