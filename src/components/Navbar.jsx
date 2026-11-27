import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Bookmark, Menu, Search, X } from 'lucide-react'
import Logo from './Logo'
import { Avatar, Button, Container } from './ui'
import { useLearning } from '../context/LearningContext'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/courses', label: 'Courses' },
  { to: '/#categories', label: 'Categories', hash: true },
  { to: '/#why-skillora', label: 'Why Skillora', hash: true },
  { to: '/dashboard', label: 'My Learning' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [query, setQuery] = useState('')
  const { student, savedCourses } = useLearning()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname, location.hash])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const submit = (e) => {
    e.preventDefault()
    navigate(query.trim() ? `/courses?q=${encodeURIComponent(query.trim())}` : '/courses')
    setQuery('')
  }

  const linkClass = ({ isActive }, hash) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      isActive && !hash ? 'text-navy' : 'text-slate-600 hover:text-navy'
    }`

  return (
    <header className={`sticky top-0 z-40 border-b bg-white/90 backdrop-blur transition-shadow ${scrolled ? 'border-slate-200 shadow-soft' : 'border-transparent'}`}>
      <Container className="flex h-16 items-center gap-6 lg:h-[72px]">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) =>
            l.hash ? (
              <Link key={l.to} to={l.to} className={linkClass({ isActive: false }, true)}>
                {l.label}
              </Link>
            ) : (
              <NavLink key={l.to} to={l.to} end={l.end} className={(s) => linkClass(s)}>
                {l.label}
              </NavLink>
            ),
          )}
        </nav>

        <form onSubmit={submit} className="ml-auto hidden w-64 items-center xl:flex" role="search">
          <label className="relative w-full">
            <span className="sr-only">Search courses</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses"
              className="h-10 w-full rounded-lg border border-slate-200 bg-surface pl-9 pr-3 text-sm text-navy placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100"
            />
          </label>
        </form>

        <div className="ml-auto flex items-center gap-2 xl:ml-0">
          <Link
            to="/dashboard/saved"
            className="relative hidden h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-navy sm:flex"
            aria-label={`Saved courses (${savedCourses.length})`}
          >
            <Bookmark className="h-5 w-5" />
            {savedCourses.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-500 px-1 text-[10px] font-bold text-white">
                {savedCourses.length}
              </span>
            )}
          </Link>
          <Link to="/dashboard" className="hidden items-center gap-2.5 rounded-lg py-1 pl-1 pr-3 hover:bg-slate-100 sm:flex">
            <Avatar name={student.name} size={34} color="#172554" />
            <span className="text-sm font-semibold text-navy">{student.name.split(' ')[0]}</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-navy hover:bg-slate-100 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-slate-200 bg-white lg:hidden">
          <Container className="py-6">
            <form onSubmit={submit} role="search" className="mb-6">
              <label className="relative block">
                <span className="sr-only">Search courses</span>
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What do you want to learn?"
                  className="h-12 w-full rounded-lg border border-slate-200 bg-surface pl-10 pr-3 text-[15px] text-navy placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100"
                />
              </label>
            </form>
            <nav className="flex flex-col" aria-label="Mobile">
              {[...links, { to: '/dashboard/saved', label: `Saved courses (${savedCourses.length})` }].map((l) => (
                <Link key={l.to} to={l.to} className="border-b border-slate-100 py-4 text-base font-semibold text-navy">
                  {l.label}
                </Link>
              ))}
            </nav>
            <Button to="/courses" size="lg" className="mt-8 w-full">
              Explore Courses
            </Button>
          </Container>
        </div>
      )}
    </header>
  )
}
