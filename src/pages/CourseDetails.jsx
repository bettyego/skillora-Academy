import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Award,
  BarChart2,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  FileText,
  Globe,
  Infinity as InfinityIcon,
  Lock,
  PlayCircle,
  Smartphone,
  Star,
  Users,
} from 'lucide-react'
import CourseCard from '../components/CourseCard'
import CourseThumbnail from '../components/CourseThumbnail'
import EnrollButton from '../components/EnrollButton'
import { Avatar, Badge, Button, Container, ProgressBar } from '../components/ui'
import { useLearning } from '../context/LearningContext'
import { courses, formatDuration, formatNumber, getCategory, getCourse, getInstructor, lessonCount, totalMinutes } from '../data/courses'

export default function CourseDetails() {
  const { courseId } = useParams()
  const course = getCourse(courseId)
  const { touch } = useLearning()

  useEffect(() => {
    if (course) {
      touch(course.id)
      document.title = `${course.title} — Skillora Academy`
    }
    return () => {
      document.title = 'Skillora Academy — Learn New Skills. Build Your Future.'
    }
  }, [course, touch])

  if (!course) {
    return (
      <Container className="py-28 text-center">
        <h1 className="font-display text-3xl font-bold text-navy">Course not found</h1>
        <p className="mt-3 text-slate-600">The course you’re looking for doesn’t exist or may have been moved.</p>
        <Button to="/courses" className="mt-8">Browse all courses</Button>
      </Container>
    )
  }

  return <CourseView key={course.id} course={course} />
}

