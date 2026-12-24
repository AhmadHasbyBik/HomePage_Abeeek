import Image from 'next/image'
import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  HStack,
  Stack,
  Table,
  Text
} from '@chakra-ui/react'
import {
  IoArrowDown,
  IoCheckmark,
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
import Card from '../../components/card'
import Eyebrow from '../../components/eyebrow'
import Marquee from '../../components/marquee'
import Section from '../../components/section'
import SectionTitle from '../../components/section-title'
import AdminShowcase from '../../components/product/admin-showcase'
import CountUp from '../../components/product/count-up'
import HeroStack from '../../components/product/hero-stack'
import ThemeGallery from '../../components/product/theme-gallery'
import WhatsAppFloat from '../../components/product/whatsapp-float'
import {
  Chip,
  Emph,
  TIER_STYLE,
  TierBadge
} from '../../components/product/bits'
import { PhoneFrame, ScrollShot } from '../../components/product/frames'
import {
  WA_GENERAL,
  comparison,
  faqs,
  formatRupiah,
  img,
  promises,
  stats,
  steps,
  themes,
  tiers,
  waLink
} from '../../lib/product'

// What shows up when /product is shared on WhatsApp, Instagram, Facebook…
// The picture is a JPG because WhatsApp does not preview WebP.
const shareTitle =
  'Jasa Pembuatan Website Mulai Rp699.000 · 9 Desain Siap Pakai'
const description =
  'Website premium untuk UMKM & perusahaan: landing page, panel admin, sampai situs multi-halaman. Cepat, sempurna di HP, tombol WhatsApp, hosting cPanel biasa. Paket Basic, Pro & Enterprise (belum termasuk hosting). Konsultasi via WhatsApp.'
const shareImage = {
  url: '/images/product/og-jasa-website.jpg',
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: '9 desain website siap pakai, 3 paket, mulai Rp699.000'
}

export const metadata = {
  title: { absolute: shareTitle },
  description,
  keywords: [
    'jasa pembuatan website',
    'jasa website murah',
    'landing page',
    'website UMKM',
    'website perusahaan',
    'website company profile',
    'website dengan panel admin'
  ],
  alternates: { canonical: '/product' },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: '/product',
    siteName: 'Jasa Website Abeeek',
    title: shareTitle,
    description,
    images: [shareImage]
  },
  twitter: {
    card: 'summary_large_image',
    title: shareTitle,
    description,
    images: [shareImage]
  }
}

const byId = Object.fromEntries(themes.map(t => [t.id, t]))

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

const heroCards = ['kopi', 'pajak', 'klinik'].map(id => ({
  ...byId[id].cover,
  alt: `Contoh desain website ${byId[id].niche}`
}))

