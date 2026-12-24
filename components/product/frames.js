import Image from 'next/image'
import { Box, Flex, Text } from '@chakra-ui/react'

// Laptop browser window with traffic lights and an address bar
export const BrowserFrame = ({
  children,
  url = 'namabisnisanda.com',
  ...props
}) => (
  <Box
    bg="bg.card"
    borderWidth="2px"
    borderColor="border.ink"
    borderRadius="16px"
    overflow="hidden"
    boxShadow="card"
    {...props}
  >
    <Flex
      align="center"
      gap={1.5}
      px={3}
      h="30px"
      borderBottomWidth="2px"
      borderColor="border.ink"
      bg="brand.subtle"
    >
      {['#ff6b5e', '#ffbe3d', '#2fc76b'].map(c => (
        <Box
          key={c}
          boxSize="9px"
          borderRadius="full"
          bg={c}
          borderWidth="1px"
          borderColor="border.ink"
        />
      ))}
      <Text
        mx="auto"
        px={3}
        py={0.5}
        fontFamily="mono"
        fontSize="2xs"
        color="fg.soft"
        bg="bg.card"
        borderRadius="full"
        borderWidth="1px"
        borderColor="border.card"
        truncate
        maxW="70%"
      >
        {url}
      </Text>
      <Box w="35px" />
    </Flex>
    {children}
  </Box>
)

// A full-page screenshot inside a browser window that scrolls by itself,
// pausing while hovered
export const ScrollShot = ({ image, alt, label, url, duration = 24 }) => (
  <BrowserFrame url={url}>
    <Box
      className="scroll-shot"
      position="relative"
      aspectRatio={4 / 5}
      overflow="hidden"
      bg="bg.card"
    >
      <Image
        src={image.src}
        alt={alt}
        width={image.width}
        height={image.height}
        sizes="(max-width: 768px) 90vw, 340px"
        style={{ animationDuration: `${duration}s` }}
      />
      {label && (
        <Box
          position="absolute"
          left={3}
          bottom={3}
          px={3}
          py={1}
          borderRadius="full"
          borderWidth="2px"
          borderColor="border.ink"
          bg="bg.card"
          boxShadow="chip"
          fontSize="xs"
          fontWeight="semibold"
        >
          {label}
        </Box>
      )}
    </Box>
  </BrowserFrame>
)

const TITANIUM =
  'linear-gradient(145deg, #e4e4e8 0%, #8d8d96 22%, #d6d6db 48%, #6f6f78 72%, #c9c9cf 100%)'

// Status-bar glyphs, drawn in currentColor
const StatusIcons = () => (
  <Box display="flex" alignItems="center" gap="1.4cqw" aria-hidden="true">
    {/* signal */}
    <svg viewBox="0 0 18 12" style={{ width: '6.4cqw', height: 'auto' }}>
      {[0, 1, 2, 3].map(i => (
        <rect
          key={i}
          x={i * 4.8}
          y={9 - i * 3}
          width="3.4"
          height={3 + i * 3}
          rx="0.8"
          fill="currentColor"
        />
      ))}
    </svg>
    {/* wi-fi */}
    <svg viewBox="0 0 16 12" style={{ width: '5.6cqw', height: 'auto' }}>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      >
        <path d="M1.4 4.4a9.4 9.4 0 0 1 13.2 0" />
        <path d="M4.2 7.2a5.4 5.4 0 0 1 7.6 0" />
      </g>
      <circle cx="8" cy="10.2" r="1.5" fill="currentColor" />
    </svg>
    {/* battery */}
    <svg viewBox="0 0 27 12" style={{ width: '8.6cqw', height: 'auto' }}>
      <rect
        x="0.6"
        y="0.6"
        width="22.8"
        height="10.8"
        rx="3.2"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />
      <rect
        x="2.4"
        y="2.4"
        width="17.6"
        height="7.2"
        rx="1.8"
        fill="currentColor"
      />
      <path d="M25 4v4a2 2 0 0 0 0-4Z" fill="currentColor" fillOpacity="0.45" />
    </svg>
  </Box>
)

