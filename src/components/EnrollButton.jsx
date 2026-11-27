import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, CheckCircle2, CreditCard, Lock, PlayCircle } from 'lucide-react'
import Modal from './Modal'
import CourseThumbnail from './CourseThumbnail'
import { Button } from './ui'
import { useLearning } from '../context/LearningContext'
import { formatDuration, getInstructor, lessonCount, totalMinutes } from '../data/courses'

/**
 * Enrol button with a demo checkout flow. Once enrolled it becomes a "Continue learning" link.
 */
export default function EnrollButton({ course, size = 'md', className = '', label = 'Enrol now', fullWidth = false }) {
  const { isEnrolled, enroll, notify } = useLearning()
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState('checkout') // checkout | processing | done
  const navigate = useNavigate()
  const enrolled = isEnrolled(course.id)
  const width = fullWidth ? 'w-full' : ''

  if (enrolled && !open) {
    return (
      <Button variant="dark" size={size} className={`${width} ${className}`} onClick={() => navigate(`/courses/${course.id}#curriculum`)}>
        <PlayCircle className="h-4 w-4" /> Continue learning
      </Button>
    )
  }

  const start = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setStep('checkout')
    setOpen(true)
  }

  const confirm = () => {
    setStep('processing')
    setTimeout(() => {
      enroll(course.id)
      setStep('done')
      notify(`You’re enrolled in “${course.title.split(':')[0]}”`)
    }, 900)
  }

  const close = () => setOpen(false)
  const instructor = getInstructor(course.instructor)

  return (
    <>
      <Button size={size} className={`${width} ${className}`} onClick={start}>
        {label}
      </Button>

      <Modal open={open} onClose={close} title={step === 'done' ? 'Enrolment confirmed' : 'Complete your enrolment'}>
        {step === 'done' ? (
          <div className="px-6 py-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
              <CheckCircle2 className="h-7 w-7 text-emerald-600" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-navy">Welcome to the course!</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
              <span className="font-semibold text-navy">{course.title}</span> has been added to your dashboard. Start with the first lesson whenever you’re ready.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button variant="outline" onClick={() => { close(); navigate('/dashboard') }}>
                Go to dashboard
              </Button>
              <Button onClick={() => { close(); navigate(`/courses/${course.id}#curriculum`) }}>
                Start learning <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="p-6">
            <div className="flex gap-4">
              <div className="aspect-video w-28 shrink-0 overflow-hidden rounded-lg sm:w-36">
                <CourseThumbnail course={course} />
              </div>
              <div className="min-w-0">
                <p className="font-semibold leading-snug text-navy">{course.title}</p>
                <p className="mt-1 text-sm text-slate-500">{instructor.name}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {lessonCount(course)} lessons · {formatDuration(totalMinutes(course))}
                </p>
              </div>
            </div>

            <dl className="mt-6 space-y-2.5 rounded-xl bg-surface p-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>Original price</dt>
                <dd className="line-through">£{course.originalPrice}.00</dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>Discount</dt>
                <dd className="text-emerald-700">−£{course.originalPrice - course.price}.00</dd>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2.5 text-base font-semibold text-navy">
                <dt>Total</dt>
                <dd>£{course.price}.00</dd>
              </div>
            </dl>

            <div className="mt-4 flex items-start gap-3 rounded-xl border border-brand-100 bg-brand-50/60 p-4 text-sm text-navy">
              <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              <p>
                <span className="font-semibold">Demo checkout.</span> No payment details are needed and you won’t be charged — this simulates the enrolment flow.
              </p>
            </div>

            <Button size="lg" className="mt-6 w-full" onClick={confirm} disabled={step === 'processing'}>
              {step === 'processing' ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Processing…
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" /> Confirm enrolment · £{course.price}
                </>
              )}
            </Button>
            <p className="mt-3 text-center text-xs text-slate-500">30-day money-back guarantee · Lifetime access</p>
          </div>
        )}
      </Modal>
    </>
  )
}
