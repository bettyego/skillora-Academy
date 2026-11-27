import { useState } from 'react'
import { BookOpen } from 'lucide-react'
import { Button } from '../../components/ui'
import { useLearning } from '../../context/LearningContext'
import { EmptyState, EnrolledCourseRow, PageHeader, Panel } from './shared'

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'progress', label: 'In progress' },
  { id: 'completed', label: 'Completed' },
]

export default function MyCourses() {
  const { enrolledCourses } = useLearning()
  const [tab, setTab] = useState('all')

  const sorted = [...enrolledCourses].sort((a, b) => new Date(b.entry.lastAccessed) - new Date(a.entry.lastAccessed))
  const list = sorted.filter((x) => (tab === 'all' ? true : tab === 'completed' ? x.progress.percent === 100 : x.progress.percent < 100))
  const count = (id) => (id === 'all' ? enrolledCourses.length : enrolledCourses.filter((x) => (id === 'completed' ? x.progress.percent === 100 : x.progress.percent < 100)).length)

  return (
    <div className="space-y-8">
      <PageHeader title="My courses" description="Track your progress and pick up where you left off." action={<Button to="/courses" variant="outline">Browse more courses</Button>} />

      <div className="flex gap-1 rounded-xl border border-slate-200 bg-white p-1 sm:inline-flex" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition sm:flex-none ${tab === t.id ? 'bg-navy text-white' : 'text-slate-600 hover:text-navy'}`}
          >
            {t.label} <span className={tab === t.id ? 'text-white/70' : 'text-slate-400'}>({count(t.id)})</span>
          </button>
        ))}
      </div>

      <Panel>
        {list.length ? (
          <div className="divide-y divide-slate-100">
            {list.map((item) => (
              <EnrolledCourseRow key={item.course.id} item={item} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={BookOpen}
            title={tab === 'completed' ? 'No completed courses yet' : 'No courses here yet'}
            text={tab === 'completed' ? 'Finish all lessons in a course to see it here.' : 'Enrol in a course to start learning.'}
            action={<Button to="/courses">Explore courses</Button>}
          />
        )}
      </Panel>
    </div>
  )
}
