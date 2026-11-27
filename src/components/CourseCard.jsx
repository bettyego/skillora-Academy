import { Link } from 'react-router-dom'
import { Bookmark, Clock, PlayCircle, Users } from 'lucide-react'
import CourseThumbnail from './CourseThumbnail'
import EnrollButton from './EnrollButton'
import { Rating } from './ui'
import { useLearning } from '../context/LearningContext'
import { formatDuration, getCategory, getInstructor, lessonCount, totalMinutes } from '../data/courses'

export function SaveButton({ courseId, className = '' }) {
  const { isSaved, toggleSave } = useLearning()
  const saved = isSaved(courseId)
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleSave(courseId)
      }}
      className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:scale-105 ${saved ? 'text-brand-500' : 'text-slate-600 hover:text-navy'} ${className}`}
      aria-pressed={saved}
      aria-label={saved ? 'Remove from saved courses' : 'Save course'}
    >
      <Bookmark className={`h-4 w-4 ${saved ? 'fill-brand-500' : ''}`} />
    </button>
  )
}

export default function CourseCard({ course }) {
  const { isEnrolled, progressOf } = useLearning()
  const category = getCategory(course.category)
  const instructor = getInstructor(course.instructor)
  const enrolled = isEnrolled(course.id)
  const progress = enrolled ? progressOf(course.id) : null

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lift">
      <div className="relative aspect-[16/9] overflow-hidden">
        <CourseThumbnail course={course} className="transition duration-500 group-hover:scale-[1.03]" />
        <div className="absolute left-3 top-3 flex gap-2">
          {course.bestseller && <span className="rounded-md bg-white px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-700 shadow-sm">Bestseller</span>}
          {enrolled && <span className="rounded-md bg-navy px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm">Enrolled</span>}
        </div>
        <SaveButton courseId={course.id} className="absolute right-3 top-3 z-10" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-500">{category.name}</p>
        <h3 className="mt-2 font-display text-[17px] font-bold leading-snug text-navy">
          <Link to={`/courses/${course.id}`} className="after:absolute after:inset-0 after:content-[''] focus:outline-none">
            {course.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm text-slate-500">{instructor.name}</p>

        <div className="mt-3">
          <Rating value={course.rating} reviews={course.reviews} />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{formatDuration(totalMinutes(course))}</span>
          <span className="flex items-center gap-1.5"><PlayCircle className="h-3.5 w-3.5" />{lessonCount(course)} lessons</span>
          <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" />{(course.students / 1000).toFixed(1)}k</span>
        </div>

        {progress && (
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-xs font-medium text-slate-600">
              <span>Your progress</span>
              <span>{progress.percent}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-brand-500" style={{ width: `${progress.percent}%` }} />
            </div>
          </div>
        )}

        <div className="flex-1" />
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div>
            <span className="font-display text-xl font-bold text-navy">£{course.price}</span>
            <span className="ml-2 text-sm text-slate-400 line-through">£{course.originalPrice}</span>
          </div>
          <div className="relative z-10">
            <EnrollButton course={course} size="sm" label="Enrol" />
          </div>
        </div>
      </div>
    </article>
  )
}
