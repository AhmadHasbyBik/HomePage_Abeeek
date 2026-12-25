// Source: Ahmad Hasby Bik's LinkedIn / CV (2026)
import {
  SiAlgolia,
  SiAstro,
  SiElasticsearch,
  SiElectron,
  SiExpress,
  SiGo,
  SiGooglecloud,
  SiJavascript,
  SiJsonwebtokens,
  SiLaravel,
  SiLivekit,
  SiMongodb,
  SiMongoose,
  SiMqtt,
  SiMysql,
  SiNextdotjs,
  SiNovu,
  SiOpencv,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSequelize,
  SiSocketdotio,
  SiStrapi,
  SiSupabase,
  SiTailwindcss,
  SiUbuntu,
  SiXendit
} from 'react-icons/si'
import { TbApi, TbBrain, TbCreditCard, TbFlag } from 'react-icons/tb'
import { IoCall, IoPhonePortrait } from 'react-icons/io5'
import {
  GiBattleGear,
  GiCastle,
  GiCrenelCrown,
  GiDiamonds,
  GiQuillInk,
  GiStarSwirl,
  GiTreasureMap
} from 'react-icons/gi'
import { pick } from './i18n'
import { links } from './site'

// All profile content, in English or Indonesian
export const getProfile = lang => {
  const t = pick(lang)

  const profile = {
    name: 'Ahmad Hasby Bik',
    nickname: 'Abeeek',
    role: 'Software Engineer',
    tagline: 'Fullstack · Next.js · Express · Golang',
    location: 'Gresik, Indonesia',
    careerStart: 2023,
    github: links.github,
    linkedin: links.linkedin,
    about: t(
      "I'm a passionate and creative software engineer who loves building smart and innovative solutions. I enjoy solving complex problems and thinking outside the box to create real impact through technology. I have hands-on experience with a wide range of tools and technologies, including Laravel, Express, ReactJS, NextJS, Golang, Python, MySQL, Mongoose, Elasticsearch, and integrating LiveKit and LiteLLM into APIs. I'm always eager to learn, improve, and bring fresh ideas to the team. With a strong track record of delivering high-quality projects, I'm ready to contribute and help teams reach new levels of success.",
      'Saya software engineer yang antusias dan kreatif, dan senang membangun solusi yang cerdas dan inovatif. Saya menikmati memecahkan masalah rumit dan berpikir di luar kebiasaan untuk menciptakan dampak nyata lewat teknologi. Saya berpengalaman langsung dengan beragam tool dan teknologi, termasuk Laravel, Express, ReactJS, NextJS, Golang, Python, MySQL, Mongoose, Elasticsearch, serta integrasi LiveKit dan LiteLLM ke dalam API. Saya selalu ingin belajar, berkembang, dan membawa ide segar ke dalam tim. Dengan rekam jejak menyelesaikan proyek berkualitas tinggi, saya siap berkontribusi dan membantu tim meraih keberhasilan baru.'
    )
  }

  const bio = [
    {
      year: '2002',
      text: t('Born in Gresik, Indonesia.', 'Lahir di Gresik, Indonesia.')
    },
    {
      year: '2020 - 2024',
      text: t(
        'Studied Informatics, Department of Computer Science at Universitas Pembangunan Nasional "Veteran" Jawa Timur, Surabaya (GPA 3.86/4.00).',
        'Kuliah Informatika, Fakultas Ilmu Komputer, Universitas Pembangunan Nasional "Veteran" Jawa Timur, Surabaya (IPK 3,86/4,00).'
      )
    },
    {
      year: '2023',
      text: t(
        'Joined Bangkit Academy 2023 (Kampus Merdeka), led by Google, GoTo, and Traveloka, on the Cloud Computing learning path.',
        'Mengikuti Bangkit Academy 2023 (Kampus Merdeka) dari Google, GoTo, dan Traveloka di jalur belajar Cloud Computing.'
      )
    },
    {
      year: '2023',
      text: t(
        'Started working professionally as a Back End Developer intern at SmartPath.',
        'Mulai bekerja secara profesional sebagai Back End Developer magang di SmartPath.'
      )
    },
    {
      year: t('2024 - Present', '2024 - Sekarang'),
      text: t(
        'Works as a Fullstack Engineer at Lintasarta.',
        'Bekerja sebagai Fullstack Engineer di Lintasarta.'
      )
    }
  ]

  const experiences = [
    {
      role: 'Fullstack Engineer',
      company: 'Aegislabs',
      type: 'Freelance',
      period: t('2026 · 5 months', '2026 · 5 bulan'),
      points: [
        t(
          'Built a Computerized Maintenance Management System (CMMS) using Golang, PostgreSQL, and Next.js for maintenance scheduling, asset tracking, and work order management.',
          'Membangun Computerized Maintenance Management System (CMMS) dengan Golang, PostgreSQL, dan Next.js untuk penjadwalan perawatan, pelacakan aset, dan pengelolaan perintah kerja.'
        )
      ]
    },
    {
      role: 'Frontend Engineer',
      company: 'Indev',
      type: 'Freelance',
      period: t('2025 · 1 year', '2025 · 1 tahun'),
      points: [
        t(
          'Developed and maintained scalable Next.js web applications with secure Supabase authentication and role-based access control.',
          'Mengembangkan dan merawat aplikasi web Next.js yang skalabel dengan autentikasi Supabase yang aman dan kontrol akses berbasis peran.'
        ),
        t(
          'Integrated Algolia for fast, scalable search and filtering; built responsive, accessible UIs with Tailwind CSS aligned to the design system.',
          'Mengintegrasikan Algolia untuk pencarian dan filter yang cepat dan skalabel; membangun UI yang responsif dan aksesibel dengan Tailwind CSS sesuai design system.'
        ),
        t(
          'Built an email templating system with Novu (Gmail/Outlook compatible), integrated Flagsmith for feature flags, configured a CDN for optimized asset delivery, and implemented real-time streaming with Socket.IO.',
          'Membangun sistem template email dengan Novu (kompatibel dengan Gmail/Outlook), mengintegrasikan Flagsmith untuk feature flag, mengatur CDN agar pengiriman aset optimal, dan menerapkan streaming real-time dengan Socket.IO.'
        )
      ]
    },
    {
      role: 'Fullstack Engineer',
      company: 'Lintasarta',
      type: t('Contract', 'Kontrak'),
      period: t('2024 - Present', '2024 - Sekarang'),
      points: [
        t(
          'Built an AI selling platform (Express.js, MongoDB, Elasticsearch) connected to LiteLLM, integrating LiveKit + Twilio for voice/video call center features.',
          'Membangun platform AI selling (Express.js, MongoDB, Elasticsearch) yang terhubung ke LiteLLM, dengan integrasi LiveKit + Twilio untuk fitur call center suara/video.'
        ),
        t(
          'Organized and improved the MQTT setup for other departments; refactored the backend with Sequelize ORM.',
          'Menata dan meningkatkan konfigurasi MQTT untuk departemen lain; me-refactor backend dengan Sequelize ORM.'
        ),
        t(
          'Used Ubuntu VMs to deploy services and support various team needs.',
          'Memakai VM Ubuntu untuk men-deploy layanan dan mendukung berbagai kebutuhan tim.'
        )
      ]
    },
    {
      role: 'Front End Developer',
      company: 'SmartPath',
      type: t('Part-time', 'Paruh waktu'),
      period: t('2024 · 6 months', '2024 · 6 bulan'),
      points: [
        t(
          'Developed a responsive online course platform using Astro and Tailwind CSS.',
          'Mengembangkan platform kursus online yang responsif dengan Astro dan Tailwind CSS.'
        ),
        t(
          'Integrated Midtrans online payments for secure course registration and purchases.',
          'Mengintegrasikan pembayaran online Midtrans untuk pendaftaran dan pembelian kursus yang aman.'
        )
      ]
    },
    {
      role: 'Full Stack Developer',
      company: 'Evetech Solution',
      type: t('Contract', 'Kontrak'),
      period: t('2023 - 2024 · 1 year', '2023 - 2024 · 1 tahun'),
      points: [
        t(
          'Built a modern POS application using the MERN stack to improve the retail experience.',
          'Membangun aplikasi POS modern dengan MERN stack untuk meningkatkan pengalaman ritel.'
        ),
        t(
          'Built a web app with Express, MongoDB, Next.js, Xendit payments, Strapi CMS, and Tailwind CSS.',
          'Membangun aplikasi web dengan Express, MongoDB, Next.js, pembayaran Xendit, Strapi CMS, dan Tailwind CSS.'
        )
      ]
    },
    {
      role: 'Back End Developer',
      company: 'SmartPath',
      type: t('Internship', 'Magang'),
      period: t('2023 · 6 months', '2023 · 6 bulan'),
      points: [
        t(
          'Designed and managed a central MySQL database using Sequelize ORM based on clear ERD planning.',
          'Merancang dan mengelola database MySQL terpusat dengan Sequelize ORM berdasarkan perencanaan ERD yang jelas.'
        ),
        t(
          'Built and tested RESTful APIs with Express, supporting full CRUD and JWT authentication.',
          'Membangun dan menguji RESTful API dengan Express, lengkap dengan CRUD dan autentikasi JWT.'
        ),
        t(
          'Developed a custom QRIS payment system with Midtrans for fast, easy QR-code payments.',
          'Mengembangkan sistem pembayaran QRIS khusus dengan Midtrans untuk pembayaran kode QR yang cepat dan mudah.'
        )
      ]
    },
    {
      role: 'Software Engineer',
      company: t('Self Employed', 'Pekerja mandiri'),
      type: 'Freelance',
      period: t('Project-based', 'Per proyek'),
      points: [
        t(
          'Built a thesis assistance web app (Laravel), an employee management system, a souvenir & wedding invitation sales app, and an online hospital queue system.',
          'Membangun aplikasi web pendampingan skripsi (Laravel), sistem manajemen karyawan, aplikasi penjualan suvenir & undangan pernikahan, dan sistem antrean rumah sakit online.'
        ),
        t(
          'Built a YOLO-based vehicle detection model for real-time image recognition, trained on Kaggle datasets to meet client-specific needs.',
          'Membangun model deteksi kendaraan berbasis YOLO untuk pengenalan gambar real-time, dilatih dengan dataset Kaggle sesuai kebutuhan klien.'
        ),
        t(
          'Built a POS desktop application (Electron + React) for inventory and transaction management.',
          'Membangun aplikasi desktop POS (Electron + React) untuk pengelolaan stok dan transaksi.'
        ),
        t(
          'Created a warehouse management mobile app (React Native) with real-time tracking and offline support for Android.',
          'Membuat aplikasi mobile manajemen gudang (React Native) dengan pelacakan real-time dan dukungan offline untuk Android.'
        )
      ]
    }
  ]

  const certifications = [
    {
      name: 'Menjadi Google Cloud Engineer',
      issuer: 'Dicoding',
      date: t('May 2023 - May 2026', 'Mei 2023 - Mei 2026')
    },
    {
      name: 'System Administration and IT Infrastructure Services',
      issuer: 'Coursera',
      date: 'Mar 2023'
    },
    {
      name: 'The Bits and Bytes of Computer Networking',
      issuer: 'Coursera',
      date: 'Feb 2023'
    },
    {
      name: 'Google Cloud Essentials',
      issuer: 'Google Cloud Skills Boost',
      date: 'Mar 2023'
    },
    {
      name: 'Perform Foundational Data, ML, and AI Tasks in Google Cloud',
      issuer: 'Google Cloud Skills Boost',
      date: 'Mar 2023'
    }
  ]

  const skillGroups = [
    {
      title: t('Languages', 'Bahasa pemrograman'),
      icon: GiQuillInk,
      skills: [
        { name: 'JavaScript', icon: SiJavascript },
        { name: 'Golang', icon: SiGo },
        { name: 'Python', icon: SiPython },
        { name: 'PHP', icon: SiPhp }
      ]
    },
    {
      title: 'Frontend & Mobile',
      icon: GiCrenelCrown,
      skills: [
        { name: 'React', icon: SiReact },
        { name: 'Next.js', icon: SiNextdotjs },
        { name: 'Astro', icon: SiAstro },
        { name: 'Tailwind CSS', icon: SiTailwindcss },
        { name: 'React Native', icon: IoPhonePortrait },
        { name: 'Electron', icon: SiElectron }
      ]
    },
    {
      title: t('Databases & Search', 'Database & Pencarian'),
      icon: GiTreasureMap,
      skills: [
        { name: 'MySQL', icon: SiMysql },
        { name: 'PostgreSQL', icon: SiPostgresql },
        { name: 'MongoDB', icon: SiMongodb },
        { name: 'Mongoose', icon: SiMongoose },
        { name: 'Sequelize', icon: SiSequelize },
        { name: 'Elasticsearch', icon: SiElasticsearch },
        { name: 'Supabase', icon: SiSupabase },
        { name: 'Algolia', icon: SiAlgolia }
      ]
    },
    {
      title: 'Backend',
      icon: GiBattleGear,
      skills: [
        { name: 'Express.js', icon: SiExpress },
        { name: 'Laravel', icon: SiLaravel },
        { name: 'REST API', icon: TbApi },
        { name: 'JWT', icon: SiJsonwebtokens },
        { name: 'Socket.IO', icon: SiSocketdotio },
        { name: 'MQTT', icon: SiMqtt },
        { name: 'Strapi', icon: SiStrapi }
      ]
    },
    {
      title: 'AI & Real-time',
      icon: GiStarSwirl,
      skills: [
        { name: 'LiteLLM', icon: TbBrain },
        { name: 'LiveKit', icon: SiLivekit },
        { name: 'Twilio', icon: IoCall },
        { name: 'YOLO', icon: SiOpencv }
      ]
    },
    {
      title: t('Payments & Integrations', 'Pembayaran & Integrasi'),
      icon: GiDiamonds,
      skills: [
        { name: 'Midtrans', icon: TbCreditCard },
        { name: 'Xendit', icon: SiXendit },
        { name: 'Novu', icon: SiNovu },
        { name: 'Flagsmith', icon: TbFlag }
      ]
    },
    {
      title: 'Cloud & DevOps',
      icon: GiCastle,
      skills: [
        { name: 'Google Cloud', icon: SiGooglecloud },
        { name: 'Ubuntu', icon: SiUbuntu }
      ]
    }
  ]

  return { profile, bio, experiences, certifications, skillGroups }
}
