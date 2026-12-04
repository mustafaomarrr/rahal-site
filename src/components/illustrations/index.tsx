/**
 * Rahal illustration system (V2 §6.2): flat, brand colours only, consistent 2px forest strokes
 * (non-scaling), volt / mint / paper fills, no gradients, no shadows, no text.
 * Decorative by default (aria-hidden). Pass `title` to expose one as an image.
 * Usable both in Astro (static HTML, zero JS) and inside React islands (animated).
 */
import type { ReactNode, SVGProps } from 'react'

type IllProps = Omit<SVGProps<SVGSVGElement>, 'title'> & { title?: string }

const S = { stroke: 'var(--color-forest)', strokeWidth: 2, vectorEffect: 'non-scaling-stroke' as const, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
const F = { volt: 'var(--color-volt)', mint: 'var(--color-mint)', paper: 'var(--color-paper)', forest: 'var(--color-forest)' }

function Svg({ viewBox, title, children, ...rest }: IllProps & { viewBox: string; children: ReactNode }) {
  return (
    <svg viewBox={viewBox} fill="none" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title} focusable="false" {...rest}>
      {children}
    </svg>
  )
}

/** Side-view airliner, nose pointing to the start of the line in LTR (mirror for RTL with a class). */
export function Plane(p: IllProps) {
  return (
    <Svg viewBox="0 0 200 110" {...p}>
      <path d="M18 62 L40 62 L28 30 L44 30 L72 62 L150 62 C170 62 186 66 190 72 C186 78 170 82 150 82 L40 82 C28 82 18 76 18 70 Z" fill={F.paper} {...S} />
      <path d="M96 82 L70 104 L86 104 L124 82 Z" fill={F.volt} {...S} />
      <path d="M96 62 L76 44 L90 44 L118 62 Z" fill={F.mint} {...S} />
      <path d="M150 62 C170 62 186 66 190 72 L168 72 C164 66 158 63 150 62 Z" fill={F.forest} {...S} />
      {[84, 98, 112, 126, 140].map((x) => (
        <rect key={x} x={x} y={67} width={7} height={6} rx={2} fill={F.mint} {...S} />
      ))}
      <path d="M28 30 L44 30 L56 46 L36 46 Z" fill={F.volt} {...S} />
    </Svg>
  )
}

/** Closed passport with a globe emblem. */
export function Passport(p: IllProps) {
  return (
    <Svg viewBox="0 0 140 180" {...p}>
      <rect x={18} y={10} width={104} height={160} rx={12} fill={F.forest} {...S} />
      <rect x={26} y={18} width={88} height={144} rx={8} fill="none" stroke="var(--color-volt)" strokeWidth={2} vectorEffect="non-scaling-stroke" strokeDasharray="2 5" />
      <circle cx={70} cy={78} r={26} fill={F.volt} {...S} />
      <path d="M44 78 H96 M70 52 C58 64 58 92 70 104 M70 52 C82 64 82 92 70 104" {...S} />
      <rect x={44} y={122} width={52} height={6} rx={3} fill={F.mint} />
      <rect x={52} y={136} width={36} height={6} rx={3} fill={F.mint} />
    </Svg>
  )
}

/** Boarding pass with stub notches, barcode and a route. The ownable ticket shape. */
export function BoardingPass(p: IllProps) {
  return (
    <Svg viewBox="0 0 240 120" {...p}>
      <path d="M12 10 H168 A10 10 0 0 0 188 10 H228 V110 H188 A10 10 0 0 0 168 110 H12 Z" fill={F.paper} {...S} />
      <path d="M178 22 V98" stroke="var(--color-forest)" strokeWidth={2} vectorEffect="non-scaling-stroke" strokeDasharray="3 5" />
      <rect x={28} y={26} width={34} height={8} rx={4} fill={F.mint} />
      <rect x={112} y={26} width={34} height={8} rx={4} fill={F.mint} />
      <path d="M30 62 H144" stroke="var(--color-forest)" strokeWidth={2} vectorEffect="non-scaling-stroke" strokeDasharray="2 6" strokeLinecap="round" />
      <circle cx={30} cy={62} r={6} fill={F.volt} {...S} />
      <circle cx={144} cy={62} r={6} fill={F.forest} {...S} />
      <path d="M82 54 l14 8 -14 8 3 -8 z" fill={F.forest} />
      <rect x={28} y={84} width={60} height={8} rx={4} fill={F.mint} />
      {[194, 199, 202, 207, 210, 214, 219].map((x, i) => (
        <rect key={x} x={x} y={30} width={i % 3 === 0 ? 3 : 2} height={60} fill={F.forest} />
      ))}
    </Svg>
  )
}

