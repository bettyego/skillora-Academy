import { Link } from 'react-router-dom'

export function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#172554" />
      <path
        d="M9 20.5c1.6 1.6 4 2.5 6.6 2.5 3.6 0 6.4-1.7 6.4-4.6 0-2.5-1.9-3.6-5.4-4.3l-1.9-.4c-1.7-.3-2.4-.8-2.4-1.7 0-1 1.1-1.7 2.9-1.7 1.7 0 3.1.6 4.2 1.6"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="23.5" cy="9" r="2.5" fill="#4361EE" />
    </svg>
  )
}

export default function Logo({ light = false, onClick }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2.5" aria-label="Skillora Academy home">
      <LogoMark />
      <span className={`font-display text-lg font-bold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>
        Skillora<span className={light ? 'text-brand-300' : 'text-brand-500'}> Academy</span>
      </span>
    </Link>
  )
}
