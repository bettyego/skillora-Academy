import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Award, CheckCircle2, Download, PlayCircle } from 'lucide-react'
import { useState } from 'react'
import CourseThumbnail from '../../components/CourseThumbnail'
import Modal from '../../components/Modal'
import { LogoMark } from '../../components/Logo'
import { Button, ProgressBar } from '../../components/ui'
import { useLearning } from '../../context/LearningContext'
import { getInstructor, lessonByKey, lessonKeys } from '../../data/courses'

export function PageHeader({ title, description, action }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">{title}</h1>
        {description && <p className="mt-1.5 text-slate-600">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function Panel({ title, action, children, className = '' }) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white ${className}`}>
      {title && (
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
          <h2 className="font-display text-base font-bold text-navy">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
        <Icon className="h-5 w-5 text-slate-500" />
      </div>
      <p className="mt-4 font-semibold text-navy">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export const nextLessonOf = (course, entry) => {
  const key = lessonKeys(course).find((k) => !entry.completed.includes(k))
  return key ? lessonByKey(course, key) : null
}

/** Row used for enrolled courses, with a "complete next lesson" action to simulate progress. */
export function EnrolledCourseRow({ item }) {
  const { course, entry, progress } = item
  const { completeNextLesson, notify } = useLearning()
  const navigate = useNavigate()
  const next = nextLessonOf(course, entry)
  const done = progress.percent === 100

  const advance = () => {
    const key = completeNextLesson(course.id)
    if (!key) return
    if (progress.done + 1 === progress.total) notify('Course complete! Your certificate is now available.')
    else notify(`Lesson completed: ${next.title}`)
  }

  return (
    <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
      <Link to={`/courses/${course.id}`} className="aspect-video w-full shrink-0 overflow-hidden rounded-xl sm:w-40">
        <CourseThumbnail course={course} />
      </Link>
      <div className="min-w-0 flex-1">
        <Link to={`/courses/${course.id}`} className="font-semibold leading-snug text-navy hover:text-brand-600">
          {course.title}
        </Link>
        <p className="mt-1 text-sm text-slate-500">{getInstructor(course.instructor).name}</p>
        <div className="mt-3 flex items-center gap-3">
          <ProgressBar value={progress.percent} className="max-w-xs" />
          <span className="shrink-0 text-xs font-semibold text-slate-600">{progress.percent}%</span>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          {done ? (
            <span className="inline-flex items-center gap-1 font-medium text-emerald-700"><CheckCircle2 className="h-3.5 w-3.5" /> Completed · certificate earned</span>
          ) : (
            <>Next: <span className="font-medium text-slate-700">{next?.title}</span></>
          )}
        </p>
      </div>
      <div className="flex shrink-0 gap-2 sm:flex-col">
        {done ? (
          <Button size="sm" variant="outline" onClick={() => navigate('/dashboard/certificates')}>
            <Award className="h-4 w-4" /> Certificate
          </Button>
        ) : (
          <Button size="sm" onClick={advance}>
            <PlayCircle className="h-4 w-4" /> Complete lesson
          </Button>
        )}
        <Button size="sm" variant="ghost" to={`/courses/${course.id}#curriculum`}>
          Open <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

export function Certificate({ course, student, date }) {
  const instructor = getInstructor(course.instructor)
  return (
    <div className="print-area relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
      <div className="pointer-events-none absolute inset-3 rounded-lg border-2 border-brand-100" />
      <div className="relative text-center">
        <div className="flex items-center justify-center gap-2.5">
          <LogoMark size={28} />
          <span className="font-display font-bold text-navy">Skillora Academy</span>
        </div>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-brand-500">Certificate of completion</p>
        <p className="mt-5 text-sm text-slate-500">This certifies that</p>
        <p className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">{student.name}</p>
        <p className="mt-4 text-sm text-slate-500">has successfully completed</p>
        <p className="mx-auto mt-2 max-w-md font-display text-lg font-semibold leading-snug text-navy">{course.title}</p>
        <div className="mt-10 grid grid-cols-2 gap-6 text-left text-xs sm:text-sm">
          <div className="border-t border-slate-200 pt-3">
            <p className="font-semibold text-navy">{instructor.name}</p>
            <p className="text-slate-500">Instructor</p>
          </div>
          <div className="border-t border-slate-200 pt-3 text-right">
            <p className="font-semibold text-navy">{date}</p>
            <p className="text-slate-500">Date issued</p>
          </div>
        </div>
        <p className="mt-6 text-[11px] text-slate-400">Credential ID: SKL-{course.id.slice(0, 4).toUpperCase()}-{(course.reviews * 7).toString(36).toUpperCase()}</p>
      </div>
    </div>
  )
}

export function CertificateCard({ item }) {
  const { student } = useLearning()
  const [open, setOpen] = useState(false)
  const date = new Date(item.entry.completedAt || item.entry.lastAccessed).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <>
      <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50">
            <Award className="h-6 w-6 text-amber-600" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold leading-snug text-navy">{item.course.title}</p>
            <p className="mt-1 text-xs text-slate-500">Issued {date}</p>
          </div>
        </div>
        <div className="mt-5 flex gap-2">
          <Button size="sm" variant="outline" className="flex-1" onClick={() => setOpen(true)}>
            View certificate
          </Button>
        </div>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Certificate of completion" size="lg">
        <div className="p-4 sm:p-6">
          <Certificate course={item.course} student={student} date={date} />
          <div className="mt-5 flex justify-end">
            <Button onClick={() => window.print()}>
              <Download className="h-4 w-4" /> Download / print
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}