/** Hard-shell suitcase on wheels. */
export function Suitcase(p: IllProps) {
  return (
    <Svg viewBox="0 0 140 180" {...p}>
      <path d="M52 34 V18 C52 13 56 10 60 10 H80 C84 10 88 13 88 18 V34" {...S} />
      <rect x={22} y={34} width={96} height={122} rx={16} fill={F.volt} {...S} />
      <path d="M50 46 V144 M90 46 V144" {...S} />
      <rect x={30} y={60} width={80} height={10} rx={5} fill={F.mint} {...S} />
      <circle cx={40} cy={166} r={8} fill={F.paper} {...S} />
      <circle cx={100} cy={166} r={8} fill={F.paper} {...S} />
    </Svg>
  )
}

/** Physical SIM card with its chip. */
export function SimCard(p: IllProps) {
  return (
    <Svg viewBox="0 0 140 180" {...p}>
      <path d="M20 14 H92 L120 42 V166 H20 Z" fill={F.paper} {...S} />
      <rect x={38} y={70} width={64} height={70} rx={10} fill={F.volt} {...S} />
      <path d="M38 93 H60 M38 117 H60 M80 93 H102 M80 117 H102 M70 70 V140" {...S} />
    </Svg>
  )
}

/** A stylised QR code (not scannable; the real QR is generated in the handoff sheet). */
export function QrMark(p: IllProps) {
  // Data modules only between the eyes and in the lower-right quadrant (9px grid).
  const cells = [
    [60, 18], [72, 30], [60, 42], [18, 60], [30, 72], [42, 60], [60, 60], [72, 60], [60, 72], [84, 72],
    [108, 60], [96, 66], [72, 84], [60, 96], [72, 108], [60, 120], [84, 96], [120, 72],
  ]
  const eye = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={36} height={36} rx={6} fill={F.paper} {...S} />
      <rect x={x + 10} y={y + 10} width={16} height={16} rx={3} fill={F.forest} />
    </g>
  )
  return (
    <Svg viewBox="0 0 140 140" {...p}>
      <rect x={6} y={6} width={128} height={128} rx={14} fill={F.mint} {...S} />
      {eye(16, 16)}
      {eye(88, 16)}
      {eye(16, 88)}
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={9} height={9} rx={2} fill={F.forest} />
      ))}
      <rect x={92} y={92} width={30} height={30} rx={5} fill={F.volt} {...S} />
    </Svg>
  )
}

/** Phone outline (flat, forest outline, no shadow). Children render on the screen. */
export function Phone({ children, ...p }: IllProps & { children?: ReactNode }) {
  return (
    <Svg viewBox="0 0 120 220" {...p}>
      <rect x={6} y={4} width={108} height={212} rx={20} fill={F.paper} {...S} />
      <rect x={14} y={14} width={92} height={192} rx={13} fill={F.mint} />
      <rect x={44} y={18} width={32} height={8} rx={4} fill={F.forest} />
      {children}
    </Svg>
  )
}

/** Wallet with banknotes peeking out (IQD payments). */
export function Wallet(p: IllProps) {
  return (
    <Svg viewBox="0 0 180 140" {...p}>
      <rect x={34} y={14} width={110} height={56} rx={6} fill={F.mint} {...S} transform="rotate(-8 89 42)" />
      <rect x={44} y={22} width={110} height={56} rx={6} fill={F.paper} {...S} transform="rotate(4 99 50)" />
      <circle cx={99} cy={50} r={12} fill={F.volt} {...S} transform="rotate(4 99 50)" />
      <rect x={14} y={50} width={152} height={80} rx={14} fill={F.forest} {...S} />
      <path d="M120 74 H166 V106 H120 C112 106 106 100 106 90 C106 80 112 74 120 74 Z" fill={F.volt} {...S} />
      <circle cx={124} cy={90} r={5} fill={F.forest} />
    </Svg>
  )
}

