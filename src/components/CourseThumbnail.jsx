import { useState } from 'react'

/**
 * Illustrated course artwork rendered as inline SVG — one composition per category,
 * tinted with each course's theme. No external images, so nothing can break.
 */
function WebDev({ a, ink }) {
  return (
    <g>
      <rect x="70" y="40" width="260" height="150" rx="12" fill="#fff" />
      <rect x="70" y="40" width="260" height="28" rx="12" fill={ink} />
      <rect x="70" y="56" width="260" height="12" fill={ink} />
      <circle cx="88" cy="54" r="4" fill="#FF6B6B" />
      <circle cx="102" cy="54" r="4" fill="#FFD43B" />
      <circle cx="116" cy="54" r="4" fill="#51CF66" />
      <rect x="90" y="86" width="44" height="7" rx="3.5" fill={a} />
      <rect x="140" y="86" width="70" height="7" rx="3.5" fill={ink} opacity=".25" />
      <rect x="106" y="102" width="60" height="7" rx="3.5" fill={ink} opacity=".25" />
      <rect x="172" y="102" width="40" height="7" rx="3.5" fill={a} opacity=".55" />
      <rect x="106" y="118" width="90" height="7" rx="3.5" fill={ink} opacity=".25" />
      <rect x="122" y="134" width="50" height="7" rx="3.5" fill={a} />
      <rect x="178" y="134" width="56" height="7" rx="3.5" fill={ink} opacity=".25" />
      <rect x="106" y="150" width="70" height="7" rx="3.5" fill={ink} opacity=".25" />
      <rect x="90" y="166" width="30" height="7" rx="3.5" fill={a} />
      <rect x="252" y="84" width="60" height="60" rx="10" fill={a} opacity=".12" />
      <path d="M272 104 l-8 10 8 10 M292 104 l8 10 -8 10" stroke={a} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="252" y="152" width="60" height="22" rx="6" fill={a} />
    </g>
  )
}

function UiUx({ a, ink }) {
  return (
    <g>
      <rect x="92" y="28" width="96" height="170" rx="16" fill={ink} />
      <rect x="99" y="36" width="82" height="154" rx="11" fill="#fff" />
      <rect x="108" y="48" width="64" height="40" rx="6" fill={a} opacity=".18" />
      <circle cx="140" cy="68" r="10" fill={a} />
      <rect x="108" y="98" width="50" height="6" rx="3" fill={ink} opacity=".7" />
      <rect x="108" y="110" width="64" height="5" rx="2.5" fill={ink} opacity=".2" />
      <rect x="108" y="120" width="40" height="5" rx="2.5" fill={ink} opacity=".2" />
      <rect x="108" y="164" width="64" height="16" rx="8" fill={a} />
      <rect x="212" y="52" width="112" height="64" rx="10" fill="#fff" />
      <rect x="224" y="64" width="28" height="28" rx="6" fill={a} opacity=".25" />
      <rect x="260" y="68" width="52" height="6" rx="3" fill={ink} opacity=".6" />
      <rect x="260" y="80" width="36" height="5" rx="2.5" fill={ink} opacity=".2" />
      <rect x="224" y="100" width="88" height="5" rx="2.5" fill={ink} opacity=".15" />
      <rect x="212" y="128" width="112" height="52" rx="10" fill="none" stroke={ink} strokeOpacity=".35" strokeWidth="2" strokeDasharray="6 5" />
      <path d="M300 160 l10 26 4-10 10-4z" fill={ink} />
    </g>
  )
}

function Business({ a, ink }) {
  return (
    <g>
      <rect x="80" y="36" width="240" height="140" rx="10" fill="#fff" />
      <rect x="196" y="176" width="8" height="26" fill={ink} opacity=".6" />
      <rect x="160" y="200" width="80" height="6" rx="3" fill={ink} opacity=".6" />
      <rect x="98" y="54" width="80" height="8" rx="4" fill={ink} opacity=".75" />
      <rect x="98" y="68" width="50" height="6" rx="3" fill={ink} opacity=".2" />
      <path d="M100 152 L140 126 L172 136 L212 100 L250 110 L298 70" fill="none" stroke={a} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="298" cy="70" r="7" fill={a} />
      <path d="M100 152 L140 126 L172 136 L212 100 L250 110 L298 70 L298 160 L100 160 Z" fill={a} opacity=".1" />
      <rect x="236" y="52" width="66" height="24" rx="12" fill={ink} />
      <rect x="248" y="61" width="42" height="6" rx="3" fill="#fff" />
    </g>
  )
}

