// English text for /en/product. Same shape as id.js.
const dollars = n => `$${n}`

const en = {
  prices: { basic: 99, pro: 149, enterprise: 199 },
  // [currency sign, amount], shown at different sizes
  priceParts: n => ['$', String(n)],
  formatPrice: dollars,

  tiers: [
    {
      id: 'basic',
      tagline: 'A beautiful, fast one-page website',
      description:
        'A landing page that already feels premium: editorial typography, smooth animation, and a form that really reaches your inbox.',
      fit: 'small businesses, local services & anyone just going online',
      features: [
        '1 page, 8 sections',
        'Premium design, perfect on phones',
        'Contact form to your email',
        'Optional WhatsApp button',
        'Smooth reveal & premium hover effects',
        'SEO: metadata + Open Graph',
        'Lighthouse score ≥ 90',
        'Runs on any cPanel hosting',
        'README + upload guide',
        '1 revision'
      ]
    },
    {
      id: 'pro',
      tagline: 'Landing page + admin panel, edit without coding',
      description:
        'Change the text, photos, services, gallery, reviews, and FAQ yourself, no coding. Look professional and stay independent.',
      fit: 'established businesses that want to run their own site',
      features: [
        'Everything in Basic',
        '1 page, 11 sections',
        'Admin panel with your brand colors & logo',
        'Manage services, gallery, reviews & FAQ',
        'Saved messages + email notifications',
        'Gallery with filters & lightbox',
        'Scroll reveal, counters & parallax',
        'SEO + JSON-LD, sitemap, robots',
        'Google Analytics 4',
        'Admin guide',
        '2 revisions'
      ]
    },
    {
      id: 'enterprise',
      tagline: 'Multi-page company website + built-in CRM',
      description:
        'An agency-grade company website: two languages, cinematic animation, blog, careers, case studies, and an admin panel that feels like a SaaS product.',
      fit: 'companies, firms & B2B',
      features: [
        'Multi-page (9+) + blog, careers & case studies',
        'Bilingual English + Indonesian',
        'Cinematic animation & smooth scroll',
        'Custom admin: chart dashboard & 2FA',
        'Lead CRM with a Kanban board',
        'Multiple users, roles & activity log',
        'Multi-step form + lead pipeline',
        'Per-page SEO from the admin + hreflang',
        'GA4 + Meta Pixel + cookie consent',
        'Lighthouse ≥ 90 mobile, ≥ 95 desktop',
        'Admin guide + video tutorial script',
        '4 revisions'
      ]
    }
  ],

  // Side-by-side comparison (from the package brief)
  comparison: [
    { label: 'Price', values: ['$99', '$149', '$199'], strong: true },
    {
      label: 'Hosting & domain',
      values: [
        'Not included, arranged over chat',
        'Not included, arranged over chat',
        'Not included, arranged over chat'
      ]
    },
    {
      label: 'Pages',
      values: [
        '1 page, 8 sections',
        '1 page, 11 sections',
        'Multi-page (9+) + blog, careers, case studies'
      ]
    },
    {
      label: 'Technology',
      values: [
        'Next.js static export + Tailwind + Framer Motion',
        'Laravel + Inertia + React + Tailwind + Framer Motion',
        'Same + GSAP ScrollTrigger + Lenis smooth scroll'
      ]
    },
    {
      label: 'Contact form',
      values: [
        'Sent to your email, WhatsApp optional',
        'Saved in the database + email notifications',
        'Multi-step, lead pipeline, email notifications'
      ]
    },
    {
      label: 'Admin panel',
      values: [
        null,
        'Your brand colors & logo: manage page content, gallery, reviews, FAQ, and messages',
        'Fully custom theme: chart dashboard, lead Kanban, multiple users & roles, two languages, media library, activity log, 2FA'
      ]
    },
    {
      label: 'Animation',
      values: [
        'Smooth reveals, premium hover effects',
        'Layered scroll reveals, counters, light parallax, lightbox',
        'Cinematic: text reveal, page transitions, pinned scroll, horizontal gallery, magnetic buttons, custom cursor'
      ]
    },
    {
      label: 'Language',
      values: ['English', 'English', 'English + Indonesian']
    },
    {
      label: 'SEO',
      values: [
        'Metadata + Open Graph',
        '+ JSON-LD, sitemap, robots',
        '+ SEO per page/article from the admin, hreflang'
      ]
    },
    {
      label: 'Analytics',
      values: [
        null,
        'Google Analytics 4',
        'GA4 + Meta Pixel + conversion events + cookie consent'
      ]
    },
    {
      label: 'Lighthouse target',
      values: ['≥ 90', '≥ 90', '≥ 90 mobile, ≥ 95 desktop']
    },
    {
      label: 'Minimum hosting',
      values: [
        'cPanel with PHP 7.4+',
        'cPanel with PHP 8.3+, MySQL, Terminal/SSH access',
        'Same, more RAM recommended'
      ]
    },
    {
      label: 'Handover',
      values: [
        'README + upload guide',
        '+ admin guide',
        '+ admin guide, video tutorial script'
      ]
    },
    { label: 'Revisions', values: ['1', '2', '4'], strong: true }
  ],

  // From materi-iklan/_generator/en/themes.json. Business names, numbers and
  // photos inside the demos are fictional sample content.
  themes: [
    {
      id: 'laundry',
      brand: 'Tidewell Laundry',
      niche: 'Laundry',
      headline: 'A laundry website that turns visitors *into pickups.*',
      sub: 'A clean, fast, and reassuring pickup-and-delivery page with a clear way to order on every screen.',
      features: ['Service cards & prices', 'Contact form to your email']
    },
    {
      id: 'kopi',
      brand: 'Highmoor Coffee',
      niche: 'Coffee Shop',
      headline: 'A coffee shop website as warm as *the first pour.*',
      sub: 'Tell the story of your beans, show off your menu, and bring people through the door with one inviting page.',
      features: ['Menu & coffee bean cards', 'Swipeable reviews']
    },
    {
      id: 'bakery',
      brand: 'Early Crumb',
      niche: 'Bakery',
      headline:
        'A bakery website that makes people hungry *before they arrive.*',
      sub: 'Your bestsellers, oven schedule, and custom orders in one warm, cheerful page, on laptops and phones.',
      features: ['Bestseller showcase', 'Daily oven schedule']
    },
    {
      id: 'arsitek',
      brand: 'Lintel Studio',
      niche: 'Architecture & Interiors',
      headline:
        'An architecture website that sells your design *before the first meeting.*',
      sub: 'An elegant portfolio, a clear process, and an admin panel to update everything without touching code.',
      features: ['Project portfolio', 'Full admin panel']
    },
    {
      id: 'properti',
      brand: 'Rowan Park',
      niche: 'New Home Community',
      headline: 'A home builder website that turns browsers *into buyers.*',
      sub: 'Floor plans, amenities, and a mortgage calculator on one page you manage yourself from the admin panel.',
      features: ['Mortgage calculator', 'Buyer message inbox']
    },
    {
      id: 'klinik',
      brand: 'Aster Skin Clinic',
      niche: 'Skin & Beauty Clinic',
      headline: 'A skin clinic website with booking *built right in.*',
      sub: 'Patients pick a treatment, date, and time, and the request lands in your inbox. Edit everything from the admin panel.',
      features: ['Online booking requests', 'Reviews & FAQ']
    },
    {
      id: 'pajak',
      brand: 'Saka',
      niche: 'Tax Advisory',
      headline: 'A tax advisory website that looks like *a top-tier firm.*',
      sub: 'A multi-page, bilingual company website with a lead CRM, blog, careers, and an admin panel with team roles.',
      features: ['Lead CRM + Kanban board', 'Bilingual EN/ID']
    },
    {
      id: 'kontraktor',
      brand: 'Rangka',
      niche: 'Construction',
      headline: 'A contractor website that wins trust *on big projects.*',
      sub: 'A blueprint-style hero, case studies with real numbers, project schedules, a lead CRM, and an admin panel for the whole team.',
      features: ['Case studies & insights', 'Careers & job applications']
    },
    {
      id: 'logistik',
      brand: 'Arus',
      niche: 'Logistics',
      headline: 'A logistics website that moves *as fast as your fleet.*',
      sub: 'A company website for ground, ocean, air, and warehousing with a lead CRM, blog, careers, and team roles.',
      features: ['Blog, case studies & careers', 'Team roles & permissions']
    }
  ],

  slides: [
    ['carousel-1', 'Ad'],
    ['carousel-2', 'Laptop view'],
    ['carousel-3', 'Phone view'],
    ['carousel-4', 'Key features'],
    ['carousel-5', 'Ready for your business'],
    ['desktop-1', 'Hero on a laptop'],
    ['desktop-2', 'Section on a laptop'],
    ['desktop-3', 'Section on a laptop'],
    ['mobile-1', 'Hero on a phone'],
    ['mobile-2', 'Section on a phone'],
    ['mobile-3', 'Section on a phone'],
    ['multi', 'Collage of the site’s pages'],
    ['admin-login', 'Admin panel login'],
    ['admin-1', 'Admin panel dashboard'],
    ['admin-2', 'Lead Kanban board']
  ],

  stats: [
    { value: 9, label: 'ready-made designs' },
    { value: 3, label: 'packages to fit your needs' },
    { value: 90, prefix: '≥', label: 'Lighthouse score' },
    { value: 99, prefix: '$', label: 'starting price, hosting not included' }
  ],

  steps: [
    {
      title: 'Talk & pick a package',
      text: 'Tell me about your business on WhatsApp. Together we choose the package and design that fit best.'
    },
    {
      title: 'Send your brief, logo & photos',
      text: 'Business name, services, prices, strengths, and contacts. Anything missing gets sample content you can replace.'
    },
    {
      title: 'Design & build',
      text: 'The design direction comes first, then the site is built section by section and checked on phones and laptops.'
    },
    {
      title: 'Revisions',
      text: 'Your feedback is worked in without breaking anything else: 1 round for Basic, 2 for Pro, 4 for Enterprise.'
    },
    {
      title: 'Launch & handover',
      text: 'The site goes live on the hosting you choose (arranged over chat), complete with a README and an admin guide.'
    }
  ],

  promises: [
    {
      key: 'design',
      title: 'Studio-grade design',
      text: 'Editorial typography, asymmetric layouts, and smooth animation. Not an off-the-shelf template that looks like thousands of other sites.'
    },
    {
      key: 'speed',
      title: 'Fast & found on Google',
      text: 'Built for a Lighthouse score of ≥ 90, with automatic WebP images, SEO metadata, and Open Graph ready to go.'
    },
    {
      key: 'mobile',
      title: 'Perfect on phones',
      text: 'Built mobile-first and checked from 360px screens to wide monitors. Your contact button is always within reach.'
    },
    {
      key: 'hosting',
      title: 'Standard cPanel hosting',
      text: 'No expensive server needed. Basic runs on any cPanel hosting; Pro & Enterprise only need PHP 8.3+ and MySQL.'
    }
  ],

  faqs: [
    {
      q: 'Does the price include hosting and a domain?',
      a: 'No. The package price covers building the website only. Hosting and the domain are paid separately, and we go over the options and costs on WhatsApp so they fit your needs. If you like, I can help set everything up until it is ready to use.'
    },
    {
      q: 'What kind of hosting do I need?',
      a: 'Basic is made of static files, so standard cPanel hosting works (PHP 7.4+ for the form). Pro and Enterprise need PHP 8.3+, MySQL, Terminal/SSH access, and Cron Jobs. For Enterprise, a hosting plan with more RAM is recommended.'
    },
    {
      q: 'Can the design be adapted to my brand?',
      a: 'Of course. The nine designs in the gallery are starting points. The name, logo, photos, colors, and all content are tailored to your business.'
    },
    {
      q: 'What do I need to prepare?',
      a: 'Your business name, services or products with prices, strengths, reviews, contacts, and your logo and photos. Anything you do not have yet gets tidy sample content that is easy to replace.'
    },
    {
      q: 'Can I edit the website myself?',
      a: 'Pro and Enterprise come with an admin panel, so you can change text, photos, services, gallery, reviews, and FAQ without coding. With Basic, content changes are made through revisions.'
    },
    {
      q: 'How many revisions do I get?',
      a: 'Basic includes 1, Pro 2, and Enterprise 4 revisions. Extra revisions can be discussed.'
    },
    {
      q: 'Are the businesses in the sample designs real clients?',
      a: 'No. The business names, numbers, reviews, and photos in the demos are fictional sample content that shows what the design looks like.'
    }
  ]
}

export default en