function CourseView({ course }) {
  const { isEnrolled, isSaved, toggleSave, progressOf } = useLearning()
  const category = getCategory(course.category)
  const instructor = getInstructor(course.instructor)
  const enrolled = isEnrolled(course.id)
  const saved = isSaved(course.id)
  const progress = progressOf(course.id)
  const minutes = totalMinutes(course)
  const related = courses.filter((c) => c.id !== course.id && (c.category === course.category || c.instructor === course.instructor)).slice(0, 3)
  const relatedFill = related.length < 3 ? courses.filter((c) => c.id !== course.id && !related.includes(c)).slice(0, 3 - related.length) : []

  const purchaseCard = (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift">
      <div className="aspect-video">
        <CourseThumbnail course={course} />
      </div>
      <div className="p-6">
        {enrolled ? (
          <>
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> You’re enrolled in this course
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-display text-2xl font-bold text-navy">{progress.percent}%</span>
              <span className="text-sm text-slate-500">{progress.done} of {progress.total} lessons</span>
            </div>
            <ProgressBar value={progress.percent} className="mt-2" />
          </>
        ) : (
          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-navy">£{course.price}</span>
            <span className="text-lg text-slate-400 line-through">£{course.originalPrice}</span>
            <Badge tone="green">{Math.round((1 - course.price / course.originalPrice) * 100)}% off</Badge>
          </div>
        )}
        <div className="mt-5 flex gap-3">
          <EnrollButton course={course} size="lg" className="flex-1" />
          <button
            type="button"
            onClick={() => toggleSave(course.id)}
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition ${saved ? 'border-brand-200 bg-brand-50 text-brand-500' : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:text-navy'}`}
            aria-pressed={saved}
            aria-label={saved ? 'Remove from saved courses' : 'Save course'}
          >
            <Bookmark className={`h-5 w-5 ${saved ? 'fill-brand-500' : ''}`} />
          </button>
        </div>
        {!enrolled && <p className="mt-3 text-center text-xs text-slate-500">30-day money-back guarantee</p>}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <p className="text-sm font-semibold text-navy">This course includes</p>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
            <li className="flex items-center gap-3"><PlayCircle className="h-4 w-4 text-slate-400" />{formatDuration(minutes)} of on-demand video</li>
            <li className="flex items-center gap-3"><FileText className="h-4 w-4 text-slate-400" />{course.curriculum.length} modules · {lessonCount(course)} lessons</li>
            <li className="flex items-center gap-3"><Smartphone className="h-4 w-4 text-slate-400" />Access on mobile and desktop</li>
            <li className="flex items-center gap-3"><InfinityIcon className="h-4 w-4 text-slate-400" />Full lifetime access</li>
            <li className="flex items-center gap-3"><Award className="h-4 w-4 text-slate-400" />Certificate of completion</li>
          </ul>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Banner */}
      <section className="bg-navy text-white">
        <Container className="relative py-12 lg:py-16">
          <nav className="flex flex-wrap items-center gap-1.5 text-sm text-slate-400" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/courses" className="hover:text-white">Courses</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to={`/courses?category=${category.id}`} className="text-brand-300 hover:text-white">{category.name}</Link>
          </nav>
          <div className="lg:max-w-[calc(100%-400px)]">
            <div className="mt-6 flex flex-wrap gap-2">
              {course.bestseller && <span className="rounded-md bg-amber-300 px-2 py-1 text-xs font-bold uppercase tracking-wide text-amber-950">Bestseller</span>}
              <span className="rounded-md bg-white/10 px-2 py-1 text-xs font-semibold text-white">{course.level}</span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">{course.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">{course.subtitle}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-amber-300">{course.rating.toFixed(1)}</span>
                <Star className="h-4 w-4 fill-amber-300 text-amber-300" />
                <span>({formatNumber(course.reviews)} ratings)</span>
              </div>
              <span className="flex items-center gap-1.5"><Users className="h-4 w-4" />{formatNumber(course.students)} students</span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{formatDuration(minutes)} total</span>
              <span className="flex items-center gap-1.5"><Globe className="h-4 w-4" />English</span>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <Avatar name={instructor.name} src={instructor.photo} size={40} className="ring-2 ring-white/20" />
              <div className="text-sm">
                <p className="text-slate-400">Created by</p>
                <a href="#instructor" className="font-semibold text-white hover:text-brand-300">{instructor.name}</a>
              </div>
              <span className="ml-4 hidden text-sm text-slate-400 sm:block">Last updated {course.updated}</span>
            </div>
          </div>
        </Container>
      </section>

      <Container className="relative py-10 lg:py-14">
        <div className="lg:grid lg:grid-cols-[1fr_360px] lg:gap-12">
          {/* Sidebar card: overlaps banner on desktop */}
          <aside className="mb-10 lg:order-2 lg:mb-0">
            <div className="lg:sticky lg:top-24 lg:-mt-[340px]">{purchaseCard}</div>
          </aside>

          <div className="min-w-0 space-y-12 lg:order-1">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-navy">What you’ll learn</h2>
              <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {course.learn.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] text-slate-700">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <Curriculum course={course} />

            <section>
              <h2 className="font-display text-2xl font-bold text-navy">About this course</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-700">{course.description}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <Fact icon={Clock} label="Duration" value={formatDuration(minutes)} />
                <Fact icon={BarChart2} label="Skill level" value={course.level} />
                <Fact icon={FileText} label="Lessons" value={`${lessonCount(course)} lessons`} />
              </div>
            </section>

            <section id="instructor" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-navy">Your instructor</h2>
              <div className="mt-6 flex flex-col gap-5 sm:flex-row">
                <Avatar name={instructor.name} src={instructor.photo} size={88} />
                <div>
                  <p className="font-display text-lg font-bold text-navy">{instructor.name}</p>
                  <p className="text-sm text-brand-600">{instructor.role}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
                    <span className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-amber-400 text-amber-400" />{instructor.rating} instructor rating</span>
                    <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-slate-400" />{formatNumber(instructor.students)} students</span>
                    <span className="flex items-center gap-1.5"><PlayCircle className="h-4 w-4 text-slate-400" />{instructor.courses} courses</span>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-700">{instructor.bio}</p>
                </div>
              </div>
            </section>
          </div>
        </div>

        <section className="mt-16 border-t border-slate-200 pt-14">
          <h2 className="font-display text-2xl font-bold text-navy">Students also enrolled in</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...related, ...relatedFill].map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </section>
      </Container>
    </>
  )
}

function Fact({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50">
        <Icon className="h-5 w-5 text-brand-500" />
      </div>
      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-sm font-semibold text-navy">{value}</p>
      </div>
    </div>
  )
}

