import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Logo from './Logo'
import { Container } from './ui'
import { categories } from '../data/courses'
import { useLearning } from '../context/LearningContext'

export default function Footer() {
  const [email, setEmail] = useState('')
  const { notify } = useLearning()

  const subscribe = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      notify('Please enter a valid email address', 'error')
      return
    }
    notify('Thanks! You’re subscribed to the Skillora newsletter.')
    setEmail('')
  }

  return (
    <footer className="bg-navy text-slate-300">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Expert-led online courses that help ambitious people build practical, career-ready skills — at their own pace.
            </p>
            <form onSubmit={subscribe} className="mt-6 flex max-w-sm gap-2">
              <label className="sr-only" htmlFor="newsletter">
                Email address
              </label>
              <input
                id="newsletter"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="h-11 min-w-0 flex-1 rounded-lg border border-white/10 bg-white/5 px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-brand-400 focus:outline-none"
              />
              <button type="submit" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-500 text-white hover:bg-brand-600" aria-label="Subscribe">
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="text-sm font-semibold text-white">Categories</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {categories.map((c) => (
                  <li key={c.id}>
                    <Link to={`/courses?category=${c.id}`} className="hover:text-white">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Learning</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li><Link to="/courses" className="hover:text-white">All courses</Link></li>
                <li><Link to="/dashboard" className="hover:text-white">Student dashboard</Link></li>
                <li><Link to="/dashboard/courses" className="hover:text-white">My courses</Link></li>
                <li><Link to="/dashboard/saved" className="hover:text-white">Saved courses</Link></li>
                <li><Link to="/dashboard/certificates" className="hover:text-white">Certificates</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Company</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li><Link to="/#why-skillora" className="hover:text-white">Why Skillora</Link></li>
                <li><Link to="/#testimonials" className="hover:text-white">Student stories</Link></li>
                <li><Link to="/courses?sort=rating" className="hover:text-white">Top-rated courses</Link></li>
                <li><Link to="/courses?sort=price-low" className="hover:text-white">Most affordable</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Skillora Academy. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  )
}
