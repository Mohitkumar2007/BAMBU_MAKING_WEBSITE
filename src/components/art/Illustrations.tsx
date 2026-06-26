// Self-contained, brand-coloured SVG illustrations.
// These render with zero network dependency, so the site always looks complete.
import type { ReactNode } from 'react'

type ArtProps = { className?: string }

const sky = (id: string, from: string, to: string) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor={from} />
    <stop offset="1" stopColor={to} />
  </linearGradient>
)

/* ---------- Hero: layered bamboo-valley scene at dawn ---------- */
export function HeroScene({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {sky('hsky', '#3a5119', '#5c861b')}
        {sky('hhill1', '#476619', '#3a5119')}
        {sky('hhill2', '#5c861b', '#476619')}
        {sky('hsun', '#cfe6a3', '#94c244')}
      </defs>
      <rect width="1440" height="900" fill="url(#hsky)" />
      <circle cx="1080" cy="250" r="150" fill="url(#hsun)" opacity="0.55" />
      <circle cx="1080" cy="250" r="95" fill="#e6f2cf" opacity="0.5" />
      {/* far hills */}
      <path d="M0 560 Q 360 440 720 530 T 1440 500 V900 H0 Z" fill="url(#hhill2)" opacity="0.8" />
      <path d="M0 640 Q 400 540 820 620 T 1440 600 V900 H0 Z" fill="url(#hhill1)" />
      {/* bamboo stalks */}
      {[120, 175, 230, 1230, 1290, 1345].map((x, i) => (
        <g key={i} opacity={0.85}>
          <rect x={x} y={300} width="14" height="600" rx="7" fill="#3a5119" />
          {[360, 470, 580, 690].map((y) => (
            <rect key={y} x={x - 2} y={y} width="18" height="7" rx="3" fill="#314419" />
          ))}
          <path d={`M${x + 7} 330 q 60 -40 110 -10 q -70 -5 -110 35`} fill="#76a826" opacity="0.8" />
          <path d={`M${x + 7} 380 q -60 -36 -110 -6 q 70 -8 110 28`} fill="#94c244" opacity="0.75" />
        </g>
      ))}
    </svg>
  )
}

/* ---------- Structure illustrations ---------- */
function Base({ children, palette = ['#cfe6a3', '#f4f9ea'] }: { children: ReactNode; palette?: [string, string] }) {
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>{sky('bg', palette[1], palette[0])}</defs>
      <rect width="600" height="400" fill="url(#bg)" />
      <circle cx="500" cy="90" r="46" fill="#f4f9ea" opacity="0.7" />
      <path d="M0 320 Q 150 280 320 312 T 600 300 V400 H0 Z" fill="#b1d56e" opacity="0.55" />
      {children}
    </svg>
  )
}

export function CottageArt() {
  return (
    <Base>
      <g>
        <rect x="190" y="220" width="220" height="120" fill="#ece2d4" />
        <rect x="190" y="220" width="220" height="120" fill="#c0a07c" opacity="0.35" />
        <polygon points="170,222 300,140 430,222" fill="#6b4534" />
        <polygon points="190,222 300,158 410,222" fill="#85593e" />
        <rect x="280" y="270" width="40" height="70" fill="#5a3a2e" />
        <rect x="215" y="250" width="42" height="42" fill="#cfe6a3" stroke="#6b4534" strokeWidth="4" />
        <rect x="343" y="250" width="42" height="42" fill="#cfe6a3" stroke="#6b4534" strokeWidth="4" />
        <rect x="160" y="338" width="280" height="8" fill="#5a3a2e" />
      </g>
    </Base>
  )
}

export function DuplexArt() {
  return (
    <Base palette={['#b1d56e', '#e6f2cf']}>
      <g>
        <rect x="200" y="150" width="200" height="190" fill="#ece2d4" />
        <rect x="200" y="150" width="200" height="95" fill="#d8c4ab" />
        <polygon points="185,152 300,96 415,152" fill="#6b4534" />
        <rect x="225" y="175" width="46" height="46" fill="#cfe6a3" stroke="#85593e" strokeWidth="4" />
        <rect x="329" y="175" width="46" height="46" fill="#cfe6a3" stroke="#85593e" strokeWidth="4" />
        <rect x="225" y="262" width="46" height="46" fill="#94c244" stroke="#85593e" strokeWidth="4" />
        <rect x="318" y="262" width="57" height="78" fill="#5a3a2e" />
        <rect x="170" y="338" width="260" height="8" fill="#5a3a2e" />
      </g>
    </Base>
  )
}

export function TreeHouseArt() {
  return (
    <Base palette={['#94c244', '#cfe6a3']}>
      <g>
        <rect x="285" y="250" width="30" height="120" fill="#6b4534" />
        <path d="M300 70 Q 200 120 175 210 Q 300 175 300 250 Q 300 175 425 210 Q 400 120 300 70Z" fill="#5c861b" />
        <circle cx="230" cy="180" r="55" fill="#76a826" />
        <circle cx="370" cy="180" r="55" fill="#76a826" />
        <circle cx="300" cy="140" r="60" fill="#94c244" />
        <rect x="232" y="225" width="136" height="78" rx="6" fill="#ece2d4" />
        <polygon points="222,226 300,184 378,226" fill="#5a3a2e" />
        <rect x="262" y="246" width="34" height="34" fill="#cfe6a3" stroke="#6b4534" strokeWidth="4" />
        <rect x="305" y="252" width="30" height="51" fill="#6b4534" />
        <path d="M250 303 L250 360 M350 303 L350 360" stroke="#85593e" strokeWidth="7" />
        <path d="M250 318 H350 M250 335 H350" stroke="#85593e" strokeWidth="4" />
      </g>
    </Base>
  )
}

