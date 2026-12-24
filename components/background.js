import { GiWyvern } from 'react-icons/gi'

// A storybook kingdom behind every page: dawn sky (or a starry night in dark
// mode), drifting clouds, a passing dragon, royal banners on wide screens and
// a castle on the hills. Pure SVG + CSS, no JavaScript.

const arch = (x, y, w = 10, h = 16) =>
  `M${x} ${y + h} v-${h - w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2} z`

const WINDOWS = [
  [505, 196],
  [505, 248],
  [925, 196],
  [925, 248],
  [660, 106],
  [770, 106],
  [715, 92],
  [668, 186],
  [762, 186],
  [560, 258],
  [612, 258],
  [828, 258],
  [870, 258]
]

const Tower = ({ x, y, w, roofTop, flag }) => {
  const cx = x + w / 2
  return (
    <g>
      <rect x={x} y={y} width={w} height={320 - y} className="castle-wall" />
      <polygon
        points={`${x - 8},${y + 2} ${cx},${roofTop} ${x + w + 8},${y + 2}`}
        className="castle-roof"
      />
      {flag && (
        <>
          <line
            x1={cx}
            y1={roofTop}
            x2={cx}
            y2={roofTop - 26}
            className="castle-pole"
          />
          <path
            d={`M${cx} ${roofTop - 26} l28 7 l-28 7 z`}
            className="castle-flag"
          />
        </>
      )}
    </g>
  )
}

const Battlements = ({ from, to, y, step = 28, size = 14 }) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, k) => (
    <rect
      key={k}
      x={from + k * step}
      y={y}
      width={size}
      height={size}
      className="castle-wall"
    />
  ))

const Cloud = ({ className }) => (
  <svg className={`cloud ${className}`} viewBox="0 0 200 80">
    <circle cx="50" cy="52" r="24" />
    <circle cx="88" cy="38" r="32" />
    <circle cx="130" cy="46" r="26" />
    <circle cx="162" cy="58" r="18" />
    <rect x="34" y="52" width="146" height="26" rx="13" />
  </svg>
)

const Banner = ({ side }) => (
  <svg className={`royal-banner royal-banner-${side}`} viewBox="0 0 80 240">
    <path d="M8 8 H72 V222 L40 196 L8 222 Z" className="banner-cloth" />
    <path
      d="M15 14 H65 V209 L40 189 L15 209 Z"
      className="banner-trim"
      fill="none"
    />
    {/* crown */}
    <path
      d="M24 96 L27 72 L35 84 L40 66 L45 84 L53 72 L56 96 Z"
      className="banner-gold"
    />
    <rect x="24" y="99" width="32" height="6" rx="2" className="banner-gold" />
    {/* diamonds */}
    <path d="M40 124 l7 11 l-7 11 l-7 -11 Z" className="banner-gold" />
    <path d="M40 156 l5 8 l-5 8 l-5 -8 Z" className="banner-gold" />
    <rect x="0" y="0" width="80" height="9" rx="4.5" className="banner-gold" />
    <circle cx="4" cy="4.5" r="6" className="banner-gold" />
    <circle cx="76" cy="4.5" r="6" className="banner-gold" />
  </svg>
)

const Background = () => (
  <div className="kingdom" aria-hidden="true">
    <div className="kingdom-sun" />
    <div className="kingdom-moon" />
    <div className="kingdom-stars" />

    <Cloud className="cloud-1" />
    <Cloud className="cloud-2" />
    <Cloud className="cloud-3" />

    <div className="kingdom-dragon">
      <GiWyvern />
    </div>

    <Banner side="left" />
    <Banner side="right" />

    {/* Three layers: hills behind, the castle, hills in front. The hills
        fill the width and may be cropped at the top on wide screens; the
        castle has its own box that always fits it whole, so its towers,
        roofs and flags never get cut off. */}
    <div className="kingdom-land">
      <svg viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice">
        <path
          className="hill-far"
          d="M0 250 C160 205 300 230 430 215 C560 200 640 178 760 190 C900 206 1000 180 1140 200 C1260 216 1360 204 1440 220 V360 H0 Z"
        />
        {/* distant watchtowers */}
        <g className="castle-far">
          <rect x="190" y="190" width="20" height="40" />
          <polygon points="185,192 200,166 215,192" />
          <rect x="1232" y="180" width="18" height="44" />
          <polygon points="1227,182 1241,156 1255,182" />
        </g>
      </svg>
      <svg viewBox="470 0 500 360" preserveAspectRatio="xMidYMax meet">
        <g transform="translate(0 40)">
          {/* curtain wall */}
          <rect
            x="520"
            y="230"
            width="400"
            height="90"
            className="castle-wall"
          />
          <Battlements from={520} to={904} y={218} step={32} size={16} />
          {/* keep */}
          <rect
            x="636"
            y="140"
            width="168"
            height="180"
            className="castle-wall"
          />
          <Battlements from={636} to={790} y={128} />
          <Tower x={646} y={92} w={38} roofTop={44} />
          <Tower x={756} y={92} w={38} roofTop={44} />
          <Tower x={700} y={64} w={40} roofTop={6} flag />
          {/* side towers */}
          <Tower x={478} y={168} w={64} roofTop={96} flag />
          <Tower x={898} y={168} w={64} roofTop={96} flag />
          {/* windows + gate */}
          {WINDOWS.map(([x, y]) => (
            <path key={`${x}-${y}`} d={arch(x, y)} className="castle-window" />
          ))}
          <path
            d="M694 320 V276 a26 26 0 0 1 52 0 V320 Z"
            className="castle-gate"
          />
        </g>
      </svg>
      <svg viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice">
        <path
          className="hill-near"
          d="M0 300 C180 272 340 312 520 302 C680 292 760 330 960 306 C1140 290 1280 280 1440 296 V360 H0 Z"
        />
        <g className="trees">
          {[
            [90, 304],
            [128, 300],
            [380, 312],
            [1080, 300],
            [1318, 294],
            [1356, 298]
          ].map(([x, y]) => (
            <polygon
              key={x}
              points={`${x - 13},${y} ${x},${y - 38} ${x + 13},${y}`}
            />
          ))}
        </g>
      </svg>
    </div>
  </div>
)

export default Background