// A recent iPhone holding a mobile screenshot: titanium frame with side
// buttons, thin black bezel, status bar with a Dynamic Island, a glass sheen
// and the home indicator. Sizes are in cqw (percent of the phone's own
// width), so every phone, big or small, keeps the same proportions.
export const PhoneFrame = ({
  image,
  alt,
  statusBar = { bg: '#ffffff', dark: false },
  sizes = '200px',
  ...props
}) => {
  const ink = statusBar.dark ? '#ffffff' : '#111114'
  return (
    <Box position="relative" css={{ containerType: 'inline-size' }} {...props}>
      {/* side buttons: action + volume on the left, power on the right */}
      {[
        ['left', '19cqw', '6cqw'],
        ['left', '30cqw', '11cqw'],
        ['left', '44cqw', '11cqw'],
        ['right', '34cqw', '17cqw']
      ].map(([side, top, h]) => (
        <Box
          key={side + top}
          position="absolute"
          top={top}
          {...{ [side]: '-0.9cqw' }}
          w="1.6cqw"
          h={h}
          borderRadius="1cqw"
          style={{ background: TITANIUM }}
          aria-hidden="true"
        />
      ))}

      {/* titanium band */}
      <Box
        position="relative"
        p="1.3cqw"
        borderRadius="17cqw"
        style={{
          background: TITANIUM,
          boxShadow:
            '0 2px 3px rgba(0,0,0,0.25), 0 18px 34px -14px rgba(31,23,32,0.55), 0 8px 14px -8px rgba(31,23,32,0.35)'
        }}
      >
        {/* black bezel */}
        <Box p="2.4cqw" borderRadius="15.8cqw" bg="#0a0a0c">
          {/* screen */}
          <Box
            position="relative"
            overflow="hidden"
            borderRadius="13.2cqw"
            aspectRatio={`${image.width} / ${image.height}`}
            style={{ background: statusBar.bg }}
          >
            <Image
              src={image.src}
              alt={alt}
              width={image.width}
              height={image.height}
              sizes={sizes}
              style={{
                position: 'absolute',
                top: '11.5cqw',
                left: 0,
                width: '100%',
                height: 'auto'
              }}
            />

            {/* status bar */}
            <Box
              position="absolute"
              top={0}
              insetX={0}
              h="11.5cqw"
              px="7.5cqw"
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              color={ink}
              style={{ background: statusBar.bg }}
            >
              <Box
                as="span"
                fontSize="4.4cqw"
                fontWeight="semibold"
                letterSpacing="-0.01em"
                lineHeight="1"
                pl="1cqw"
                fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Text', var(--font-sans), sans-serif"
                aria-hidden="true"
              >
                9:41
              </Box>
              <StatusIcons />
            </Box>

            {/* Dynamic Island */}
            <Box
              position="absolute"
              top="2.4cqw"
              left="50%"
              transform="translateX(-50%)"
              w="31cqw"
              h="8.8cqw"
              borderRadius="full"
              bg="#000"
              display="flex"
              alignItems="center"
              justifyContent="flex-end"
              pr="2.6cqw"
              aria-hidden="true"
            >
              {/* front camera lens */}
              <Box
                boxSize="3.6cqw"
                borderRadius="full"
                style={{
                  background:
                    'radial-gradient(circle at 35% 35%, #3b4a6b 0%, #141a2a 45%, #050608 75%)',
                  boxShadow: 'inset 0 0 0 0.4cqw #121216'
                }}
              />
            </Box>

            {/* home indicator */}
            <Box
              position="absolute"
              bottom="2.2cqw"
              left="50%"
              transform="translateX(-50%)"
              w="35cqw"
              h="1.3cqw"
              borderRadius="full"
              bg={statusBar.dark ? 'rgba(255,255,255,0.75)' : 'rgba(0,0,0,0.6)'}
              aria-hidden="true"
            />

            {/* glass sheen */}
            <Box
              position="absolute"
              inset={0}
              pointerEvents="none"
              style={{
                background:
                  'linear-gradient(118deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 28%, transparent 42%)'
              }}
              aria-hidden="true"
            />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
