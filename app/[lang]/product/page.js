import Image from 'next/image'
import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  HStack,
  Link as ChakraLink,
  Stack,
  Table,
  Text
} from '@chakra-ui/react'
import {
  IoArrowDown,
  IoCheckmark,
  IoDownloadOutline,
  IoLogoWhatsapp,
  IoRemove
} from 'react-icons/io5'
import {
  GiCargoShip,
  GiCoffeeCup,
  GiCompass,
  GiCrane,
  GiDragonHead,
  GiHouse,
  GiLipstick,
  GiPaintBrush,
  GiScales,
  GiServerRack,
  GiSlicedBread,
  GiSmartphone,
  GiSpeedometer,
  GiWashingMachine
} from 'react-icons/gi'
import Card from '../../../components/card'
import Eyebrow from '../../../components/eyebrow'
import Marquee from '../../../components/marquee'
import Section from '../../../components/section'
import SectionTitle from '../../../components/section-title'
import AdminShowcase from '../../../components/product/admin-showcase'
import CountUp from '../../../components/product/count-up'
import HeroStack from '../../../components/product/hero-stack'
import ThemeGallery from '../../../components/product/theme-gallery'
import WhatsAppFloat from '../../../components/product/whatsapp-float'
import {
  Chip,
  Emph,
  TIER_STYLE,
  TierBadge
} from '../../../components/product/bits'
import { PhoneFrame, ScrollShot } from '../../../components/product/frames'
import { alternates } from '../../../lib/i18n'
import { getLang, getT } from '../../../lib/lang'
import { getProduct } from '../../../lib/product'
import { waLink } from '../../../lib/whatsapp'

// What shows up when /product is shared on WhatsApp, Instagram, Facebook…
// The picture is a JPG because WhatsApp does not preview WebP.
export async function generateMetadata() {
  const lang = await getLang()
  const t = await getT()
  const title = t(
    'Website Design from $99 · 9 Ready-Made Designs',
    'Jasa Pembuatan Website Mulai Rp699.000 · 9 Desain Siap Pakai'
  )
  const description = t(
    'Premium websites for small businesses & companies: landing pages, admin panels, and full multi-page sites. Fast, perfect on phones, runs on standard cPanel hosting. Basic $99, Pro $149 & Enterprise $199 (hosting not included). Talk to me on WhatsApp.',
    'Website premium untuk UMKM & perusahaan: landing page, panel admin, sampai situs multi-halaman. Cepat, sempurna di HP, tombol WhatsApp, hosting cPanel biasa. Paket Basic, Pro & Enterprise (belum termasuk hosting). Konsultasi via WhatsApp.'
  )
  const image = {
    url: `/images/product/${lang}/share.jpg`,
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: t(
      '9 ready-made website designs, 3 packages, from $99',
      '9 desain website siap pakai, 3 paket, mulai Rp699.000'
    )
  }

  return {
    title: { absolute: title },
    description,
    keywords: t(
      [
        'website design service',
        'affordable website',
        'landing page',
        'small business website',
        'company website',
        'website with admin panel'
      ],
      [
        'jasa pembuatan website',
        'jasa website murah',
        'landing page',
        'website UMKM',
        'website perusahaan',
        'website company profile',
        'website dengan panel admin'
      ]
    ),
    alternates: alternates('/product', lang),
    openGraph: {
      type: 'website',
      locale: t('en_US', 'id_ID'),
      url: `/${lang}/product`,
      siteName: t('Abeeek Web Services', 'Jasa Website Abeeek'),
      title,
      description,
      images: [image]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image]
    }
  }
}

const NICHE_ICONS = {
  laundry: GiWashingMachine,
  kopi: GiCoffeeCup,
  bakery: GiSlicedBread,
  arsitek: GiCompass,
  properti: GiHouse,
  klinik: GiLipstick,
  pajak: GiScales,
  kontraktor: GiCrane,
  logistik: GiCargoShip
}

const PROMISE_ICONS = {
  design: GiPaintBrush,
  speed: GiSpeedometer,
  mobile: GiSmartphone,
  hosting: GiServerRack
}

