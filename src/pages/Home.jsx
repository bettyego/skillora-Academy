import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Clock,
  Code2,
  Infinity as InfinityIcon,
  Megaphone,
  MessagesSquare,
  Palette,
  PenTool,
  PlayCircle,
  Quote,
  Search,
  Star,
  Users,
} from 'lucide-react'
import CourseCard from '../components/CourseCard'
import { Avatar, Button, Container, SectionHeading } from '../components/ui'
import { categories, courses, getCourse, lessonCount } from '../data/courses'
import { stats, testimonials } from '../data/testimonials'
import { useLearning } from '../context/LearningContext'

const icons = { Code2, PenTool, Briefcase, Megaphone, BarChart3, Palette }
const popularSearches = ['React', 'Figma', 'SQL', 'SEO', 'Leadership']

function Hero() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const heroCourse = getCourse('modern-react-development')

  const submit = (e) => {
    e.preventDefault()
    navigate(query.trim() ? `/courses?q=${encodeURIComponent(query.trim())}` : '/courses')
  }

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
      <Container className="relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            New: 24 career-track courses added this month
          </div>
          <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-navy sm:text-6xl">
            Learn New Skills.
            <br />
            <span className="text-brand-500">Build Your Future.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Practical, expert-led courses in development, design, business, marketing and data. Learn at your own pace, build real projects and earn certificates employers recognise.
          </p>

          <form onSubmit={submit} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row" role="search">
            <label className="relative flex-1">
              <span className="sr-only">Search courses</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What do you want to learn today?"
                className="h-14 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-[15px] text-navy shadow-soft placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-100"
              />
            </label>
            <Button type="submit" as="button" size="lg" className="h-14 rounded-xl px-7">
              Search
            </Button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-slate-500">Popular:</span>
            {popularSearches.map((t) => (
              <Link key={t} to={`/courses?q=${t}`} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-600 hover:border-brand-300 hover:text-brand-600">
                {t}
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
            <Button to="/courses" variant="dark" size="lg">
              Explore Courses <ArrowRight className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {['chloe', 'marcus', 'fatima', 'priya'].map((n) => (
                  <Avatar key={n} name={n} src={`/images/people/${n}.jpg`} size={34} className="ring-2 ring-white" />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1 font-semibold text-navy">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> 4.8 average rating
                </div>
                <p className="text-slate-500">from 120,000+ learners</p>
              </div>
            </div>
          </div>
        </div>

        {/* Hero visual */}
        <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none lg:pl-10">
          <div className="relative rounded-3xl border border-slate-200 bg-white p-3 shadow-lift">
            <div className="aspect-[16/11] overflow-hidden rounded-2xl bg-slate-100">
              <img src="/images/site/hero.jpg" alt="Two students working through a coding lesson together" className="h-full w-full object-cover" />
            </div>
            <div className="flex items-center justify-between gap-4 px-3 pb-2 pt-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-500">Now learning · Web Development</p>
                <p className="mt-1 truncate font-display font-bold text-navy">Modern React Development</p>
                <p className="mt-0.5 text-sm text-slate-500">Daniel Okafor · {lessonCount(heroCourse)} lessons</p>
              </div>
              <Link to={`/courses/${heroCourse.id}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white hover:bg-brand-600" aria-label="View course">
                <PlayCircle className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-2 w-60 rounded-2xl border border-slate-200 bg-white p-4 shadow-lift sm:-left-8">
            <p className="text-xs font-medium text-slate-500">Weekly goal</p>
            <div className="mt-1 flex items-baseline justify-between">
              <p className="font-display text-lg font-bold text-navy">4h 15m</p>
              <p className="text-xs font-semibold text-emerald-600">85% done</p>
            </div>
            <div className="mt-3 flex h-12 items-end gap-1.5">
              {[40, 65, 30, 85, 55, 70, 45].map((h, i) => (
                <div key={i} className={`flex-1 rounded-sm ${i === 3 ? 'bg-brand-500' : 'bg-brand-100'}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>

          <div className="absolute -right-2 -top-5 hidden items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lift sm:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50">
              <Award className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-navy">Certificate earned</p>
              <p className="text-xs text-slate-500">UI/UX Design Masterclass</p>
            </div>
          </div>
        </div>
      </Container>

      <Container className="relative pb-14">
        <dl className="grid grid-cols-2 gap-6 border-t border-slate-200 pt-10 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-sm text-slate-500">{s.label}</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}

function FeaturedCourses() {
  const featured = courses.filter((c) => c.featured).slice(0, 4)
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Featured courses"
          title="Start with our most-loved courses"
          description="Hand-picked by our learning team for quality, depth and real-world results."
          action={
            <Button to="/courses" variant="outline">
              View all courses <ArrowRight className="h-4 w-4" />
            </Button>
          }
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </Container>
    </section>
  )
}

function Categories() {
  const counts = Object.fromEntries(categories.map((c) => [c.id, courses.filter((x) => x.category === c.id).length]))
  return (
    <section id="categories" className="border-y border-slate-200 bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Popular categories" title="Explore what you can learn" description="From your first line of code to leading a team — find the right path for your goals." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const Icon = icons[c.icon]
            return (
              <Link
                key={c.id}
                to={`/courses?category=${c.id}`}
                className="group flex items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-200 hover:shadow-soft"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 transition group-hover:bg-brand-500 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-bold text-navy">{c.name}</h3>
                  <p className="mt-0.5 text-sm text-slate-500">{c.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-navy">{counts[c.id]}</p>
                  <p className="text-xs text-slate-500">courses</p>
                </div>
              </Link>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

const reasons = [
  { icon: Users, title: 'Learn from practitioners', text: 'Every instructor is a working professional with years of real industry experience — not just teaching theory.' },
  { icon: Briefcase, title: 'Project-based learning', text: 'Each course ends with a portfolio-ready project, so you can show employers exactly what you can do.' },
  { icon: Clock, title: 'Learn on your schedule', text: 'Short, focused lessons designed to fit around work and life. Pick up exactly where you left off.' },
  { icon: Award, title: 'Recognised certificates', text: 'Earn a shareable certificate of completion for every course to add to your CV and LinkedIn profile.' },
  { icon: MessagesSquare, title: 'Supportive community', text: 'Ask questions, get feedback on your work and learn alongside thousands of motivated peers.' },
  { icon: InfinityIcon, title: 'Lifetime access', text: 'Enrol once and keep access forever, including every future update to the course content.' },
]

function WhyChoose() {
  return (
    <section id="why-skillora" className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Why choose Skillora" title="Learning designed for real outcomes" description="We focus on the skills that matter in today’s workplace and teach them the way professionals actually work." />
            <ul className="mt-8 space-y-3">
              {['Curriculum reviewed every quarter', 'Hands-on exercises in every module', '30-day money-back guarantee'].map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm font-medium text-navy">
                  <CheckCircle2 className="h-5 w-5 text-brand-500" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 aspect-[5/4] overflow-hidden rounded-2xl bg-slate-100">
              <img src="/images/site/community.jpg" alt="Learners collaborating around a table with laptops" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:col-span-8">
            {reasons.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white p-7">
                <Icon className="h-6 w-6 text-brand-500" />
                <h3 className="mt-5 font-display font-bold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-slate-200 bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading align="center" eyebrow="Student stories" title="Trusted by learners building new careers" />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-2xl border border-slate-200 bg-surface p-7">
              <Quote className="h-7 w-7 text-brand-200" />
              <div className="mt-4 flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-700">“{t.quote}”</blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-slate-200 pt-5">
                <Avatar name={t.name} src={t.photo} color={t.color} size={44} />
                <div>
                  <p className="font-semibold text-navy">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}

function CallToAction() {
  const { enrolledCourses } = useLearning()
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 sm:px-14 sm:py-16">
          <img src="/images/site/classroom.jpg" alt="" aria-hidden="true" loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
          <div className="pointer-events-none absolute inset-0 bg-navy/[0.88]" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Your next career move starts with one lesson.</h2>
              <p className="mt-4 text-lg text-slate-300">
                Join 120,000+ learners building in-demand skills with Skillora Academy. Preview any course for free before you enrol.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Button to="/courses" size="lg">
                Browse courses <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/dashboard" variant="light" size="lg">
                {enrolledCourses.length ? 'Continue learning' : 'Go to dashboard'}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCourses />
      <Categories />
      <WhyChoose />
      <Testimonials />
      <CallToAction />
    </>
  )
}