export function ElevatedArt() {
  return (
    <Base palette={['#b1d56e', '#e6f2cf']}>
      <g>
        <rect x="0" y="318" width="600" height="82" fill="#b1d56e" opacity="0.6" />
        <rect x="225" y="200" width="150" height="95" fill="#ece2d4" />
        <polygon points="208,202 300,150 392,202" fill="#6b4534" />
        <rect x="248" y="222" width="40" height="40" fill="#cfe6a3" stroke="#85593e" strokeWidth="4" />
        <rect x="312" y="222" width="40" height="40" fill="#cfe6a3" stroke="#85593e" strokeWidth="4" />
        {[245, 300, 355].map((x) => (
          <rect key={x} x={x} y="295" width="14" height="70" fill="#5a3a2e" />
        ))}
        <rect x="220" y="290" width="160" height="10" fill="#6b4534" />
        <path d="M200 365 H400" stroke="#9c6f4a" strokeWidth="6" />
      </g>
    </Base>
  )
}

export function AFrameArt() {
  return (
    <Base palette={['#94c244', '#e6f2cf']}>
      <g>
        <polygon points="300,90 420,340 180,340" fill="#6b4534" />
        <polygon points="300,130 392,340 208,340" fill="#85593e" />
        <polygon points="300,170 364,340 236,340" fill="#cfe6a3" opacity="0.95" />
        <rect x="285" y="290" width="30" height="50" fill="#5a3a2e" />
        <polygon points="300,200 330,265 270,265" fill="#94c244" stroke="#5a3a2e" strokeWidth="3" />
        <rect x="160" y="338" width="280" height="8" fill="#5a3a2e" />
      </g>
    </Base>
  )
}

/* ---------- Material illustrations ---------- */
export function BambooBoardArt() {
  return (
    <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>{sky('bb', '#5c861b', '#3a5119')}</defs>
      <rect width="600" height="360" fill="url(#bb)" />
      {[40, 110, 180, 250, 320, 390, 460, 530].map((x) => (
        <g key={x}>
          <rect x={x} y="20" width="46" height="320" rx="10" fill="#94c244" opacity="0.92" />
          <rect x={x} y="20" width="46" height="320" rx="10" fill="#76a826" opacity="0.3" />
          {[70, 150, 230, 300].map((y) => (
            <rect key={y} x={x - 3} y={y} width="52" height="9" rx="4" fill="#476619" />
          ))}
        </g>
      ))}
    </svg>
  )
}

export function PinewoodArt() {
  return (
    <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>{sky('pw', '#d8c4ab', '#ac8259')}</defs>
      <rect width="600" height="360" fill="url(#pw)" />
      {[0, 72, 144, 216, 288].map((y, i) => (
        <g key={y}>
          <rect x="0" y={y} width="600" height="70" fill={i % 2 ? '#c0a07c' : '#d8c4ab'} />
          <path d={`M0 ${y + 35} Q 150 ${y + 20} 300 ${y + 38} T 600 ${y + 32}`} stroke="#9c6f4a" strokeWidth="3" fill="none" opacity="0.6" />
          <path d={`M0 ${y + 52} Q 200 ${y + 60} 400 ${y + 48} T 600 ${y + 54}`} stroke="#85593e" strokeWidth="2" fill="none" opacity="0.4" />
          <ellipse cx={120 + i * 90} cy={y + 35} rx="10" ry="22" fill="none" stroke="#9c6f4a" strokeWidth="2.5" opacity="0.5" />
        </g>
      ))}
    </svg>
  )
}

/* ---------- About: craft scene ---------- */
export function CraftArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 600 750" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {sky('csky', '#e6f2cf', '#cfe6a3')}
        {sky('cground', '#b1d56e', '#94c244')}
      </defs>
      <rect width="600" height="750" fill="url(#csky)" />
      <circle cx="470" cy="150" r="90" fill="#f4f9ea" opacity="0.7" />
      <path d="M0 470 Q 300 400 600 470 V750 H0 Z" fill="url(#cground)" />
      {/* big bamboo grove */}
      {[60, 95, 130, 470, 510, 550].map((x, i) => (
        <g key={i}>
          <rect x={x} y={120} width="20" height="630" rx="10" fill={i < 3 ? '#476619' : '#3a5119'} />
          {[200, 300, 400, 500, 600].map((y) => (
            <rect key={y} x={x - 3} y={y} width="26" height="10" rx="4" fill="#314419" />
          ))}
          <path d={`M${x + 10} 150 q 70 -44 130 -8 q -82 -6 -130 42`} fill="#76a826" />
        </g>
      ))}
      {/* cottage being built */}
      <g transform="translate(190 380)">
        <rect x="0" y="120" width="230" height="170" fill="#ece2d4" />
        <rect x="0" y="120" width="230" height="170" fill="#c0a07c" opacity="0.3" />
        <polygon points="-22,122 115,30 252,122" fill="#6b4534" />
        <polygon points="0,122 115,52 230,122" fill="#85593e" />
        <rect x="92" y="200" width="46" height="90" fill="#5a3a2e" />
        <rect x="28" y="160" width="48" height="48" fill="#cfe6a3" stroke="#6b4534" strokeWidth="5" />
        <rect x="154" y="160" width="48" height="48" fill="#cfe6a3" stroke="#6b4534" strokeWidth="5" />
        {/* scaffold */}
        <path d="M-15 60 V300 M245 60 V300 M-15 130 H245 M-15 210 H245" stroke="#9c6f4a" strokeWidth="6" opacity="0.65" />
      </g>
    </svg>
  )
}
