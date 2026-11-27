import { useState } from 'react'
import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
}

const variants = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600 shadow-sm',
  dark: 'bg-navy text-white hover:bg-navy-900 shadow-sm',
  outline: 'border border-slate-200 bg-white text-navy hover:border-slate-300 hover:bg-slate-50',
  ghost: 'text-navy hover:bg-slate-100',
  light: 'bg-white text-navy hover:bg-slate-100 shadow-sm',
}
const sizes = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[15px]',
}

export function Button({ as, to, variant = 'primary', size = 'md', className = '', children, ...props }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`
  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    )
  }
  const Comp = as || 'button'
  return (
    <Comp className={cls} {...(Comp === 'button' ? { type: 'button' } : {})} {...props}>
      {children}
    </Comp>
  )
}

export function Rating({ value, reviews, size = 'sm' }) {
  const star = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  return (
    <div className="flex items-center gap-1.5">
      <span className={`font-semibold text-amber-600 ${size === 'sm' ? 'text-sm' : 'text-base'}`}>{value.toFixed(1)}</span>
      <div className="flex" aria-label={`Rated ${value} out of 5`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} className={`${star} ${i <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}`} />
        ))}
      </div>
      {reviews != null && <span className="text-xs text-slate-500">({reviews.toLocaleString('en-GB')})</span>}
    </div>
  )
}

export function Avatar({ name, src, color = '#4361EE', size = 40, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`shrink-0 rounded-full bg-slate-200 object-cover ${className}`}
        style={{ width: size, height: size }}
      />
    )
  }
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white ${className}`}
      style={{ width: size, height: size, backgroundColor: color, fontSize: size * 0.38 }}
      aria-hidden="true"
    >
      {initials}
    </span>
  )
}

export function ProgressBar({ value, className = '' }) {
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-slate-100 ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-brand-500 transition-all duration-500" style={{ width: `${value}%` }} />
    </div>
  )
}

export function SectionHeading({ eyebrow, title, description, align = 'left', action }) {
  return (
    <div className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${align === 'center' ? 'text-center sm:flex-col sm:items-center' : ''}`}>
      <div className={align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-500">{eyebrow}</p>}
        <h2 className="font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-base leading-relaxed text-slate-600">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function Badge({ children, tone = 'blue' }) {
  const tones = {
    blue: 'bg-brand-50 text-brand-600',
    amber: 'bg-amber-50 text-amber-700',
    green: 'bg-emerald-50 text-emerald-700',
    slate: 'bg-slate-100 text-slate-700',
  }
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>
}