/** Payment card with chip and contactless waves (Qi Card / Mastercard, generic). */
export function PayCard(p: IllProps) {
  return (
    <Svg viewBox="0 0 200 130" {...p}>
      <rect x={8} y={8} width={184} height={114} rx={14} fill={F.volt} {...S} />
      <rect x={28} y={40} width={34} height={26} rx={5} fill={F.mint} {...S} />
      <path d="M28 53 H62 M45 40 V66" {...S} />
      <path d="M150 40 C156 46 156 58 150 64 M160 34 C170 44 170 60 160 70" {...S} />
      <rect x={28} y={88} width={90} height={9} rx={4.5} fill={F.forest} />
      <circle cx={158} cy={96} r={11} fill={F.paper} {...S} />
      <circle cx={172} cy={96} r={11} fill={F.forest} {...S} />
    </Svg>
  )
}

/** Calendar page with one highlighted day. */
export function Calendar(p: IllProps) {
  return (
    <Svg viewBox="0 0 160 160" {...p}>
      <rect x={14} y={24} width={132} height={122} rx={14} fill={F.paper} {...S} />
      <path d="M14 56 H146" {...S} />
      <rect x={14} y={24} width={132} height={32} rx={14} fill={F.forest} {...S} />
      <path d="M48 14 V34 M112 14 V34" {...S} />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <rect key={`${r}${c}`} x={28 + c * 22} y={68 + r * 18} width={14} height={10} rx={3} fill={r === 1 && c === 3 ? F.volt : F.mint} {...(r === 1 && c === 3 ? S : {})} />
        )),
      )}
    </Svg>
  )
}

/** Map pin. */
export function MapPin(p: IllProps) {
  return (
    <Svg viewBox="0 0 100 130" {...p}>
      <path d="M50 122 C50 122 12 78 12 50 C12 28 29 10 50 10 C71 10 88 28 88 50 C88 78 50 122 50 122 Z" fill={F.volt} {...S} />
      <circle cx={50} cy={50} r={15} fill={F.paper} {...S} />
    </Svg>
  )
}

/** Iraqi date palm. */
export function Palm(p: IllProps) {
  return (
    <Svg viewBox="0 0 140 200" {...p}>
      <path d="M66 190 C64 150 66 110 72 70 L80 70 C76 110 76 150 80 190 Z" fill={F.paper} {...S} />
      {[96, 116, 136, 156, 176].map((y) => (
        <path key={y} d={`M${67 - (190 - y) * 0.03} ${y} L${79 - (190 - y) * 0.01} ${y - 6}`} {...S} />
      ))}
      <path d="M76 70 C60 50 34 46 14 58 C34 56 52 60 66 72 Z" fill={F.volt} {...S} />
      <path d="M76 70 C92 48 118 46 132 60 C114 56 96 60 84 72 Z" fill={F.volt} {...S} />
      <path d="M76 70 C70 44 52 26 30 22 C48 34 60 50 68 70 Z" fill={F.mint} {...S} />
      <path d="M76 70 C84 42 102 26 124 24 C106 36 92 52 84 70 Z" fill={F.mint} {...S} />
      <path d="M76 70 C76 46 80 26 92 10 C88 30 86 50 82 70 Z" fill={F.volt} {...S} />
      <circle cx={70} cy={82} r={5} fill={F.forest} />
      <circle cx={82} cy={84} r={5} fill={F.forest} />
    </Svg>
  )
}