function Curriculum({ course }) {
  const { isEnrolled, isLessonDone, toggleLesson, notify, progressOf } = useLearning()
  const enrolled = isEnrolled(course.id)
  const firstOpen = (() => {
    if (!enrolled) return 0
    const idx = course.curriculum.findIndex((m, mi) => m.lessons.some((_, li) => !isLessonDone(course.id, `${mi}-${li}`)))
    return idx === -1 ? 0 : idx
  })()
  const [open, setOpen] = useState(() => new Set([firstOpen]))
  const allOpen = open.size === course.curriculum.length

  const toggle = (i) =>
    setOpen((s) => {
      const n = new Set(s)
      n.has(i) ? n.delete(i) : n.add(i)
      return n
    })

  const onLesson = (key, lesson) => {
    if (enrolled) {
      const wasDone = isLessonDone(course.id, key)
      toggleLesson(course.id, key)
      const { done, total } = progressOf(course.id)
      const nextDone = wasDone ? done - 1 : done + 1
      if (!wasDone && nextDone === total) notify('Course complete! Your certificate is ready in the dashboard.')
      else notify(wasDone ? `Marked “${lesson.title}” as not completed` : `Lesson completed: ${lesson.title}`, wasDone ? 'neutral' : 'success')
    } else if (lesson.preview) {
      notify(`Playing free preview: ${lesson.title}`, 'neutral')
    } else {
      notify('Enrol in this course to unlock every lesson', 'neutral')
    }
  }

  return (
    <section id="curriculum" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-navy">Course curriculum</h2>
          <p className="mt-1.5 text-sm text-slate-500">
            {course.curriculum.length} modules · {lessonCount(course)} lessons · {formatDuration(totalMinutes(course))} total
            {enrolled && ' · Tick lessons to track your progress'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set() : new Set(course.curriculum.map((_, i) => i)))}
          className="text-sm font-semibold text-brand-500 hover:text-brand-600"
        >
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>

      <div className="mt-6 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {course.curriculum.map((module, mi) => {
          const isOpen = open.has(mi)
          const mins = module.lessons.reduce((n, x) => n + x.duration, 0)
          const doneCount = module.lessons.filter((_, li) => isLessonDone(course.id, `${mi}-${li}`)).length
          return (
            <div key={module.title}>
              <button
                type="button"
                onClick={() => toggle(mi)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-slate-50 sm:px-6"
              >
                <ChevronDown className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Module {mi + 1}</p>
                  <p className="mt-0.5 font-semibold text-navy">{module.title}</p>
                </div>
                <p className="shrink-0 text-right text-xs text-slate-500 sm:text-sm">
                  {enrolled ? `${doneCount}/${module.lessons.length} done` : `${module.lessons.length} lessons`}
                  <span className="hidden sm:inline"> · {formatDuration(mins)}</span>
                </p>
              </button>
              {isOpen && (
                <ul className="border-t border-slate-100 bg-surface/60 px-3 py-2 sm:px-4">
                  {module.lessons.map((lesson, li) => {
                    const key = `${mi}-${li}`
                    const done = isLessonDone(course.id, key)
                    const locked = !enrolled && !lesson.preview
                    return (
                      <li key={key}>
                        <button
                          type="button"
                          onClick={() => onLesson(key, lesson)}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition hover:bg-white"
                        >
                          {enrolled ? (
                            done ? <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" /> : <Circle className="h-5 w-5 shrink-0 text-slate-300" />
                          ) : locked ? (
                            <Lock className="h-4 w-4 shrink-0 text-slate-400" />
                          ) : (
                            <PlayCircle className="h-4 w-4 shrink-0 text-brand-500" />
                          )}
                          <span className={`flex-1 ${done ? 'text-slate-500 line-through decoration-slate-300' : 'text-slate-700'}`}>{lesson.title}</span>
                          {!enrolled && lesson.preview && <span className="text-xs font-semibold text-brand-500">Preview</span>}
                          <span className="w-12 shrink-0 text-right text-xs text-slate-500">{lesson.duration} min</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