const getAdminPanels = (t, img) => [
  {
    tier: 'Pro',
    title: t('Tidy & easy for anyone', 'Rapi & mudah untuk orang awam'),
    text: t(
      'Change text, photos, services, gallery, reviews, and FAQ yourself. Visitor messages arrive in the inbox and by email.',
      'Ganti teks, foto, layanan, galeri, testimoni, dan FAQ sendiri. Pesan pengunjung masuk ke kotak masuk dan email.'
    ),
    features: t(
      [
        'Login with your logo & brand colors',
        'Overview dashboard & latest messages',
        'Reorder content with drag-and-drop',
        'Upload images with preview & crop',
        'Reply by WhatsApp or email'
      ],
      [
        'Login dengan logo & warna brand',
        'Dasbor ringkasan & pesan terbaru',
        'Urutkan isi dengan drag-and-drop',
        'Upload gambar dengan pratinjau & crop',
        'Balas pesan via WhatsApp atau email'
      ]
    ),
    shots: [
      {
        ...img('arsitek/admin-1'),
        label: t('Dashboard', 'Dasbor'),
        alt: t('Pro admin panel dashboard', 'Dasbor panel admin paket Pro')
      },
      {
        ...img('klinik/admin-1'),
        label: t('Clinic dashboard', 'Dasbor klinik'),
        alt: t('Clinic admin panel dashboard', 'Dasbor panel admin klinik')
      },
      {
        ...img('arsitek/admin-login'),
        label: 'Login',
        alt: t('Pro admin panel login page', 'Halaman login panel admin Pro')
      }
    ]
  },
  {
    tier: 'Enterprise',
    title: t(
      'Feels like a premium SaaS product',
      'Terasa seperti produk SaaS premium'
    ),
    text: t(
      'Not a stock admin screen. An executive dashboard, lead CRM, and full team settings in your brand theme.',
      'Bukan tampilan admin bawaan. Dashboard eksekutif, CRM lead, dan pengaturan tim lengkap dalam tema brand Anda.'
    ),
    features: t(
      [
        'Dashboard with charts & lead sparklines',
        'Kanban board: New → Contacted → Won',
        'Multiple users, roles & activity log',
        'Two-language editor & media library',
        'Two-factor authentication (2FA)'
      ],
      [
        'Dashboard grafik & sparkline lead',
        'Papan Kanban: Baru → Dihubungi → Deal',
        'Multi-user, role & log aktivitas',
        'Editor dua bahasa & media library',
        'Autentikasi dua faktor (2FA)'
      ]
    ),
    shots: [
      {
        ...img('pajak/admin-1'),
        label: 'Dashboard',
        alt: t(
          'Enterprise admin panel executive dashboard',
          'Dashboard eksekutif panel admin Enterprise'
        )
      },
      {
        ...img('pajak/admin-2'),
        label: t('Lead Kanban', 'Kanban lead'),
        alt: t(
          'Lead Kanban board in the Enterprise admin panel',
          'Papan Kanban prospek di panel admin Enterprise'
        )
      },
      {
        ...img('logistik/admin-login'),
        label: 'Login',
        alt: t(
          'Enterprise admin panel login page',
          'Halaman login panel admin Enterprise'
        )
      }
    ]
  }
]

const scrollShots = [
  { id: 'kopi', tier: 'Basic', duration: 22 },
  { id: 'klinik', tier: 'Pro', duration: 28 },
  { id: 'logistik', tier: 'Enterprise', duration: 26 }
]

const phones = ['laundry', 'bakery', 'properti', 'kontraktor', 'arsitek']

