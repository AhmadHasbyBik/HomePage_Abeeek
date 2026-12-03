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
import { links } from './site'

export const profile = {
  name: 'Ahmad Hasby Bik',
  nickname: 'Abeeek',
  role: 'Software Engineer',
  tagline: 'Fullstack · Next.js · Express · Golang',
  location: 'Gresik, Indonesia',
  careerStart: 2023,
  github: links.github,
  linkedin: links.linkedin,
  about:
    "I'm a passionate and creative software engineer who loves building smart and innovative solutions. I enjoy solving complex problems and thinking outside the box to create real impact through technology. I have hands-on experience with a wide range of tools and technologies, including Laravel, Express, ReactJS, NextJS, Golang, Python, MySQL, Mongoose, Elasticsearch, and integrating LiveKit and LiteLLM into APIs. I'm always eager to learn, improve, and bring fresh ideas to the team. With a strong track record of delivering high-quality projects, I'm ready to contribute and help teams reach new levels of success."
}

export const bio = [
  { year: '2002', text: 'Born in Gresik, Indonesia.' },
  {
    year: '2020 - 2024',
    text: 'Studied Informatics, Department of Computer Science at Universitas Pembangunan Nasional "Veteran" Jawa Timur, Surabaya (GPA 3.86/4.00).'
  },
  {
    year: '2023',
    text: 'Joined Bangkit Academy 2023 (Kampus Merdeka), led by Google, GoTo, and Traveloka, on the Cloud Computing learning path.'
  },
  {
    year: '2023',
    text: 'Started working professionally as a Back End Developer intern at SmartPath.'
  },
  {
    year: '2024 - Present',
    text: 'Works as a Fullstack Engineer at Lintasarta.'
  }
]

export const experiences = [
  {
    role: 'Fullstack Engineer',
    company: 'Aegislabs',
    type: 'Freelance',
    period: '2026 · 5 months',
    points: [
      'Built a Computerized Maintenance Management System (CMMS) using Golang, PostgreSQL, and Next.js for maintenance scheduling, asset tracking, and work order management.'
    ]
  },
  {
    role: 'Frontend Engineer',
    company: 'Indev',
    type: 'Freelance',
    period: '2025 · 1 year',
    points: [
      'Developed and maintained scalable Next.js web applications with secure Supabase authentication and role-based access control.',
      'Integrated Algolia for fast, scalable search and filtering; built responsive, accessible UIs with Tailwind CSS aligned to the design system.',
      'Built an email templating system with Novu (Gmail/Outlook compatible), integrated Flagsmith for feature flags, configured a CDN for optimized asset delivery, and implemented real-time streaming with Socket.IO.'
    ]
  },
  {
    role: 'Fullstack Engineer',
    company: 'Lintasarta',
    type: 'Contract',
    period: '2024 - Present',
    points: [
      'Built an AI selling platform (Express.js, MongoDB, Elasticsearch) connected to LiteLLM, integrating LiveKit + Twilio for voice/video call center features.',
      'Organized and improved the MQTT setup for other departments; refactored the backend with Sequelize ORM.',
      'Used Ubuntu VMs to deploy services and support various team needs.'
    ]
  },
  {
    role: 'Front End Developer',
    company: 'SmartPath',
    type: 'Part-time',
    period: '2024 · 6 months',
    points: [
      'Developed a responsive online course platform using Astro and Tailwind CSS.',
      'Integrated Midtrans online payments for secure course registration and purchases.'
    ]
  },
  {
    role: 'Full Stack Developer',
    company: 'Evetech Solution',
    type: 'Contract',
    period: '2023 - 2024 · 1 year',
    points: [
      'Built a modern POS application using the MERN stack to improve the retail experience.',
      'Built a web app with Express, MongoDB, Next.js, Xendit payments, Strapi CMS, and Tailwind CSS.'
    ]
  },
  {
    role: 'Back End Developer',
    company: 'SmartPath',
    type: 'Internship',
    period: '2023 · 6 months',
    points: [
      'Designed and managed a central MySQL database using Sequelize ORM based on clear ERD planning.',
      'Built and tested RESTful APIs with Express, supporting full CRUD and JWT authentication.',
      'Developed a custom QRIS payment system with Midtrans for fast, easy QR-code payments.'
    ]
  },
  {
    role: 'Software Engineer',
    company: 'Self Employed',
    type: 'Freelance',
    period: 'Project-based',
    points: [
      'Built a thesis assistance web app (Laravel), an employee management system, a souvenir & wedding invitation sales app, and an online hospital queue system.',
      'Built a YOLO-based vehicle detection model for real-time image recognition, trained on Kaggle datasets to meet client-specific needs.',
      'Built a POS desktop application (Electron + React) for inventory and transaction management.',
      'Created a warehouse management mobile app (React Native) with real-time tracking and offline support for Android.'
    ]
  }
]

export const certifications = [
  {
    name: 'Menjadi Google Cloud Engineer',
    issuer: 'Dicoding',
    date: 'May 2023 - May 2026'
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

export const skillGroups = [
  {
    title: 'Languages',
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
    title: 'Databases & Search',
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
    title: 'Payments & Integrations',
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