/** Baghdad skyline band: dome and minaret, Baghdad Tower, palms. Wide strip. */
export function BaghdadSkyline(p: IllProps) {
  return (
    <Svg viewBox="0 0 480 140" preserveAspectRatio="xMidYMax meet" {...p}>
      <path d="M0 132 H480" {...S} />
      {/* palm */}
      <path d="M30 132 C29 112 30 96 33 82 L37 82 C35 96 35 112 37 132 Z" fill={F.paper} {...S} />
      <path d="M35 82 C26 72 14 72 6 78 C16 78 24 80 31 86 Z M35 82 C44 70 58 70 66 78 C56 77 46 79 39 86 Z M35 82 C33 70 26 62 16 60 C26 66 30 74 32 84 Z" fill={F.volt} {...S} />
      {/* mosque: dome + base + minaret */}
      <rect x={92} y={96} width={92} height={36} fill={F.mint} {...S} />
      <path d="M104 96 C104 70 120 56 138 52 C156 56 172 70 172 96 Z" fill={F.volt} {...S} />
      <path d="M138 52 V40" {...S} />
      <circle cx={138} cy={37} r={3} fill={F.forest} />
      <path d="M124 132 V112 C124 106 130 102 138 102 C146 102 152 106 152 112 V132" fill={F.forest} {...S} />
      <rect x={196} y={56} width={14} height={76} fill={F.paper} {...S} />
      <path d="M192 56 H214 L203 40 Z" fill={F.volt} {...S} />
      <path d="M194 76 H212" {...S} />
      {/* Baghdad Tower */}
      <path d="M268 132 L272 60 H282 L286 132 Z" fill={F.paper} {...S} />
      <rect x={262} y={44} width={30} height={18} rx={9} fill={F.forest} {...S} />
      <path d="M277 44 V16" {...S} />
      {/* blocks */}
      <rect x={306} y={88} width={40} height={44} fill={F.mint} {...S} />
      <rect x={350} y={70} width={34} height={62} fill={F.paper} {...S} />
      <path d="M358 84 H376 M358 98 H376 M358 112 H376" {...S} />
      {/* palm 2 */}
      <path d="M430 132 C429 116 430 102 433 90 L437 90 C435 102 435 116 437 132 Z" fill={F.paper} {...S} />
      <path d="M435 90 C426 80 414 80 406 86 C416 86 424 88 431 94 Z M435 90 C444 78 458 78 466 86 C456 85 446 87 439 94 Z M435 90 C433 78 426 70 416 68 C426 74 430 82 432 92 Z" fill={F.volt} {...S} />
    </Svg>
  )
}

/** Shield with a tick (secure payment, data protection). */
export function ShieldCheck(p: IllProps) {
  return (
    <Svg viewBox="0 0 140 160" {...p}>
      <path d="M70 10 L124 30 V74 C124 112 98 138 70 150 C42 138 16 112 16 74 V30 Z" fill={F.mint} {...S} />
      <path d="M70 24 L110 39 V74 C110 103 92 124 70 134 Z" fill={F.volt} />
      <path d="M46 78 L64 96 L98 60" {...S} strokeWidth={3} />
    </Svg>
  )
}

/** Two speech bubbles (support in the app and on WhatsApp). */
export function Chat(p: IllProps) {
  return (
    <Svg viewBox="0 0 180 150" {...p}>
      <path d="M24 20 H112 C118 20 122 24 122 30 V82 C122 88 118 92 112 92 H52 L28 112 V92 H24 C18 92 14 88 14 82 V30 C14 24 18 20 24 20 Z" fill={F.paper} {...S} />
      <path d="M32 44 H102 M32 64 H84" {...S} />
      <path d="M70 70 H156 C162 70 166 74 166 80 V118 C166 124 162 128 156 128 H150 V144 L130 128 H80 C74 128 70 124 70 118 Z" fill={F.volt} {...S} />
      <circle cx={96} cy={99} r={4} fill={F.forest} />
      <circle cx={118} cy={99} r={4} fill={F.forest} />
      <circle cx={140} cy={99} r={4} fill={F.forest} />
    </Svg>
  )
}

/** Globe with a route arc. */
export function GlobeRoute(p: IllProps) {
  return (
    <Svg viewBox="0 0 160 160" {...p}>
      <circle cx={80} cy={80} r={62} fill={F.mint} {...S} />
      <path d="M18 80 H142 M80 18 C56 44 56 116 80 142 M80 18 C104 44 104 116 80 142 M28 50 H132 M28 110 H132" {...S} />
      <path d="M40 106 C60 40 110 36 128 58" stroke="var(--color-forest)" strokeWidth={3} vectorEffect="non-scaling-stroke" strokeDasharray="4 6" strokeLinecap="round" />
      <circle cx={40} cy={106} r={7} fill={F.volt} {...S} />
      <circle cx={128} cy={58} r={7} fill={F.forest} {...S} />
    </Svg>
  )
}

/** Signal bars + data meter (eSIM connected on landing). */
export function Signal(p: IllProps) {
  return (
    <Svg viewBox="0 0 140 120" {...p}>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={16 + i * 28} y={86 - i * 22} width={20} height={20 + i * 22} rx={4} fill={i < 3 ? F.volt : F.mint} {...S} />
      ))}
    </Svg>
  )
}
