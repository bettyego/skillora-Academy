import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Award, Bookmark, BookOpen, Compass, Home, LayoutDashboard, Menu, RotateCcw, X } from 'lucide-react'
import Logo from '../../components/Logo'
import { Avatar } from '../../components/ui'
import { useLearning } from '../../context/LearningContext'

const nav = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/courses', label: 'My courses', icon: BookOpen, countKey: 'enrolled' },
  { to: '/dashboard/saved', label: 'Saved courses', icon: Bookmark, countKey: 'saved' },
  { to: '/dashboard/certificates', label: 'Certificates', icon: Award, countKey: 'certs' },
]

function SidebarContent({ onNavigate }) {
  const { student, enrolledCourses, savedCourses, resetDemo } = useLearning()
  const counts = {
    enrolled: enrolledCourses.length,
    saved: savedCourses.length,
    certs: enrolledCourses.filter((x) => x.progress.percent === 100).length,
  }
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5 lg:h-[72px]">
        <Logo onClick={onNavigate} />
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Dashboard">
        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Learning</p>
        {nav.map(({ to, label, icon: Icon, end, countKey }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:bg-slate-50 hover:text-navy'}`
            }
          >
            <Icon className="h-[18px] w-[18px]" />
            <span className="flex-1">{label}</span>
            {countKey && counts[countKey] > 0 && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">{counts[countKey]}</span>}
          </NavLink>
        ))}
        <p className="px-3 pb-2 pt-6 text-xs font-semibold uppercase tracking-wider text-slate-400">Discover</p>
        <Link to="/courses" onClick={onNavigate} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-navy">
          <Compass className="h-[18px] w-[18px]" /> Browse courses
        </Link>
        <Link to="/" onClick={onNavigate} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-navy">
          <Home className="h-[18px] w-[18px]" /> Back to website
        </Link>
      </nav>

      <div className="m-3 rounded-xl border border-slate-200 bg-surface p-4">
        <p className="text-sm font-semibold text-navy">Demo mode</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">Progress is saved in this browser. Reset to restore the sample student data.</p>
        <button type="button" onClick={resetDemo} className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500 hover:text-brand-600">
          <RotateCcw className="h-3.5 w-3.5" /> Reset demo data
        </button>
      </div>

      <div className="flex items-center gap-3 border-t border-slate-200 px-5 py-4">
        <Avatar name={student.name} size={38} color="#172554" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-navy">{student.name}</p>
          <p className="truncate text-xs text-slate-500">{student.email}</p>
        </div>
      </div>
    </div>
  )
}

export default function DashboardLayout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  return (
    <div className="min-h-screen bg-surface">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200 bg-white lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur lg:hidden">
        <Logo />
        <button type="button" onClick={() => setOpen(true)} className="flex h-10 w-10 items-center justify-center rounded-lg text-navy hover:bg-slate-100" aria-label="Open dashboard menu">
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Dashboard menu">
          <div className="absolute inset-0 bg-navy-900/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85%] overflow-y-auto bg-white shadow-lift">
            <button type="button" onClick={() => setOpen(false)} className="absolute right-3 top-3 z-10 rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}

      <main className="lg:pl-64">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
