import { Link } from 'react-router-dom'
import { Award } from 'lucide-react'
import { Button, ProgressBar } from '../../components/ui'
import { useLearning } from '../../context/LearningContext'
import { CertificateCard, EmptyState, PageHeader, Panel } from './shared'

export default function Certificates() {
  const { enrolledCourses } = useLearning()
  const earned = enrolledCourses.filter((x) => x.progress.percent === 100)
  const upcoming = enrolledCourses.filter((x) => x.progress.percent < 100).sort((a, b) => b.progress.percent - a.progress.percent)

  return (
    <div className="space-y-8">
      <PageHeader title="Certificates" description="Celebrate your achievements and share them with employers." />

      {earned.length ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {earned.map((item) => (
            <CertificateCard key={item.course.id} item={item} />
          ))}
        </div>
      ) : (
        <Panel>
          <EmptyState icon={Award} title="No certificates yet" text="Complete every lesson in a course to earn a certificate of completion." action={<Button to="/dashboard/courses">Go to my courses</Button>} />
        </Panel>
      )}

      {upcoming.length > 0 && (
        <Panel title="On your way">
          <ul className="divide-y divide-slate-100">
            {upcoming.map(({ course, progress }) => (
              <li key={course.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                <Link to={`/courses/${course.id}#curriculum`} className="min-w-0 flex-1 truncate text-sm font-semibold text-navy hover:text-brand-600">
                  {course.title}
                </Link>
                <div className="flex items-center gap-3 sm:w-64">
                  <ProgressBar value={progress.percent} />
                  <span className="w-24 shrink-0 text-right text-xs text-slate-500">{progress.total - progress.done} lessons left</span>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </div>
  )
}