export default async function Product() {
  const t = await getT()
  const {
    comparison,
    faqs,
    formatPrice,
    img,
    priceParts,
    promises,
    stats,
    steps,
    themes,
    tiers
  } = getProduct(await getLang())

  const byId = Object.fromEntries(themes.map(theme => [theme.id, theme]))
  const heroCards = ['kopi', 'pajak', 'klinik'].map(id => ({
    ...byId[id].cover,
    alt: t(
      `${byId[id].niche} website design example`,
      `Contoh desain website ${byId[id].niche}`
    )
  }))

  const waGeneral = waLink(
    t(
      'Hi Abeeek, I would like a website for my business. Can we talk it through first?',
      'Halo Abeeek, saya tertarik membuat website untuk bisnis saya. Boleh konsultasi dulu?'
    )
  )
  const waHosting = waLink(
    t(
      'Hi Abeeek, I have a question about hosting & a domain for my website. What are the options and costs?',
      'Halo Abeeek, saya mau tanya soal hosting & domain untuk website saya. Pilihan dan biayanya bagaimana?'
    )
  )
  const waTier = tier =>
    waLink(
      t(
        `Hi Abeeek, I am interested in the ${tier.name} package (${formatPrice(tier.price)}). Could you explain the next steps, including the hosting options?`,
        `Halo Abeeek, saya tertarik paket ${tier.name} (${formatPrice(tier.price)}). Boleh dijelaskan langkah selanjutnya, termasuk pilihan hosting-nya?`
      )
    )

  const waProposal = tier =>
    waLink(
      t(
        `Hi Abeeek, could you send me a proposal for the ${tier.name} package (${formatPrice(tier.price)})? My business is: `,
        `Halo Abeeek, boleh minta proposal untuk paket ${tier.name} (${formatPrice(tier.price)})? Bisnis saya: `
      )
    )

  return (
    <Box>
      {/* ---------- Hero ---------- */}
      <Section mb="clamp(3rem, 7vw, 4.5rem)">
        <Grid
          templateColumns={{ base: '1fr', md: 'repeat(12, 1fr)' }}
          gap={{ base: 4, md: 5 }}
        >
          <Card
            gridColumn={{ md: 'span 7' }}
            p={{ base: 6, md: 8 }}
            display="flex"
            flexDirection="column"
          >
            <Eyebrow mb={3}>
              {t('Website design service', 'Jasa pembuatan website')}
            </Eyebrow>
            <Heading
              as="h1"
              fontFamily="heading"
              fontWeight="semibold"
              fontSize={{ base: '4xl', sm: '5xl', md: '6xl' }}
              letterSpacing="-0.04em"
              lineHeight="0.98"
              css={{ fontVariationSettings: "'SOFT' 50, 'opsz' 144" }}
              textWrap="balance"
            >
              {t(
                'A website that makes customers say',
                'Website yang bikin pelanggan berkata'
              )}{' '}
              <Text as="em" fontStyle="italic" color="brand.fg">
                &ldquo;{t('wow.', 'wah.')}&rdquo;
              </Text>
            </Heading>
            <Text
              mt={5}
              fontSize={{ base: 'md', md: 'lg' }}
              lineHeight="1.65"
              color="fg.soft"
              maxW="52ch"
            >
              {t(
                'Landing pages and company sites of design-studio quality: fast, perfect on phones, and ready for standard cPanel hosting. Pick one of 9 designs and I tailor it to your business.',
                'Landing page dan situs perusahaan kelas studio desain: cepat, sempurna di HP, dan bisa dipasang di hosting cPanel biasa. Pilih dari 9 desain, lalu saya sesuaikan dengan bisnis Anda.'
              )}
            </Text>
            <Flex gap={3} mt={7} flexWrap="wrap">
              <Button
                asChild
                size="lg"
                borderRadius="full"
                w={{ base: 'full', sm: 'auto' }}
              >
                <a href={waGeneral} target="_blank" rel="noopener noreferrer">
                  <IoLogoWhatsapp />{' '}
                  {t('Talk on WhatsApp', 'Konsultasi via WhatsApp')}
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                borderRadius="full"
                w={{ base: 'full', sm: 'auto' }}
              >
                <a href="#paket">
                  {t('See packages', 'Lihat paket')} <IoArrowDown />
                </a>
              </Button>
            </Flex>
            <Flex
              gap={2}
              mt={{ base: 7, md: 'auto' }}
              pt={{ md: 8 }}
              flexWrap="wrap"
            >
              <Chip icon={GiSpeedometer}>Lighthouse ≥ 90</Chip>
              <Chip icon={GiSmartphone}>
                {t('Perfect on phones', 'Sempurna di HP')}
              </Chip>
              <Chip icon={GiServerRack}>
                {t('Standard cPanel hosting', 'Hosting cPanel biasa')}
              </Chip>
            </Flex>
          </Card>

          <Card
            gridColumn={{ md: 'span 5' }}
            p={{ base: 3, md: 4 }}
            bg="bg.hero"
            overflow="hidden"
          >
            <Box className="scene-sky" position="absolute" inset={0} />
            <Box className="scene-stars" />
            <HeroStack cards={heroCards} />
          </Card>

          {/* numbers */}
          <Card gridColumn={{ md: 'span 12' }} p={0} bg="brand.subtle">
            <Grid
              templateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }}
            >
              {stats.map((stat, i) => (
                <Flex
                  key={stat.label}
                  direction="column"
                  align="center"
                  justify="center"
                  textAlign="center"
                  px={2}
                  py={{ base: 5, md: 6 }}
                  borderLeftWidth={{
                    base: i % 2 ? '2px' : 0,
                    md: i ? '2px' : 0
                  }}
                  borderTopWidth={{ base: i > 1 ? '2px' : 0, md: 0 }}
                  borderStyle="dashed"
                  borderColor="border.ink"
                >
                  <Text
                    fontFamily="heading"
                    fontStyle="italic"
                    fontWeight="semibold"
                    fontSize={{ base: '4xl', md: '5xl' }}
                    lineHeight="1"
                    color="brand.fg"
                  >
                    <CountUp
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </Text>
                  <Text fontSize="xs" fontWeight="medium" mt={2}>
                    {stat.label}
                  </Text>
                </Flex>
              ))}
            </Grid>
          </Card>
        </Grid>

        <Box mt={{ base: 10, md: 12 }}>
          <Marquee
            speed={45}
            items={themes.map(theme => ({
              name: theme.niche,
              icon: NICHE_ICONS[theme.id]
            }))}
          />
        </Box>
      </Section>

      {/* ---------- Why ---------- */}
      <Section>
        <SectionTitle
          chapter="I"
          eyebrow={t(
            'Why these websites are different',
            'Kenapa website ini beda'
          )}
        >
          {t('Built to work for your business', 'Bekerja untuk bisnis Anda')}
        </SectionTitle>
        <Grid
          templateColumns={{ base: '1fr', md: 'repeat(12, 1fr)' }}
          gap={{ base: 4, md: 5 }}
        >
          {promises.map((p, i) => {
            const PIcon = PROMISE_ICONS[p.key]
            const wide = i === 0 || i === 3
            return (
              <Box
                key={p.key}
                gridColumn={{ md: wide ? 'span 7' : 'span 5' }}
                minW={0}
              >
                <Section delay={i * 0.07} mb="0" as="div">
                  <Card
                    h="full"
                    p={{ base: 6, md: 7 }}
                    bg={i === 1 ? 'brand.subtle' : 'bg.card'}
                    overflow="hidden"
                    interactive
                  >
                    <Flex gap={4} align="flex-start">
                      <Box
                        display="grid"
                        placeItems="center"
                        boxSize={12}
                        borderRadius="14px"
                        borderWidth="2px"
                        borderColor="border.ink"
                        bg={wide ? 'brand.solid' : 'gold'}
                        color="ink"
                        boxShadow="chip"
                        flexShrink={0}
                        transform={i % 2 ? 'rotate(4deg)' : 'rotate(-4deg)'}
                      >
                        <PIcon size={24} />
                      </Box>
                      <Box>
                        <Text
                          fontFamily="heading"
                          fontWeight="semibold"
                          fontSize={{ base: 'xl', md: '2xl' }}
                          lineHeight="1.15"
                          letterSpacing="-0.02em"
                        >
                          {p.title}
                        </Text>
                        <Text
                          mt={2}
                          color="fg.soft"
                          lineHeight="1.65"
                          maxW="46ch"
                        >
                          {p.text}
                        </Text>
                      </Box>
                    </Flex>
                    {p.key === 'design' && (
                      <Box
                        mt={6}
                        mb={{ base: -8, md: -9 }}
                        mx={{ base: -2, md: 0 }}
                        borderTopRadius="12px"
                        overflow="hidden"
                        borderWidth="2px"
                        borderBottomWidth={0}
                        borderColor="border.ink"
                      >
                        <Image
                          src={img('all/semua-tema').src}
                          alt={t(
                            'Nine ready-made website designs',
                            'Sembilan desain website siap pakai'
                          )}
                          width={1920}
                          height={1080}
                          sizes="(max-width: 768px) 92vw, 560px"
                          style={{
                            width: '100%',
                            height: 'auto',
                            display: 'block'
                          }}
                        />
                      </Box>
                    )}
                    {p.key === 'hosting' && (
                      <Flex gap={2} mt={5} flexWrap="wrap">
                        {[
                          'PHP 8.3+',
                          'MySQL',
                          'Apache',
                          'File Manager',
                          'SSL'
                        ].map(x => (
                          <Text
                            key={x}
                            as="span"
                            px={2.5}
                            py={1}
                            fontFamily="mono"
                            fontSize="xs"
                            borderRadius="md"
                            borderWidth="1.5px"
                            borderColor="border.card"
                            bg="brand.subtle"
                          >
                            {x}
                          </Text>
                        ))}
                      </Flex>
                    )}
                  </Card>
                </Section>
              </Box>
            )
          })}
        </Grid>
      </Section>

      {/* ---------- Gallery ---------- */}
      <Section>
        <Box id="desain" scrollMarginTop="96px" />
        <SectionTitle
          chapter="II"
          eyebrow={t('Design showcase', 'Etalase desain')}
        >
          {t('9 designs, ready to be yours', '9 desain, siap jadi milik Anda')}
        </SectionTitle>
        <Text color="fg.soft" maxW="60ch" mt={-3} mb={6}>
          {t(
            'Click a design to see its ad, laptop and phone views, and admin panel. Colors, logo, photos, and content are tailored to your business.',
            'Klik desain untuk melihat iklan, tampilan laptop, HP, dan panel adminnya. Warna, logo, foto, dan isi disesuaikan dengan bisnis Anda.'
          )}
        </Text>
        <ThemeGallery themes={themes} />
        <Text fontSize="xs" color="fg.soft" mt={5} textAlign="center">
          {t(
            'Business names, numbers, reviews, and photos in the demos are fictional sample content, not real clients.',
            'Nama usaha, angka, testimoni, dan foto di dalam demo adalah konten contoh fiktif, bukan klien nyata.'
          )}
        </Text>
      </Section>

      {/* ---------- Up close ---------- */}
      <Section>
        <SectionTitle
          chapter="III"
          eyebrow={t('A closer look', 'Lihat dari dekat')}
        >
          {t('One page, scrolled for you', 'Satu halaman, digulir untuk Anda')}
        </SectionTitle>
        <Grid
          templateColumns={{ base: '1fr', sm: 'repeat(3, 1fr)' }}
          gap={{ base: 6, md: 6 }}
          maxW={{ base: '380px', sm: 'none' }}
          mx="auto"
        >
          {scrollShots.map(({ id, tier, duration }, i) => (
            <Section key={id} delay={i * 0.1} mb="0" as="div">
              <ScrollShot
                image={byId[id].page}
                alt={t(
                  `Full page of the ${byId[id].niche} website design`,
                  `Halaman penuh desain website ${byId[id].niche}`
                )}
                label={`${byId[id].niche} · ${tier}`}
                url={`${byId[id].brand.toLowerCase().replace(/[^a-z]/g, '')}.com`}
                duration={duration}
              />
            </Section>
          ))}
        </Grid>

        <Card
          mt={{ base: 8, md: 10 }}
          p={{ base: 5, md: 8 }}
          bg="bg.hero"
          overflow="hidden"
        >
          <Box className="scene-sky" position="absolute" inset={0} />
          <Grid
            position="relative"
            templateColumns={{ base: '1fr', md: '4fr 8fr' }}
            gap={{ base: 6, md: 8 }}
            alignItems="center"
          >
            <Box>
              <Eyebrow mb={1}>Mobile-first</Eyebrow>
              <Text
                fontFamily="heading"
                fontWeight="semibold"
                fontSize={{ base: '3xl', md: '4xl' }}
                lineHeight="1.05"
                letterSpacing="-0.03em"
              >
                {t(
                  'Your customers open it on a phone.',
                  'Pelanggan Anda membuka dari HP.'
                )}
              </Text>
              <Text mt={3} lineHeight="1.65">
                {t(
                  'Every design is checked from 360px screens up. The contact button is always within thumb’s reach.',
                  'Setiap desain dicek dari layar 360px. Tombol WhatsApp selalu dalam jangkauan jempol.'
                )}
              </Text>
            </Box>
            {/* symmetric row on wide screens: the middle phone is the biggest
                and the others step down evenly; none overlap, so every screen
                shows whole */}
            <Flex
              className="phone-rail"
              align="center"
              justify={{ base: 'flex-start', md: 'center' }}
              gap={{ base: 4, md: 0 }}
              overflowX={{ base: 'auto', md: 'visible' }}
              mx={{ base: -5, md: 0 }}
              px={{ base: 5, md: 0 }}
              py={{ base: 2, md: 4 }}
              scrollSnapType="x mandatory"
              css={{
                scrollbarWidth: 'none',
                '&::-webkit-scrollbar': { display: 'none' }
              }}
            >
              {phones.map((id, i) => {
                const step = Math.abs(i - (phones.length - 1) / 2)
                return (
                  <PhoneFrame
                    key={id}
                    image={byId[id].mobile}
                    statusBar={byId[id].mobile.statusBar}
                    alt={t(
                      `${byId[id].niche} design on a phone`,
                      `Tampilan HP desain ${byId[id].niche}`
                    )}
                    alignSelf="center"
                    flexShrink={0}
                    w={{ base: '160px', md: `${20 - step * 2}%` }}
                    ml={{ base: 0, md: i ? '2%' : 0 }}
                    zIndex={10 - step}
                    scrollSnapAlign="center"
                    sizes="(max-width: 768px) 150px, 170px"
                  />
                )
              })}
            </Flex>
          </Grid>
        </Card>
      </Section>

      {/* ---------- Pricing ---------- */}
      <Section>
        <Box id="paket" scrollMarginTop="96px" />
        <SectionTitle
          chapter="IV"
          eyebrow={t('Packages & pricing', 'Paket & harga')}
        >
          {t('Pick what fits your needs', 'Pilih sesuai kebutuhan')}
        </SectionTitle>
        <Grid
          templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }}
          gap={{ base: 6, md: 5 }}
          alignItems="stretch"
          pt={{ md: 3 }}
        >
          {tiers.map((tier, i) => {
            const style = TIER_STYLE[tier.name]
            const TierIcon = style.icon
            return (
              <Section key={tier.id} delay={i * 0.08} mb="0" as="div">
                <Card
                  h="full"
                  p={0}
                  display="flex"
                  flexDirection="column"
                  overflow="visible"
                  transform={{
                    md: tier.popular ? 'translateY(-12px)' : undefined
                  }}
                  boxShadow={tier.popular ? 'cardHover' : 'card'}
                  bg={tier.popular ? 'brand.subtle' : 'bg.card'}
                >
                  {tier.popular && (
                    <Box
                      position="absolute"
                      top="-14px"
                      left="50%"
                      transform="translateX(-50%) rotate(-2deg)"
                      px={3}
                      py={1}
                      bg="gold"
                      color="ink"
                      borderWidth="2px"
                      borderColor="ink"
                      borderRadius="full"
                      boxShadow="chip"
                      fontSize="xs"
                      fontWeight="bold"
                      whiteSpace="nowrap"
                      zIndex={1}
                    >
                      ★ {t('Recommended', 'Rekomendasi')}
                    </Box>
                  )}
                  <Box p={{ base: 6, md: 6 }} pb={0}>
                    <Flex align="center" justify="space-between" mb={4}>
                      <HStack gap={2}>
                        <Box
                          display="grid"
                          placeItems="center"
                          boxSize={9}
                          borderRadius="full"
                          borderWidth="2px"
                          borderColor="ink"
                          style={{ background: style.bg, color: style.fg }}
                        >
                          <TierIcon size={18} />
                        </Box>
                        <Text
                          fontFamily="heading"
                          fontWeight="semibold"
                          fontSize="2xl"
                        >
                          {tier.name}
                        </Text>
                      </HStack>
                      <Text fontFamily="mono" fontSize="xs" color="fg.soft">
                        0{i + 1}
                      </Text>
                    </Flex>
                    <Text fontSize="sm" color="fg.soft" minH={{ md: '2.8em' }}>
                      {tier.tagline}
                    </Text>
                    <Flex align="baseline" gap={1} mt={4}>
                      <Text fontSize="lg" fontWeight="semibold">
                        {priceParts(tier.price)[0]}
                      </Text>
                      <Text
                        fontFamily="heading"
                        fontStyle="italic"
                        fontWeight="semibold"
                        fontSize={{ base: '5xl', md: '5xl' }}
                        lineHeight="1"
                        letterSpacing="-0.04em"
                        color="brand.fg"
                      >
                        {priceParts(tier.price)[1]}
                      </Text>
                    </Flex>
                    <Text
                      as="span"
                      display="inline-block"
                      mt={3}
                      px={2.5}
                      py={0.5}
                      fontSize="2xs"
                      fontWeight="bold"
                      letterSpacing="0.04em"
                      textTransform="uppercase"
                      borderRadius="full"
                      borderWidth="1.5px"
                      borderStyle="dashed"
                      borderColor="border.ink"
                      color="fg.page"
                    >
                      {t('Hosting not included', 'Belum termasuk hosting')}
                    </Text>
                    <Text fontSize="xs" color="fg.soft" mt={2}>
                      {t('Great for', 'Cocok untuk')} {tier.fit}
                    </Text>
                    <Button
                      asChild
                      w="full"
                      mt={5}
                      borderRadius="full"
                      variant={tier.popular ? 'solid' : 'outline'}
                    >
                      <a
                        href={waTier(tier)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <IoLogoWhatsapp /> {t('Choose', 'Pilih')} {tier.name}
                      </a>
                    </Button>
                    <Button
                      asChild
                      w="full"
                      mt={2.5}
                      size="sm"
                      variant="ghost"
                      borderRadius="full"
                      color="fg.page"
                    >
                      <a
                        href={tier.brochure.href}
                        download
                        aria-label={t(
                          `Download the ${tier.name} brochure, PDF, ${tier.brochure.size}`,
                          `Unduh brosur ${tier.name}, PDF, ${tier.brochure.size}`
                        )}
                      >
                        <IoDownloadOutline />{' '}
                        {t('Download brochure', 'Unduh brosur')}
                        <Text as="span" fontSize="xs" color="fg.soft">
                          PDF · {tier.brochure.size}
                        </Text>
                      </a>
                    </Button>
                    <Text textAlign="center" fontSize="xs" mt={1}>
                      <ChakraLink
                        href={waProposal(tier)}
                        target="_blank"
                        rel="noopener noreferrer"
                        color="fg.soft"
                        textDecoration="underline"
                        py={1}
                      >
                        {t('Request a proposal', 'Minta proposal')}
                      </ChakraLink>
                    </Text>
                  </Box>
                  <Box
                    mx={{ base: 6, md: 6 }}
                    my={5}
                    borderTopWidth="2px"
                    borderStyle="dashed"
                    borderColor="border.ink"
                    opacity={0.4}
                  />
                  <Stack
                    as="ul"
                    gap={2.5}
                    listStyleType="none"
                    px={{ base: 6, md: 6 }}
                    pb={6}
                  >
                    {tier.features.map(f => (
                      <Flex
                        as="li"
                        key={f}
                        gap={2.5}
                        align="flex-start"
                        fontSize="sm"
                        lineHeight="1.5"
                      >
                        <Box
                          display="grid"
                          placeItems="center"
                          boxSize={5}
                          mt="1px"
                          borderRadius="full"
                          borderWidth="1.5px"
                          borderColor="ink"
                          flexShrink={0}
                          style={{ background: style.bg, color: style.fg }}
                        >
                          <IoCheckmark size={12} />
                        </Box>
                        {f}
                      </Flex>
                    ))}
                  </Stack>
                </Card>
              </Section>
            )
          })}
        </Grid>
        {/* hosting is not part of the package price */}
        <Card
          mt={{ base: 7, md: 8 }}
          p={{ base: 5, md: 6 }}
          bg="brand.subtle"
          borderStyle="dashed"
        >
          <Flex
            direction={{ base: 'column', md: 'row' }}
            align={{ base: 'flex-start', md: 'center' }}
            gap={{ base: 4, md: 5 }}
          >
            <Box
              display="grid"
              placeItems="center"
              boxSize={12}
              borderRadius="14px"
              borderWidth="2px"
              borderColor="border.ink"
              bg="gold"
              color="ink"
              boxShadow="chip"
              flexShrink={0}
              transform="rotate(-4deg)"
            >
              <GiServerRack size={24} />
            </Box>
            <Box flex="1">
              <Text
                fontFamily="heading"
                fontWeight="semibold"
                fontSize={{ base: 'xl', md: '2xl' }}
                lineHeight="1.2"
              >
                {t(
                  'Package prices do not include hosting & domain',
                  'Harga paket belum termasuk hosting & domain'
                )}
              </Text>
              <Text mt={1} color="fg.soft" lineHeight="1.6">
                {t(
                  'Hosting, domain, and their costs depend on what you need. We go over the details together on WhatsApp.',
                  'Pilihan hosting, domain, dan biayanya disesuaikan dengan kebutuhan Anda. Detailnya kita bahas langsung lewat chat WhatsApp.'
                )}
              </Text>
            </Box>
            <Button
              asChild
              borderRadius="full"
              flexShrink={0}
              w={{ base: 'full', md: 'auto' }}
            >
              <a href={waHosting} target="_blank" rel="noopener noreferrer">
                <IoLogoWhatsapp />{' '}
                {t('Ask about hosting', 'Tanya soal hosting')}
              </a>
            </Button>
          </Flex>
        </Card>

        {/* full comparison */}
        <Card mt={{ base: 8, md: 10 }} p={0} overflow="hidden">
          <Flex
            align="center"
            justify="space-between"
            gap={3}
            px={{ base: 5, md: 6 }}
            py={4}
            borderBottomWidth="2px"
            borderColor="border.ink"
            bg="brand.subtle"
          >
            <Text
              fontFamily="heading"
              fontWeight="semibold"
              fontSize={{ base: 'xl', md: '2xl' }}
            >
              {t('Compare packages', 'Bandingkan paket')}
            </Text>
            <Text
              fontSize="xs"
              color="fg.soft"
              display={{ base: 'block', md: 'none' }}
            >
              {t('Swipe →', 'Geser →')}
            </Text>
          </Flex>
          <Table.ScrollArea>
            <Table.Root
              size="sm"
              minW="720px"
              tableLayout="fixed"
              css={{
                '& td, & th': {
                  borderColor: 'var(--chakra-colors-border-card)',
                  whiteSpace: 'normal'
                }
              }}
            >
              <Table.Header>
                <Table.Row bg="transparent">
                  <Table.ColumnHeader
                    w={{ base: '120px', md: '160px' }}
                    position="sticky"
                    left={0}
                    bg="bg.card"
                    zIndex={1}
                    py={3}
                  />
                  {tiers.map(tier => (
                    <Table.ColumnHeader
                      key={tier.id}
                      py={3}
                      bg={tier.popular ? 'brand.subtle' : 'transparent'}
                    >
                      <TierBadge tier={tier.name} />
                    </Table.ColumnHeader>
                  ))}
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {comparison.map(row => (
                  <Table.Row key={row.label} bg="transparent">
                    <Table.Cell
                      position="sticky"
                      left={0}
                      bg="bg.card"
                      zIndex={1}
                      fontWeight="semibold"
                      fontSize="sm"
                      verticalAlign="top"
                      py={3}
                    >
                      {row.label}
                    </Table.Cell>
                    {row.values.map((v, i) => (
                      <Table.Cell
                        key={i}
                        fontSize={row.strong ? 'md' : 'sm'}
                        fontWeight={row.strong ? 'bold' : 'normal'}
                        color={v ? 'fg.page' : 'fg.soft'}
                        verticalAlign="top"
                        lineHeight="1.55"
                        py={3}
                        bg={tiers[i].popular ? 'brand.subtle' : 'transparent'}
                      >
                        {v ?? (
                          <IoRemove
                            aria-label={t('Not included', 'Tidak termasuk')}
                          />
                        )}
                      </Table.Cell>
                    ))}
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Table.ScrollArea>
        </Card>
      </Section>

      {/* ---------- Admin ---------- */}
      <Section>
        <SectionTitle chapter="V" eyebrow={t('Admin panel', 'Panel admin')}>
          {t('Edit it yourself, no coding', 'Ubah isi sendiri, tanpa coding')}
        </SectionTitle>
        <Card p={{ base: 5, md: 8 }}>
          <AdminShowcase panels={getAdminPanels(t, img)} />
        </Card>
      </Section>

      {/* ---------- Process ---------- */}
      <Section>
        <SectionTitle chapter="VI" eyebrow={t('How it works', 'Cara kerja')}>
          {t('From first chat to launch', 'Dari chat sampai online')}
        </SectionTitle>
        <Grid
          as="ol"
          listStyleType="none"
          templateColumns={{ base: '1fr', md: 'repeat(5, 1fr)' }}
          gap={{ base: 0, md: 4 }}
          position="relative"
          className="process"
        >
          {steps.map((s, i) => (
            <Section key={s.title} delay={i * 0.08} mb="0" as="li">
              <Grid
                templateColumns={{ base: '52px 1fr', md: '1fr' }}
                gap={{ base: 4, md: 4 }}
                pb={{ base: i < steps.length - 1 ? 6 : 0, md: 0 }}
                position="relative"
              >
                <Flex
                  direction="column"
                  align={{ base: 'center', md: 'flex-start' }}
                >
                  <Box
                    position="relative"
                    zIndex={1}
                    display="grid"
                    placeItems="center"
                    boxSize="52px"
                    borderRadius="full"
                    borderWidth="2px"
                    borderColor="border.ink"
                    bg={i === steps.length - 1 ? 'brand.solid' : 'bg.card'}
                    color={
                      i === steps.length - 1 ? 'brand.contrast' : 'fg.page'
                    }
                    boxShadow="chip"
                    fontFamily="heading"
                    fontStyle="italic"
                    fontWeight="semibold"
                    fontSize="2xl"
                  >
                    {i + 1}
                  </Box>
                  {i < steps.length - 1 && (
                    <Box
                      display={{ base: 'block', md: 'none' }}
                      flex="1"
                      mt={1}
                      borderLeftWidth="2px"
                      borderStyle="dashed"
                      borderColor="border.ink"
                      opacity={0.5}
                    />
                  )}
                </Flex>
                <Card p={{ base: 4, md: 5 }} h="full">
                  <Text
                    fontFamily="heading"
                    fontWeight="semibold"
                    fontSize="lg"
                    lineHeight="1.2"
                  >
                    {s.title}
                  </Text>
                  <Text fontSize="sm" color="fg.soft" mt={2} lineHeight="1.6">
                    {s.text}
                  </Text>
                </Card>
              </Grid>
            </Section>
          ))}
        </Grid>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section>
        <SectionTitle
          chapter="VII"
          eyebrow={t('Questions & answers', 'Tanya jawab')}
        >
          {t('Frequently asked', 'Yang sering ditanyakan')}
        </SectionTitle>
        <Grid
          templateColumns={{ base: '1fr', md: '4fr 8fr' }}
          gap={{ base: 5, md: 6 }}
          alignItems="start"
        >
          <Card
            p={{ base: 6, md: 7 }}
            bg="brand.subtle"
            position={{ md: 'sticky' }}
            top={{ md: '96px' }}
          >
            <Text
              fontFamily="heading"
              fontWeight="semibold"
              fontSize="2xl"
              lineHeight="1.15"
            >
              {t('Still unsure?', 'Masih ragu?')}
            </Text>
            <Text mt={2} color="fg.soft" lineHeight="1.65">
              {t(
                'Just ask. Tell me about your business and I will help you pick the package and design that fit best.',
                'Tanyakan langsung. Ceritakan bisnis Anda, saya bantu pilihkan paket dan desain yang paling pas.'
              )}
            </Text>
            <Button asChild mt={5} borderRadius="full" w="full">
              <a href={waGeneral} target="_blank" rel="noopener noreferrer">
                <IoLogoWhatsapp /> {t('Ask on WhatsApp', 'Tanya via WhatsApp')}
              </a>
            </Button>
          </Card>
          <Stack gap={3}>
            {faqs.map((f, i) => (
              <Card key={f.q} p={0} overflow="hidden">
                <details className="faq-entry" open={i === 0}>
                  <Box
                    as="summary"
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    gap={4}
                    px={{ base: 5, md: 6 }}
                    py={4}
                    cursor="pointer"
                    fontWeight="semibold"
                  >
                    {f.q}
                    <Box
                      className="faq-toggle"
                      display="grid"
                      placeItems="center"
                      boxSize={7}
                      borderRadius="full"
                      borderWidth="2px"
                      borderColor="border.ink"
                      flexShrink={0}
                      fontSize="lg"
                      lineHeight="1"
                    >
                      +
                    </Box>
                  </Box>
                  <Text
                    px={{ base: 5, md: 6 }}
                    pb={5}
                    color="fg.soft"
                    lineHeight="1.7"
                  >
                    {f.a}
                  </Text>
                </details>
              </Card>
            ))}
          </Stack>
        </Grid>
      </Section>

      {/* ---------- Final call ---------- */}
      <Section mb="0">
        <Card
          bg="dragon"
          color="#fff7f4"
          p={{ base: 6, md: 10 }}
          overflow="hidden"
        >
          <Box
            position="absolute"
            right={{ base: '-30px', md: '-10px' }}
            bottom={{ base: '-30px', md: '-40px' }}
            opacity={0.14}
            pointerEvents="none"
            aria-hidden="true"
          >
            <GiDragonHead size={220} />
          </Box>
          <Grid
            position="relative"
            templateColumns={{ base: '1fr', md: '7fr 5fr' }}
            gap={6}
            alignItems="center"
          >
            <Box>
              <Text
                fontFamily="heading"
                fontStyle="italic"
                fontSize="lg"
                opacity={0.85}
              >
                {t('Ready to go online?', 'Siap go-online?')}
              </Text>
              <Text
                fontFamily="heading"
                fontWeight="semibold"
                fontSize={{ base: '3xl', md: '5xl' }}
                lineHeight="1.02"
                letterSpacing="-0.03em"
                textWrap="balance"
              >
                {t(
                  'Your business deserves to look',
                  'Bisnis Anda layak tampil'
                )}{' '}
                <Emph
                  text={t('*this good.*', '*sekeren ini.*')}
                  color="#ffd36e"
                />
              </Text>
              <Text mt={3} opacity={0.9} maxW="46ch">
                {t(
                  'Send a message now, tell me about your business, and get a recommendation for the package that fits best.',
                  'Kirim pesan sekarang, ceritakan bisnis Anda, dan dapatkan rekomendasi paket yang paling pas.'
                )}
              </Text>
            </Box>
            <Flex
              direction="column"
              gap={3}
              align={{ base: 'stretch', md: 'flex-end' }}
            >
              <Button asChild size="xl" borderRadius="full">
                <a href={waGeneral} target="_blank" rel="noopener noreferrer">
                  <IoLogoWhatsapp />{' '}
                  {t('Chat on WhatsApp now', 'Chat WhatsApp sekarang')}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" borderRadius="full">
                <a href="#desain">
                  {t('See the 9 designs again', 'Lihat 9 desain lagi')}
                </a>
              </Button>
            </Flex>
          </Grid>
        </Card>
      </Section>

      <WhatsAppFloat href={waGeneral} />
    </Box>
  )
}
