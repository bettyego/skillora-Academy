import { Link } from 'react-router-dom'
import { ArrowRight, Award, BookOpen, CheckCircle2, Clock, Flame, PlayCircle, Sparkles } from 'lucide-react'
import CourseThumbnail from '../../components/CourseThumbnail'
import { Button, ProgressBar } from '../../components/ui'
import { dayKey, useLearning } from '../../context/LearningContext'
import { formatDuration, getInstructor } from '../../data/courses'
import { CertificateCard, EmptyState, nextLessonOf, PageHeader, Panel } from './shared'

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

function StatCard({ icon: Icon, label, value, hint, tone }) {
  const tones = {
    blue: 'bg-brand-50 text-brand-500',
    green: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
    rose: 'bg-rose-50 text-rose-600',
  }
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${tones[tone]}`}>
          <Icon className="h-[18px] w-[18px]" />
        </div>
      </div>
      <p className="mt-3 font-display text-3xl font-bold text-navy">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{hint}</p>
    </div>
  )
}

function WeeklyActivity({ activity }) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return { key: dayKey(d), label: d.toLocaleDateString('en-GB', { weekday: 'short' }), minutes: activity[dayKey(d)] || 0, today: i === 6 }
  })
  const max = Math.max(60, ...days.map((d) => d.minutes))
  const total = days.reduce((n, d) => n + d.minutes, 0)
  const goal = 300

  return (
    <Panel title="Learning activity" action={<span className="text-xs font-medium text-slate-500">Last 7 days</span>}>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-2xl font-bold text-navy">{formatDuration(total)}</p>
            <p className="text-sm text-slate-500">of your {formatDuration(goal)} weekly goal</p>
          </div>
          <div className="w-full max-w-[220px]">
            <div className="mb-1.5 flex justify-between text-xs font-medium text-slate-600">
              <span>Weekly goal</span>
              <span>{Math.min(100, Math.round((total / goal) * 100))}%</span>
            </div>
            <ProgressBar value={Math.min(100, Math.round((total / goal) * 100))} />
          </div>
        </div>
        <div className="mt-8 flex h-44 items-end gap-2 sm:gap-4" role="img" aria-label={`Minutes learned per day: ${days.map((d) => `${d.label} ${d.minutes}`).join(', ')}`}>
          {days.map((d) => (
            <div key={d.key} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
              <span className="text-[11px] font-semibold text-slate-600 opacity-0 transition group-hover:opacity-100">{d.minutes}m</span>
              <div
                className={`w-full max-w-[44px] rounded-md transition-all duration-500 ${d.today ? 'bg-brand-500' : 'bg-brand-200 group-hover:bg-brand-300'}`}
                style={{ height: `${Math.max(4, (d.minutes / max) * 100)}%` }}
              />
              <span className={`text-xs ${d.today ? 'font-semibold text-navy' : 'text-slate-500'}`}>{d.today ? 'Today' : d.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  )
}

export default function Overview() {
  const { student, enrolledCourses, state, completeNextLesson, notify } = useLearning()

  const completed = enrolledCourses.filter((x) => x.progress.percent === 100)
  const inProgress = enrolledCourses.filter((x) => x.progress.percent < 100)
  const recent = [...enrolledCourses].sort((a, b) => new Date(b.entry.lastAccessed) - new Date(a.entry.lastAccessed))
  const current = [...inProgress].sort((a, b) => new Date(b.entry.lastAccessed) - new Date(a.entry.lastAccessed))[0]
  const totalMinutes = enrolledCourses.reduce((n, x) => n + x.progress.minutes, 0)
  const lessonsDone = enrolledCourses.reduce((n, x) => n + x.progress.done, 0)
  const lessonsTotal = enrolledCourses.reduce((n, x) => n + x.progress.total, 0)
  const overall = lessonsTotal ? Math.round((lessonsDone / lessonsTotal) * 100) : 0

  let streak = 0
  for (let i = 0; i < 365; i++) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    if ((state.activity[dayKey(d)] || 0) > 0) streak++
    else if (i > 0) break
  }

  const next = current ? nextLessonOf(current.course, current.entry) : null
  const continueLesson = () => {
    if (!current) return
    completeNextLesson(current.course.id)
    if (current.progress.done + 1 === current.progress.total) notify('Course complete! Your certificate is now available.')
    else notify(`Lesson completed: ${next.title}`)
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title={`${greeting()}, ${student.name.split(' ')[0]}`}
        description={inProgress.length ? `You have ${inProgress.length} ${inProgress.length === 1 ? 'course' : 'courses'} in progress. Keep up the great work!` : 'Ready to start something new today?'}
        action={
          <Button to="/courses" variant="outline">
            <Sparkles className="h-4 w-4" /> Find a new course
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard icon={BookOpen} tone="blue" label="Enrolled courses" value={enrolledCourses.length} hint={`${inProgress.length} in progress`} />
        <StatCard icon={CheckCircle2} tone="green" label="Completed" value={completed.length} hint={`${lessonsDone} lessons finished`} />
        <StatCard icon={Clock} tone="amber" label="Learning hours" value={(totalMinutes / 60).toFixed(1)} hint="Total time learned" />
        <StatCard icon={Flame} tone="rose" label="Day streak" value={streak} hint={streak ? 'Learn today to keep it going' : 'Complete a lesson to start'} />
      </div>

      {/* Continue learning */}
      <Panel title="Continue learning">
        {current ? (
          <div className="flex flex-col gap-6 p-5 sm:p-6 md:flex-row md:items-center">
            <Link to={`/courses/${current.course.id}`} className="aspect-video w-full shrink-0 overflow-hidden rounded-xl md:w-72">
              <CourseThumbnail course={current.course} />
            </Link>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-500">{next?.module}</p>
              <Link to={`/courses/${current.course.id}`} className="mt-1.5 block font-display text-xl font-bold leading-snug text-navy hover:text-brand-600">
                {current.course.title}
              </Link>
              <p className="mt-1 text-sm text-slate-500">with {getInstructor(current.course.instructor).name}</p>
              <div className="mt-5 flex items-center gap-3">
                <ProgressBar value={current.progress.percent} />
                <span className="shrink-0 text-sm font-semibold text-navy">{current.progress.percent}%</span>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                {current.progress.done} of {current.progress.total} lessons · Up next: <span className="font-medium text-slate-700">{next?.title}</span> ({next?.duration} min)
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button onClick={continueLesson}>
                  <PlayCircle className="h-4 w-4" /> Complete next lesson
                </Button>
                <Button variant="outline" to={`/courses/${current.course.id}#curriculum`}>
                  View curriculum
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <EmptyState icon={BookOpen} title="No courses in progress" text="Enrol in a course to start tracking your learning here." action={<Button to="/courses">Browse courses</Button>} />
        )}
      </Panel>

      <div className="grid gap-8 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <WeeklyActivity activity={state.activity} />
        </div>

        <Panel title="Progress overview" className="xl:col-span-2" action={<span className="text-sm font-semibold text-navy">{overall}% overall</span>}>
          {enrolledCourses.length ? (
            <ul className="space-y-5 p-5 sm:p-6">
              {enrolledCourses.map(({ course, progress }) => (
                <li key={course.id}>
                  <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                    <Link to={`/courses/${course.id}`} className="truncate font-medium text-navy hover:text-brand-600">
                      {course.title.split(':')[0]}
                    </Link>
                    <span className="shrink-0 text-xs font-semibold text-slate-600">
                      {progress.done}/{progress.total}
                    </span>
                  </div>
                  <ProgressBar value={progress.percent} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={BookOpen} title="Nothing to track yet" text="Your course progress will appear here." />
          )}
        </Panel>
      </div>

      <div className="grid gap-8 xl:grid-cols-5">
        <Panel
          title="Recently accessed"
          className="xl:col-span-3"
          action={
            <Link to="/dashboard/courses" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-500 hover:text-brand-600">
              All courses <ArrowRight className="h-4 w-4" />
            </Link>
          }
        >
          {recent.length ? (
            <ul className="divide-y divide-slate-100">
              {recent.slice(0, 4).map(({ course, entry, progress }) => (
                <li key={course.id}>
                  <Link to={`/courses/${course.id}`} className="flex items-center gap-4 px-5 py-4 transition hover:bg-slate-50 sm:px-6">
                    <div className="aspect-video w-20 shrink-0 overflow-hidden rounded-lg">
                      <CourseThumbnail course={course} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-navy">{course.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{timeAgo(entry.lastAccessed)}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${progress.percent === 100 ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-700'}`}>
                      {progress.percent === 100 ? 'Completed' : `${progress.percent}%`}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={Clock} title="No recent activity" text="Courses you open will show up here." />
          )}
        </Panel>

        <Panel
          title="Certificates"
          className="xl:col-span-2"
          action={
            <Link to="/dashboard/certificates" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-500 hover:text-brand-600">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          }
        >
          {completed.length ? (
            <div className="space-y-4 p-5 sm:p-6">
              {completed.slice(0, 2).map((item) => (
                <CertificateCard key={item.course.id} item={item} />
              ))}
            </div>
          ) : (
            <EmptyState icon={Award} title="No certificates yet" text="Finish every lesson in a course to earn your certificate." />
          )}
        </Panel>
      </div>
    </div>
  )
}

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins} min ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`
  const days = Math.floor(hours / 24)
  return days === 1 ? 'Yesterday' : `${days} days ago`
}
