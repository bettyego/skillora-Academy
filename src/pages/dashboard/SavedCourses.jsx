import { Bookmark } from 'lucide-react'
import CourseCard from '../../components/CourseCard'
import { Button } from '../../components/ui'
import { useLearning } from '../../context/LearningContext'
import { EmptyState, PageHeader, Panel } from './shared'

export default function SavedCourses() {
  const { savedCourses } = useLearning()
  return (
    <div className="space-y-8">
      <PageHeader title="Saved courses" description="Courses you’ve bookmarked to explore later." />
      {savedCourses.length ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {savedCourses.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      ) : (
        <Panel>
          <EmptyState
            icon={Bookmark}
            title="You haven’t saved any courses"
            text="Tap the bookmark icon on any course to save it here for later."
            action={<Button to="/courses">Browse courses</Button>}
          />
        </Panel>
      )}
    </div>
  )
}