function Marketing({ a, ink }) {
  return (
    <g>
      <path d="M96 50 H232 L196 104 V168 L132 188 V104 Z" fill="#fff" />
      <path d="M96 50 H232 L214 77 H114 Z" fill={a} />
      <path d="M114 77 H214 L196 104 H132 Z" fill={a} opacity=".55" />
      <rect x="132" y="104" width="64" height="30" fill={a} opacity=".25" />
      <circle cx="282" cy="112" r="56" fill="#fff" />
      <circle cx="282" cy="112" r="40" fill="none" stroke={a} strokeWidth="8" opacity=".35" />
      <circle cx="282" cy="112" r="22" fill="none" stroke={a} strokeWidth="8" opacity=".7" />
      <circle cx="282" cy="112" r="7" fill={ink} />
      <path d="M282 112 L330 64" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M322 56 l14 -4 -4 14 z" fill={ink} />
    </g>
  )
}

function Data({ a, ink }) {
  const bars = [52, 84, 66, 112, 94, 128]
  return (
    <g>
      <rect x="70" y="34" width="260" height="160" rx="12" fill="#fff" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="92" y={60 + i * 32} width="216" height="1.5" fill={ink} opacity=".1" />
      ))}
      {bars.map((h, i) => (
        <rect key={i} x={100 + i * 35} y={172 - h} width="20" height={h} rx="4" fill={a} opacity={i === 5 ? 1 : 0.35 + i * 0.09} />
      ))}
      <path d="M110 120 L145 98 L180 108 L215 72 L250 82 L285 50" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[[110, 120], [145, 98], [180, 108], [215, 72], [250, 82], [285, 50]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4.5" fill="#fff" stroke={ink} strokeWidth="2.5" />
      ))}
    </g>
  )
}

function Graphic({ a, ink }) {
  return (
    <g>
      <circle cx="150" cy="112" r="62" fill={a} opacity=".9" />
      <rect x="168" y="70" width="110" height="110" rx="14" fill="#fff" opacity=".92" />
      <path d="M232 52 L292 156 L172 156 Z" fill={ink} opacity=".85" />
      <path d="M96 190 C150 120, 230 220, 314 132" fill="none" stroke={ink} strokeWidth="2.5" />
      <rect x="90" y="184" width="12" height="12" fill="#fff" stroke={ink} strokeWidth="2.5" />
      <rect x="308" y="126" width="12" height="12" fill="#fff" stroke={ink} strokeWidth="2.5" />
      <circle cx="150" cy="120" r="4" fill={ink} />
      <path d="M150 120 L118 98 M150 120 L182 142" stroke={ink} strokeWidth="1.5" />
      <circle cx="118" cy="98" r="4" fill="#fff" stroke={ink} strokeWidth="2" />
      <circle cx="182" cy="142" r="4" fill="#fff" stroke={ink} strokeWidth="2" />
    </g>
  )
}

const art = {
  'web-development': WebDev,
  'ui-ux-design': UiUx,
  business: Business,
  'digital-marketing': Marketing,
  'data-analytics': Data,
  'graphic-design': Graphic,
}

/** Course photo (public/images/courses/<id>.jpg); falls back to the illustrated artwork if it fails to load. */
export default function CourseThumbnail({ course, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <CourseArt course={course} className={className} />
  return (
    <img
      src={`/images/courses/${course.id}.jpg`}
      alt={`${course.title} course`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`block h-full w-full object-cover ${className}`}
      style={{ backgroundColor: course.theme.bg }}
    />
  )
}

export function CourseArt({ course, className = '' }) {
  const Art = art[course.category] || WebDev
  const { bg, accent, ink } = course.theme
  return (
    <svg viewBox="0 0 400 225" className={`block h-full w-full ${className}`} role="img" aria-label={`${course.title} course artwork`} preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="225" fill={bg} />
      <circle cx="360" cy="20" r="70" fill={accent} opacity=".08" />
      <circle cx="30" cy="210" r="56" fill={ink} opacity=".05" />
      <Art a={accent} ink={ink} />
    </svg>
  )
}