const adminPanels = [
  {
    tier: 'Pro',
    title: 'Rapi & mudah untuk orang awam',
    text: 'Ganti teks, foto, layanan, galeri, testimoni, dan FAQ sendiri. Pesan pengunjung masuk ke kotak masuk dan email.',
    features: [
      'Login dengan logo & warna brand',
      'Dasbor ringkasan & pesan terbaru',
      'Urutkan isi dengan drag-and-drop',
      'Upload gambar dengan pratinjau & crop',
      'Balas pesan via WhatsApp atau email'
    ],
    shots: [
      {
        ...img('arsitek/admin-1'),
        label: 'Dasbor',
        alt: 'Dasbor panel admin paket Pro'
      },
      {
        ...img('klinik/admin-1'),
        label: 'Dasbor klinik',
        alt: 'Dasbor panel admin klinik'
      },
      {
        ...img('arsitek/admin-login'),
        label: 'Login',
        alt: 'Halaman login panel admin Pro'
      }
    ]
  },
  {
    tier: 'Enterprise',
    title: 'Terasa seperti produk SaaS premium',
    text: 'Bukan tampilan admin bawaan. Dashboard eksekutif, CRM lead, dan pengaturan tim lengkap dalam tema brand Anda.',
    features: [
      'Dashboard grafik & sparkline lead',
      'Papan Kanban: Baru → Dihubungi → Deal',
      'Multi-user, role & log aktivitas',
      'Editor dua bahasa & media library',
      'Autentikasi dua faktor (2FA)'
    ],
    shots: [
      {
        ...img('pajak/admin-1'),
        label: 'Dashboard',
        alt: 'Dashboard eksekutif panel admin Enterprise'
      },
      {
        ...img('pajak/admin-2'),
        label: 'Kanban lead',
        alt: 'Papan Kanban prospek di panel admin Enterprise'
      },
      {
        ...img('logistik/admin-login'),
        label: 'Login',
        alt: 'Halaman login panel admin Enterprise'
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

const tierMessage = tier =>
  `Halo Abeeek, saya tertarik paket ${tier.name} (${formatRupiah(tier.price)}). Boleh dijelaskan langkah selanjutnya, termasuk pilihan hosting-nya?`

const WA_HOSTING =
  'Halo Abeeek, saya mau tanya soal hosting & domain untuk website saya. Pilihan dan biayanya bagaimana?'

export default function Product() {
  return (
    <Box lang="id">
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
            <Eyebrow mb={3}>Jasa pembuatan website</Eyebrow>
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
              Website yang bikin pelanggan berkata{' '}
              <Text as="em" fontStyle="italic" color="brand.fg">
                &ldquo;wah.&rdquo;
              </Text>
            </Heading>
            <Text
              mt={5}
              fontSize={{ base: 'md', md: 'lg' }}
              lineHeight="1.65"
              color="fg.soft"
              maxW="52ch"
            >
              Landing page dan situs perusahaan kelas studio desain: cepat,
              sempurna di HP, dan bisa dipasang di hosting cPanel biasa. Pilih
              dari 9 desain, lalu saya sesuaikan dengan bisnis Anda.
            </Text>
            <Flex gap={3} mt={7} flexWrap="wrap">
              <Button
                asChild
                size="lg"
                borderRadius="full"
                w={{ base: 'full', sm: 'auto' }}
              >
                <a
                  href={waLink(WA_GENERAL)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IoLogoWhatsapp /> Konsultasi via WhatsApp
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
                  Lihat paket <IoArrowDown />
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
              <Chip icon={GiSmartphone}>Sempurna di HP</Chip>
              <Chip icon={GiServerRack}>Hosting cPanel biasa</Chip>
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
            items={themes.map(t => ({
              name: t.niche,
              icon: NICHE_ICONS[t.id]
            }))}
          />
        </Box>
      </Section>

      {/* ---------- Why ---------- */}
      <Section>
        <SectionTitle chapter="I" eyebrow="Kenapa website ini beda">
          Bekerja untuk bisnis Anda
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
                          alt="Sembilan desain website siap pakai"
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
                          'PHP 8.2+',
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
        <SectionTitle chapter="II" eyebrow="Etalase desain">
          9 desain, siap jadi milik Anda
        </SectionTitle>
        <Text color="fg.soft" maxW="60ch" mt={-3} mb={6}>
          Klik desain untuk melihat iklan, tampilan laptop, HP, dan panel
          adminnya. Warna, logo, foto, dan isi disesuaikan dengan bisnis Anda.
        </Text>
        <ThemeGallery themes={themes} />
        <Text fontSize="xs" color="fg.soft" mt={5} textAlign="center">
          Nama usaha, angka, testimoni, dan foto di dalam demo adalah konten
          contoh fiktif, bukan klien nyata.
        </Text>
      </Section>

      {/* ---------- Up close ---------- */}
      <Section>
        <SectionTitle chapter="III" eyebrow="Lihat dari dekat">
          Satu halaman, digulir untuk Anda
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
                alt={`Halaman penuh desain website ${byId[id].niche}`}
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
                Pelanggan Anda membuka dari HP.
              </Text>
              <Text mt={3} lineHeight="1.65">
                Setiap desain dicek dari layar 360px. Tombol WhatsApp selalu
                dalam jangkauan jempol.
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
                    statusBar={byId[id].statusBar}
                    alt={`Tampilan HP desain ${byId[id].niche}`}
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
        <SectionTitle chapter="IV" eyebrow="Paket & harga">
          Pilih sesuai kebutuhan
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
                      ★ Rekomendasi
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
                        Rp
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
                        {tier.price.toLocaleString('id-ID')}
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
                      Belum termasuk hosting
                    </Text>
                    <Text fontSize="xs" color="fg.soft" mt={2}>
                      Cocok untuk {tier.fit}
                    </Text>
                    <Button
                      asChild
                      w="full"
                      mt={5}
                      borderRadius="full"
                      variant={tier.popular ? 'solid' : 'outline'}
                    >
                      <a
                        href={waLink(tierMessage(tier))}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <IoLogoWhatsapp /> Pilih {tier.name}
                      </a>
                    </Button>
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
                Harga paket belum termasuk hosting & domain
              </Text>
              <Text mt={1} color="fg.soft" lineHeight="1.6">
                Pilihan hosting, domain, dan biayanya disesuaikan dengan
                kebutuhan Anda. Detailnya kita bahas langsung lewat chat
                WhatsApp.
              </Text>
            </Box>
            <Button
              asChild
              borderRadius="full"
              flexShrink={0}
              w={{ base: 'full', md: 'auto' }}
            >
              <a
                href={waLink(WA_HOSTING)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IoLogoWhatsapp /> Tanya soal hosting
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
              Bandingkan paket
            </Text>
            <Text
              fontSize="xs"
              color="fg.soft"
              display={{ base: 'block', md: 'none' }}
            >
              Geser →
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
                  {tiers.map(t => (
                    <Table.ColumnHeader
                      key={t.id}
                      py={3}
                      bg={t.popular ? 'brand.subtle' : 'transparent'}
                    >
                      <TierBadge tier={t.name} />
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
                        {v ?? <IoRemove aria-label="Tidak termasuk" />}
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
        <SectionTitle chapter="V" eyebrow="Panel admin">
          Ubah isi sendiri, tanpa coding
        </SectionTitle>
        <Card p={{ base: 5, md: 8 }}>
          <AdminShowcase panels={adminPanels} />
        </Card>
      </Section>

      {/* ---------- Process ---------- */}
      <Section>
        <SectionTitle chapter="VI" eyebrow="Cara kerja">
          Dari chat sampai online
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
        <SectionTitle chapter="VII" eyebrow="Tanya jawab">
          Yang sering ditanyakan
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
              Masih ragu?
            </Text>
            <Text mt={2} color="fg.soft" lineHeight="1.65">
              Tanyakan langsung. Ceritakan bisnis Anda, saya bantu pilihkan
              paket dan desain yang paling pas.
            </Text>
            <Button asChild mt={5} borderRadius="full" w="full">
              <a
                href={waLink(WA_GENERAL)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IoLogoWhatsapp /> Tanya via WhatsApp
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
                Siap go-online?
              </Text>
              <Text
                fontFamily="heading"
                fontWeight="semibold"
                fontSize={{ base: '3xl', md: '5xl' }}
                lineHeight="1.02"
                letterSpacing="-0.03em"
                textWrap="balance"
              >
                Bisnis Anda layak tampil{' '}
                <Emph text="*sekeren ini.*" color="#ffd36e" />
              </Text>
              <Text mt={3} opacity={0.9} maxW="46ch">
                Kirim pesan sekarang, ceritakan bisnis Anda, dan dapatkan
                rekomendasi paket yang paling pas.
              </Text>
            </Box>
            <Flex
              direction="column"
              gap={3}
              align={{ base: 'stretch', md: 'flex-end' }}
            >
              <Button asChild size="xl" borderRadius="full">
                <a
                  href={waLink(WA_GENERAL)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IoLogoWhatsapp /> Chat WhatsApp sekarang
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" borderRadius="full">
                <a href="#desain">Lihat 9 desain lagi</a>
              </Button>
            </Flex>
          </Grid>
        </Card>
      </Section>

      <WhatsAppFloat href={waLink(WA_GENERAL)} />
    </Box>
  )
}
